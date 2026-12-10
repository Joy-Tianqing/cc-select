import fs from 'node:fs';
import path from 'node:path';
import { fileURLToPath } from 'node:url';
import { createServer } from 'vite';

const __filename = fileURLToPath(import.meta.url);
const __dirname = path.dirname(__filename);
const ROOT_DIR = path.resolve(__dirname, '..');

const LIST_ID_RE = /^(closet|top10)-\d+$/;
const OFFICIAL_IMG_RE = /^https:\/\/images\.criterion\.com\/.+\.(?:jpe?g|png|webp)$/i;

async function loadCurrentArchive() {
  const server = await createServer({
    configFile: false,
    server: { middlewareMode: true },
    appType: 'custom',
    logLevel: 'error',
    optimizeDeps: { noDiscovery: true },
  });

  try {
    const fullMod = await server.ssrLoadModule('/src/data/fullCatalog.ts');
    const featuredMod = await server.ssrLoadModule('/src/data/featured.ts');
    return {
      filmsById: { ...fullMod.FULL_CATALOG.filmsById },
      lists: [...fullMod.FULL_CATALOG.lists],
      featuredLists: [...featuredMod.FEATURED_LISTS],
      featuredFilmsById: { ...featuredMod.FEATURED_FILMS_BY_ID },
    };
  } finally {
    await server.close();
  }
}

function computeArchiveMetadata(lists, filmsById) {
  const totalOfficialClosetPicks = lists.filter(
    (l) => l.listType === 'closet-picks',
  ).length;
  const totalOfficialTop10Lists = lists.filter(
    (l) => l.listType === 'top-10',
  ).length;
  const mvpTotalPicksCount = lists.reduce((sum, l) => sum + l.picks.length, 0);

  return {
    totalOfficialClosetPicks,
    totalOfficialTop10Lists,
    mvpListsCount: lists.length,
    mvpUniqueFilmsCount: Object.keys(filmsById).length,
    mvpTotalPicksCount,
  };
}

function computeArchiveRoles(lists) {
  const roleMap = new Map();
  for (const list of lists) {
    const existing = roleMap.get(list.role);
    if (existing) {
      existing.count += 1;
    } else {
      roleMap.set(list.role, {
        role: list.role,
        roleZh: list.roleZh,
        count: 1,
      });
    }
  }
  return Array.from(roleMap.values()).sort(
    (a, b) => b.count - a.count || a.role.localeCompare(b.role),
  );
}

function validateListRecord(list, filmsById) {
  if (!LIST_ID_RE.test(list.id)) {
    throw new Error(`Invalid list id: ${JSON.stringify(list.id)} (expected closet-<id> or top10-<id>)`);
  }
  if (!list.criterionId || !Number.isInteger(list.criterionId)) {
    throw new Error(`List ${list.id} must have an integer criterionId`);
  }
  if (!OFFICIAL_IMG_RE.test(list.portraitUrl ?? '')) {
    throw new Error(`List ${list.id} has missing or invalid official portraitUrl: ${JSON.stringify(list.portraitUrl)}`);
  }
  if (!Array.isArray(list.picks) || list.picks.length === 0) {
    throw new Error(`List ${list.id} must contain at least 1 pick`);
  }
  for (const pick of list.picks) {
    if (!filmsById[pick.filmId]) {
      throw new Error(`List ${list.id} references unknown filmId "${pick.filmId}" (add it to newFilms or src/data/films.ts first)`);
    }
  }
}

function writeUpdatedFeaturedFile(featuredLists, featuredFilmsById, archiveMeta, archiveRoles) {
  const content = `import type {
  CelebrityPickList,
  CriterionCatalog,
  CriterionFilm,
} from '../types/criterion';

export interface RoleFacetSummary {
  role: string;
  roleZh: string;
  count: number;
}

/**
 * Lightweight initial bootstrap catalog containing the curated featured lists
 * and their referenced editions, plus full-archive counts & role facets.
 * The complete archive is lazy-loaded on demand.
 */
export const FEATURED_LISTS: CelebrityPickList[] = ${JSON.stringify(featuredLists, null, 2)};

export const FEATURED_FILMS_BY_ID: Record<string, CriterionFilm> = ${JSON.stringify(featuredFilmsById, null, 2)};

export const ARCHIVE_METADATA: CriterionCatalog['archiveMetadata'] = ${JSON.stringify(archiveMeta, null, 2)};

export const ARCHIVE_ROLES: RoleFacetSummary[] = ${JSON.stringify(archiveRoles, null, 2)};

export const FEATURED_CATALOG: CriterionCatalog = {
  filmsById: FEATURED_FILMS_BY_ID,
  lists: FEATURED_LISTS,
  archiveMetadata: ARCHIVE_METADATA,
};
`;
  fs.writeFileSync(path.join(ROOT_DIR, 'src', 'data', 'featured.ts'), content, 'utf8');
}

