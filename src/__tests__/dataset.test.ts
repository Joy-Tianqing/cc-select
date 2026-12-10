import { describe, expect, it } from 'vitest';
import {
  CATALOG,
  getAvailableRoles,
  getFilmById,
  getListById,
  getOtherListsForFilm,
  getResolvedPicks,
  toRoleSlug,
} from '../data';

const RAW_HTML_ENTITY_RE =
  /&(?:amp|nbsp|rsquo|lsquo|rdquo|ldquo|quot|apos|mdash|ndash|#\d+|#x[0-9a-fA-F]+);/;

function collectStrings(value: unknown, path = 'root', out: Array<{ path: string; text: string }> = []) {
  if (typeof value === 'string') {
    out.push({ path, text: value });
  } else if (Array.isArray(value)) {
    value.forEach((item, idx) => collectStrings(item, `${path}[${idx}]`, out));
  } else if (value && typeof value === 'object') {
    for (const [key, val] of Object.entries(value)) {
      collectStrings(val, `${path}.${key}`, out);
    }
  }
  return out;
}

describe('Verified Criterion Catalog Dataset', () => {
  it('1. maintains consistent full-archive catalog and archive metadata invariants', () => {
    expect(CATALOG.lists.length).toBeGreaterThanOrEqual(713);

    const closetLists = CATALOG.lists.filter((l) => l.listType === 'closet-picks');
    const top10Lists = CATALOG.lists.filter((l) => l.listType === 'top-10');
    expect(closetLists.length).toBeGreaterThanOrEqual(439);
    expect(top10Lists.length).toBeGreaterThanOrEqual(274);
    expect(closetLists.length + top10Lists.length).toBe(CATALOG.lists.length);

    const totalPicks = CATALOG.lists.reduce((sum, l) => sum + l.picks.length, 0);
    expect(totalPicks).toBeGreaterThanOrEqual(6551);

    const films = Object.values(CATALOG.filmsById);
    expect(films.length).toBeGreaterThanOrEqual(1207);
    expect(films.filter((f) => f.kind === 'film').length).toBeGreaterThan(1000);
    expect(films.filter((f) => f.kind === 'boxset').length).toBeGreaterThanOrEqual(80);
    expect(films.filter((f) => f.kind === 'eclipse').length).toBeGreaterThanOrEqual(1);

    expect(CATALOG.archiveMetadata).toEqual({
      totalOfficialClosetPicks: closetLists.length,
      totalOfficialTop10Lists: top10Lists.length,
      mvpListsCount: CATALOG.lists.length,
      mvpUniqueFilmsCount: films.length,
      mvpTotalPicksCount: totalPicks,
    });
  });

  it('2. preserves the 18 featured lists first, contiguous 1-based pick orders, and unique films per list', () => {
    const featuredPickCounts: Record<string, number> = {
      'closet-530': 11,
      'closet-645': 8,
      'closet-984': 16,
      'closet-944': 20,
      'closet-887': 7,
      'closet-470': 17,
      'closet-634': 11,
      'closet-618': 12,
      'closet-575': 12,
      'closet-771': 7,
      'closet-666': 7,
      'closet-486': 16,
      'closet-823': 9,
      'closet-652': 15,
      'closet-647': 12,
      'top10-214': 10,
      'top10-115': 12,
      'top10-191': 9,
    };

    const first18Counts = Object.fromEntries(
      CATALOG.lists.slice(0, 18).map((l) => [l.id, l.picks.length]),
    );
    expect(first18Counts).toEqual(featuredPickCounts);

    for (const list of CATALOG.lists) {
      expect(list.picks.length).toBeGreaterThanOrEqual(1);

      const orders = list.picks.map((p) => p.order);
      expect(orders).toEqual(Array.from({ length: list.picks.length }, (_, i) => i + 1));

      const uniqueFilmIds = new Set(list.picks.map((p) => p.filmId));
      expect(uniqueFilmIds.size).toBe(list.picks.length);
    }
  });

  it('3. maintains unique IDs and complete referential integrity with zero orphan films', () => {
    const listIds = CATALOG.lists.map((l) => l.id);
    expect(new Set(listIds).size).toBe(listIds.length);
    for (const id of listIds) {
      expect(id).toMatch(/^(closet|top10)-\d+$/);
    }

    for (const [key, film] of Object.entries(CATALOG.filmsById)) {
      expect(key).toBe(film.id);
      expect(film.id).toMatch(/^(film|boxset)-\d+$/);
    }

    const referencedFilmIds = new Set<string>();
    for (const list of CATALOG.lists) {
      for (const pick of list.picks) {
        const film = getFilmById(pick.filmId);
        expect(film).toBeDefined();
        referencedFilmIds.add(pick.filmId);
      }
    }

    expect(referencedFilmIds.size).toBe(Object.keys(CATALOG.filmsById).length);
  });

  it('4. enforces valid official Criterion HTTPS URLs and CDN <-> S3 mirror parity', () => {
    for (const list of CATALOG.lists) {
      expect(list.officialListUrl).toMatch(
        /^https:\/\/www\.criterion\.com\/(shop\/collection|current\/top-10-lists)\/\d+-/,
      );
      expect(list.portraitUrl).toMatch(
        /^https:\/\/images\.criterion\.com\/(images|explore_images)\/.+\.(jpg|jpeg|png|webp)$/i,
      );
      expect(list.portraitFallbackS3Url).toBe(
        list.portraitUrl.replace(
          'https://images.criterion.com/',
          'https://s3.amazonaws.com/criterion-production/',
        ),
      );
    }

    for (const film of Object.values(CATALOG.filmsById)) {
      if (film.kind === 'film') {
        expect(film.officialUrl).toMatch(/^https:\/\/www\.criterion\.com\/films\/\d+-/);
      } else {
        expect(film.officialUrl).toMatch(/^https:\/\/www\.criterion\.com\/boxsets\/\d+-/);
      }

      expect(film.posterUrl).toMatch(
        /^https:\/\/images\.criterion\.com\/(films|product_images|release_boxshots)\/.+_large\.(jpg|png|webp)$/,
      );
      expect(film.posterMediumUrl).toBe(
        film.posterUrl.replace(/_large\.(\w+)$/, '_medium.$1'),
      );
      expect(film.posterSmallUrl).toBe(
        film.posterUrl.replace(/_large\.(\w+)$/, '_small.$1'),
      );
      expect(film.posterFallbackS3Url).toBe(
        film.posterUrl.replace(
          'https://images.criterion.com/',
          'https://s3.amazonaws.com/criterion-production/',
        ),
      );

      if (film.supportStillUrl) {
        expect(film.supportStillUrl).toMatch(
          /^https:\/\/images\.criterion\.com\/product_images\/.+_original\.jpg$/,
        );
      }
    }
  });

  it('5. normalizes all Vimeo and YouTube video links cleanly', () => {
    for (const list of CATALOG.lists) {
      if (list.listType === 'closet-picks') {
        if (list.vimeoUrl) {
          expect(list.vimeoUrl).toMatch(/^https:\/\/vimeo\.com\/\d+$/);
          expect(list.vimeoUrl).not.toContain('/videos/videos/');
        }
        if (list.youtubeUrl) {
          expect(list.youtubeUrl).toMatch(
            /^https:\/\/www\.youtube\.com\/watch\?v=[A-Za-z0-9_-]+$/,
          );
        }
      } else {
        expect(list.vimeoUrl).toBeUndefined();
        expect(list.youtubeUrl).toBeUndefined();
      }
    }
  });

  it('6. passes strict text hygiene checks (no NBSP, no U+2011, no HTML entities, no markdown escapes)', () => {
    const allStrings = [
      ...collectStrings(CATALOG.lists, 'lists'),
      ...collectStrings(CATALOG.filmsById, 'filmsById'),
    ];

    for (const { path, text } of allStrings) {
      expect(text, `NBSP in ${path}`).not.toContain('\u00a0');
      expect(text, `Non-breaking hyphen in ${path}`).not.toContain('\u2011');
      expect(text, `Raw HTML entity in ${path}`).not.toMatch(RAW_HTML_ENTITY_RE);
      expect(text, `Box Set suffix in ${path}`).not.toContain('*(Box Set)*');
      expect(text, `Escaped pipe in ${path}`).not.toContain('\\|');
      expect(text, `Untrimmed whitespace in ${path}`).toBe(text.trim());
    }

    expect(getFilmById('film-34102')?.title).toBe('Ryuichi Sakamoto | Opus');
    expect(getFilmById('film-233')?.director).toBe(
      'Michael Powell and Emeric Pressburger',
    );
    expect(getFilmById('film-632')?.director).toBe(
      'Michael Powell and Emeric Pressburger',
    );
    expect(getFilmById('film-664')?.director).toBe(
      'David Maysles, Albert Maysles, Ellen Hovde, and Muffie Meyer',
    );
    expect(getFilmById('film-32158')?.director).toBe(
      'Arie Esiri and Chuko Esiri',
    );
    expect(getFilmById('film-370')?.aspectRatio).toBe(
      '1.37:1 (4K UHD and Blu-ray); 1.33:1 (DVD)',
    );
  });

  it('7. verifies official spine number coverage, deep-verified records, and complete non-truncated Top 10 quotes', () => {
    const numberedFilms = Object.values(CATALOG.filmsById).filter(
      (f) => f.spineNumber !== null,
    );
    expect(numberedFilms.length).toBeGreaterThanOrEqual(1050);

    // Original deep-verified records remain exact
    expect(getFilmById('film-165')?.spineNumber).toBe(2);
    expect(getFilmById('film-370')?.spineNumber).toBe(36);
    expect(getFilmById('film-233')?.spineNumber).toBe(44);
    expect(getFilmById('film-735')?.spineNumber).toBe(190);
    expect(getFilmById('film-284')?.spineNumber).toBe(217);
    expect(getFilmById('film-27534')?.spineNumber).toBe(551);
    expect(getFilmById('boxset-844')?.spineNumber).toBe(587);
    expect(getFilmById('film-28594')?.spineNumber).toBe(697);

    const eclipse = getFilmById('boxset-720');
    expect(eclipse?.kind).toBe('eclipse');
    expect(eclipse?.spineNumber).toBeNull();

    // Deep-verified metadata spot checks
    const sevenSamurai = getFilmById('film-165');
    expect(sevenSamurai?.caseThickness).toBe('triple-17mm');
    expect(sevenSamurai?.coverArtist).toBe('Neil Kellerhouse');
    expect(sevenSamurai?.originalTitle).toBe('Shichinin no samurai');
    expect(sevenSamurai?.supportStillUrl).toBeDefined();
    expect(sevenSamurai?.runtimeMinutes).toBe(207);

    expect(getFilmById('film-370')?.coverArtist).toBe('Juan Esteban Rodríguez');
    expect(getFilmById('film-735')?.coverArtist).toBe('Bill McMullen');
    expect(getFilmById('film-27534')?.coverArtist).toBe('Mike Mignola');
    expect(getFilmById('boxset-844')?.supportStillUrl).toBeDefined();

    // Closet Picks MUST NOT fabricate quotes or rank labels; Top 10 quotes must never be truncated with "..."
    for (const list of CATALOG.lists) {
      if (list.listType === 'closet-picks') {
        for (const pick of list.picks) {
          expect(pick.quote).toBeUndefined();
          expect(pick.rankLabel).toBeUndefined();
        }
      } else {
        for (const pick of list.picks) {
          expect(pick.rankLabel).toBeTruthy();
          if (pick.quote) {
            expect(pick.quote.endsWith('...')).toBe(false);
          }
        }
      }
    }

    // Wes Anderson 3-way tie verification
    const wes = getListById('top10-115')!;
    const tiePicks = wes.picks.filter((p) => p.order >= 3 && p.order <= 5);
    expect(tiePicks.map((p) => p.rankLabel)).toEqual([
      '3 (tie)',
      '3 (tie)',
      '3 (tie)',
    ]);
    expect(tiePicks[0].quote).toBeUndefined();
    expect(tiePicks[1].quote).toBeUndefined();
    expect(tiePicks[2].filmId).toBe('film-1431');
    expect(tiePicks[2].quote).toContain('Shohei Imamura');
  });

  it('8. enforces visual and formatting schema invariants across all 1207 editions and 713 lists', () => {
    for (const film of Object.values(CATALOG.filmsById)) {
      expect(film.spineColor).toMatch(/^#[0-9a-fA-F]{6}$/);
      expect(film.formats.length).toBeGreaterThanOrEqual(1);
      expect(film.formats.some((f) => f.format === film.primaryFormat)).toBe(true);
      if (film.kind === 'boxset' || film.kind === 'eclipse') {
        expect(film.caseThickness).toBe('box-22mm');
      }
    }

    for (const list of CATALOG.lists) {
      expect(list.celebrityNames.length).toBeGreaterThanOrEqual(1);
    }
    expect(getListById('closet-944')?.celebrityNames).toHaveLength(2);
    expect(getListById('closet-486')?.celebrityNames).toHaveLength(2);
    expect(getListById('closet-647')?.celebrityNames).toHaveLength(2);
  });

  it('9. preserves rich cross-list film overlap across the full archive', () => {
    const counts = new Map<string, number>();
    for (const list of CATALOG.lists) {
      for (const pick of list.picks) {
        counts.set(pick.filmId, (counts.get(pick.filmId) ?? 0) + 1);
      }
    }

    const overlapping = Array.from(counts.entries()).filter(([, count]) => count >= 2);
    expect(overlapping.length).toBeGreaterThan(700);
    expect(counts.get('film-150')).toBeGreaterThanOrEqual(30);
    expect(counts.get('film-165')).toBeGreaterThanOrEqual(20);
  });

  it('10. exposes reliable lookup and cross-reference helpers', () => {
    expect(getListById('closet-530')?.celebrityName).toBe('Bong Joon Ho');
    expect(getListById('nonexistent')).toBeUndefined();

    expect(getFilmById('film-165')?.title).toBe('Seven Samurai');
    expect(getFilmById('nonexistent')).toBeUndefined();

    const bong = getListById('closet-530')!;
    const resolved = getResolvedPicks(bong);
    expect(resolved).toHaveLength(11);
    expect(resolved.map((r) => r.entry.order)).toEqual([
      1, 2, 3, 4, 5, 6, 7, 8, 9, 10, 11,
    ]);
    for (const { entry, film } of resolved) {
      expect(film.id).toBe(entry.filmId);
    }

    const otherFor8Half = getOtherListsForFilm('film-150', 'closet-618').map(
      (l) => l.id,
    );
    expect(otherFor8Half.slice(0, 2)).toEqual(['closet-823', 'top10-214']);
    expect(otherFor8Half.length).toBeGreaterThanOrEqual(30);

    const otherForMankind = getOtherListsForFilm('film-599', 'closet-984').map(
      (l) => l.id,
    );
    expect(otherForMankind).toContain('top10-191');

    const roles = getAvailableRoles();
    expect(roles.length).toBeGreaterThanOrEqual(4);
    expect(roles.reduce((sum, r) => sum + r.count, 0)).toBe(CATALOG.lists.length);
    for (const r of roles) {
      expect(toRoleSlug(r.role)).toMatch(/^[a-z0-9-]+$/);
    }
  });

  it('11. preserves complete includedFilms rosters for all 20 featured box sets and Eclipse sets', () => {
    const setsWithRosters = Object.values(CATALOG.filmsById).filter(
      (f) =>
        (f.kind === 'boxset' || f.kind === 'eclipse') &&
        Array.isArray(f.includedFilms) &&
        f.includedFilms.length >= 2,
    );
    expect(setsWithRosters.length).toBeGreaterThanOrEqual(20);

    for (const set of setsWithRosters) {
      for (const item of set.includedFilms ?? []) {
        expect(item.title.trim().length).toBeGreaterThan(0);
        expect(String(item.year).trim().length).toBeGreaterThan(0);
      }
    }

    expect(getFilmById('boxset-1427')?.includedFilms).toHaveLength(39);
    expect(getFilmById('boxset-2648')?.includedFilms).toHaveLength(15);
    expect(getFilmById('boxset-3626')?.includedFilms).toHaveLength(14);
  });
});