async function main() {
  const inputPaths = process.argv.slice(2).filter((arg) => !arg.startsWith('--'));
  const keepDraft = process.argv.includes('--keep-draft');

  if (inputPaths.length === 0) {
    console.error('Usage: npm run catalog:apply <path/to/draft.json> [...] [--keep-draft]');
    process.exitCode = 1;
    return;
  }

  const { filmsById, lists, featuredLists, featuredFilmsById } = await loadCurrentArchive();
  let addedFilms = 0;
  let upsertedLists = 0;

  for (const rawPath of inputPaths) {
    const absPath = path.resolve(ROOT_DIR, rawPath);
    const payload = JSON.parse(fs.readFileSync(absPath, 'utf8'));

    // Optional newFilms map inside draft payload
    if (payload.newFilms && typeof payload.newFilms === 'object') {
      for (const [filmId, film] of Object.entries(payload.newFilms)) {
        filmsById[filmId] = film;
        addedFilms += 1;
      }
    }

    const { _draftStatus, newFilms, ...cleanList } = payload;
    if (!cleanList.portraitFallbackS3Url && cleanList.portraitUrl) {
      cleanList.portraitFallbackS3Url = cleanList.portraitUrl.replace(
        'https://images.criterion.com/',
        'https://s3.amazonaws.com/criterion-production/',
      );
    }

    validateListRecord(cleanList, filmsById);

    const existingIdx = lists.findIndex((l) => l.id === cleanList.id);
    if (existingIdx >= 0) {
      lists[existingIdx] = cleanList;
    } else {
      // Insert newly synced lists right after the 18 featured lists so newest entries surface early
      const insertAt = Math.min(featuredLists.length, lists.length);
      lists.splice(insertAt, 0, cleanList);
    }
    upsertedLists += 1;

    if (!keepDraft && absPath.includes(`${path.sep}drafts${path.sep}`)) {
      fs.unlinkSync(absPath);
    }
  }

  // Write updated full films & lists modules
  fs.writeFileSync(
    path.join(ROOT_DIR, 'src', 'data', 'films.ts'),
    `import type { CriterionFilm } from '../types/criterion';\n\nexport const FILMS_BY_ID: Record<string, CriterionFilm> = ${JSON.stringify(filmsById, null, 2)};\n`,
    'utf8',
  );
  fs.writeFileSync(
    path.join(ROOT_DIR, 'src', 'data', 'celebrityLists.ts'),
    `import type { CelebrityPickList } from '../types/criterion';\n\nexport const CELEBRITY_LISTS: CelebrityPickList[] = ${JSON.stringify(lists, null, 2)};\n`,
    'utf8',
  );

  // Sync full-archive totals & role facet counts in featured.ts
  const archiveMeta = computeArchiveMetadata(lists, filmsById);
  const archiveRoles = computeArchiveRoles(lists);
  writeUpdatedFeaturedFile(featuredLists, featuredFilmsById, archiveMeta, archiveRoles);

  // Update lightweight sync timestamp
  const today = new Date().toISOString().slice(0, 10);
  fs.writeFileSync(
    path.join(ROOT_DIR, 'src', 'data', 'meta.ts'),
    `/**\n * Lightweight sync metadata imported by bootstrap UI without pulling in the lazy 713-list chunk.\n * Updated automatically by scripts/apply-catalog-update.mjs.\n */\nexport const CATALOG_LAST_SYNCED_AT = '${today}';\n`,
    'utf8',
  );

  console.log(
    `[catalog:apply] Applied ${upsertedLists} list(s) and ${addedFilms} new film(s). Archive now has ${archiveMeta.mvpListsCount} lists, ${archiveMeta.mvpUniqueFilmsCount} films, ${archiveMeta.mvpTotalPicksCount} picks (synced ${today}).`,
  );
}

main().catch((err) => {
  console.error('[catalog:apply] Error:', err instanceof Error ? err.message : err);
  process.exitCode = 1;
});
