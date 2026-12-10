import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';
import type { CelebrityPickList, CriterionFilm } from '../types/criterion';
import {
  DEFAULT_FILTER_STATE,
  filterAndSortLists,
  isRecentList,
  parseDateLabelToIso,
  toRoleSlug,
} from '../utils/searchFilter';
import { getContrastRatio, getReadableTextColor } from '../utils/colorContrast';
import { BARCODE_VIEWBOX_WIDTH, generateBarcodeBars } from '../utils/barcode';
import { CATALOG } from '../data';
import { readUrlState, writeUrlState } from '../utils/urlState';

const MOCK_FILMS: Record<string, CriterionFilm> = {
  'film-165': {
    id: 'film-165',
    criterionId: 165,
    kind: 'film',
    spineNumber: 2,
    title: 'Seven Samurai',
    originalTitle: 'Shichinin no samurai',
    titleZh: '七武士',
    director: 'Akira Kurosawa',
    formats: [{ format: '4K UHD + Blu-ray', discs: 3 }],
    primaryFormat: '4K UHD + Blu-ray',
    caseThickness: 'triple-17mm',
    posterUrl: 'https://images.criterion.com/films/a/b_large.jpg',
    posterMediumUrl: 'https://images.criterion.com/films/a/b_medium.jpg',
    posterSmallUrl: 'https://images.criterion.com/films/a/b_small.jpg',
    posterFallbackS3Url: 'https://s3.amazonaws.com/criterion-production/films/a/b_large.jpg',
    officialUrl: 'https://www.criterion.com/films/165-seven-samurai',
    spineColor: '#1d1f23',
  },
  'film-233': {
    id: 'film-233',
    criterionId: 233,
    kind: 'film',
    spineNumber: 44,
    title: 'The Red Shoes',
    titleZh: '红菱艳',
    // Intentionally include NBSP to verify runtime whitespace normalization resilience
    director: 'Michael Powell\u00a0and Emeric Pressburger',
    formats: [{ format: '4K UHD + Blu-ray', discs: 2 }],
    primaryFormat: '4K UHD + Blu-ray',
    caseThickness: 'standard-14mm',
    posterUrl: 'https://images.criterion.com/films/c/d_large.jpg',
    posterMediumUrl: 'https://images.criterion.com/films/c/d_medium.jpg',
    posterSmallUrl: 'https://images.criterion.com/films/c/d_small.jpg',
    posterFallbackS3Url: 'https://s3.amazonaws.com/criterion-production/films/c/d_large.jpg',
    officialUrl: 'https://www.criterion.com/films/233-the-red-shoes',
    spineColor: '#9c1f24',
  },
  'boxset-720': {
    id: 'boxset-720',
    criterionId: 720,
    kind: 'eclipse',
    spineNumber: null,
    title: 'Eclipse Series 21: Oshima’s Outlaw Sixties',
    director: 'Collector’s Set',
    formats: [{ format: 'Box Set', discs: 3 }],
    primaryFormat: 'Box Set',
    caseThickness: 'box-22mm',
    posterUrl: 'https://images.criterion.com/product_images/e/f_large.jpg',
    posterMediumUrl: 'https://images.criterion.com/product_images/e/f_medium.jpg',
    posterSmallUrl: 'https://images.criterion.com/product_images/e/f_small.jpg',
    posterFallbackS3Url:
      'https://s3.amazonaws.com/criterion-production/product_images/e/f_large.jpg',
    officialUrl: 'https://www.criterion.com/boxsets/720-eclipse',
    spineColor: '#232225',
  },
};

const MOCK_LISTS: CelebrityPickList[] = [
  {
    id: 'closet-530',
    criterionId: 530,
    listType: 'closet-picks',
    celebrityName: 'Bong Joon Ho',
    celebrityNames: ['Bong Joon Ho'],
    celebrityNameZh: '奉俊昊',
    role: 'Director',
    roleZh: '导演',
    listTitle: 'Bong Joon Ho’s Closet Picks',
    dateLabel: 'Jun 27, 2014',
    publishedYear: 2014,
    portraitUrl: 'https://images.criterion.com/images/1/p_original.jpg',
    portraitFallbackS3Url:
      'https://s3.amazonaws.com/criterion-production/images/1/p_original.jpg',
    vimeoUrl: 'https://vimeo.com/769120341',
    introNote: 'Closet intro',
    officialListUrl: 'https://www.criterion.com/shop/collection/530-bong',
    picks: [
      { filmId: 'boxset-720', order: 1 },
      { filmId: 'missing-film-id', order: 2 },
    ],
  },
  {
    id: 'closet-944',
    criterionId: 944,
    listType: 'closet-picks',
    celebrityName: 'Sofia Coppola & Marc Jacobs',
    celebrityNames: ['Sofia Coppola', 'Marc Jacobs'],
    celebrityNameZh: '索菲亚·科波拉与马克·雅可布',
    role: 'Director & Designer',
    roleZh: '导演与设计师',
    listTitle: 'Sofia Coppola & Marc Jacobs’s Closet Picks',
    dateLabel: 'Mar 3, 2026',
    publishedYear: 2026,
    portraitUrl: 'https://images.criterion.com/images/2/p_original.jpg',
    portraitFallbackS3Url:
      'https://s3.amazonaws.com/criterion-production/images/2/p_original.jpg',
    vimeoUrl: 'https://vimeo.com/1177719913',
    introNote: 'Duo closet intro',
    officialListUrl: 'https://www.criterion.com/shop/collection/944-coppola',
    picks: [
      { filmId: 'film-165', order: 1 },
      { filmId: 'film-233', order: 2 },
    ],
  },
  {
    id: 'top10-214',
    criterionId: 214,
    listType: 'top-10',
    celebrityName: 'Martin Scorsese',
    celebrityNames: ['Martin Scorsese'],
    celebrityNameZh: '马丁·斯科塞斯',
    role: 'Director',
    roleZh: '导演',
    listTitle: 'Martin Scorsese’s Top 10',
    dateLabel: 'Jan 29, 2014',
    publishedYear: 2014,
    portraitUrl: 'https://images.criterion.com/explore_images/3/p_original.jpg',
    portraitFallbackS3Url:
      'https://s3.amazonaws.com/criterion-production/explore_images/3/p_original.jpg',
    introNote: 'Top 10 intro',
    officialListUrl: 'https://www.criterion.com/current/top-10-lists/214-scorsese',
    picks: [{ filmId: 'film-233', order: 1, rankLabel: '1' }],
  },
];

describe('searchFilter utilities', () => {
  it('exposes expected DEFAULT_FILTER_STATE and preserves original array without mutation', () => {
    expect(DEFAULT_FILTER_STATE).toEqual({
      query: '',
      listType: 'all',
      role: 'all',
      sortBy: 'featured',
    });

    const snapshot = [...MOCK_LISTS];
    const result = filterAndSortLists(MOCK_LISTS, MOCK_FILMS, DEFAULT_FILTER_STATE);
    expect(result).toEqual(snapshot);
    expect(result).not.toBe(MOCK_LISTS);
    expect(MOCK_LISTS).toEqual(snapshot);
  });

  it('matches celebrity names (EN/ZH/duo), roles, film titles (EN/ZH/original), directors (with NBSP), and spine #', () => {
    // Individual duo member search
    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        ...DEFAULT_FILTER_STATE,
        query: 'marc jacobs',
      }).map((l) => l.id),
    ).toEqual(['closet-944']);

    // Chinese celebrity name
    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        ...DEFAULT_FILTER_STATE,
        query: '奉俊昊',
      }).map((l) => l.id),
    ).toEqual(['closet-530']);

    // Chinese film title & originalTitle
    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        ...DEFAULT_FILTER_STATE,
        query: '七武士',
      }).map((l) => l.id),
    ).toEqual(['closet-944']);

    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        ...DEFAULT_FILTER_STATE,
        query: 'Shichinin',
      }).map((l) => l.id),
    ).toEqual(['closet-944']);

    // Director with \u00a0 non-breaking space normalization
    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        ...DEFAULT_FILTER_STATE,
        query: 'michael powell and',
      }).map((l) => l.id),
    ).toEqual(['closet-944', 'top10-214']);

    // Spine number formats (#44, 44, spine 44)
    for (const q of ['#44', '44', 'spine #44', 'spine 44']) {
      expect(
        filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
          ...DEFAULT_FILTER_STATE,
          query: q,
        }).map((l) => l.id),
      ).toEqual(['closet-944', 'top10-214']);
    }

    // Searching "null" must NEVER match unnumbered Eclipse sets
    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        ...DEFAULT_FILTER_STATE,
        query: 'null',
      }),
    ).toEqual([]);
  });

  it('combines listType, role, query filters and sorts deterministically', () => {
    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        query: 'red shoes',
        listType: 'top-10',
        role: 'director',
        sortBy: 'featured',
      }).map((l) => l.id),
    ).toEqual(['top10-214']);

    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        query: 'nonexistent-film-xyz',
        listType: 'all',
        role: 'all',
        sortBy: 'featured',
      }),
    ).toEqual([]);

    // picks-desc tie-breaks alphabetically by celebrityName
    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        ...DEFAULT_FILTER_STATE,
        sortBy: 'picks-desc',
      }).map((l) => l.id),
    ).toEqual(['closet-530', 'closet-944', 'top10-214']);

    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        ...DEFAULT_FILTER_STATE,
        sortBy: 'newest',
      }).map((l) => l.id),
    ).toEqual(['closet-944', 'closet-530', 'top10-214']);

    expect(
      filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
        ...DEFAULT_FILTER_STATE,
        sortBy: 'name-asc',
      }).map((l) => l.id),
    ).toEqual(['closet-530', 'top10-214', 'closet-944']);
  });

  it('parses dateLabel strings to ISO and detects recent lists accurately', () => {
    expect(parseDateLabelToIso('Jun 27, 2014', 2014)).toBe('2014-06-27');
    expect(parseDateLabelToIso('Dec 4, 2026', 2026)).toBe('2026-12-04');
    expect(parseDateLabelToIso('2026-12-09', 2026)).toBe('2026-12-09');
    expect(parseDateLabelToIso('', 2020)).toBe('2020-01-01');

    expect(
      isRecentList({ dateLabel: 'Dec 4, 2026', publishedYear: 2026 }, '2026-12-09'),
    ).toBe(true);
    expect(
      isRecentList({ dateLabel: 'Oct 1, 2026', publishedYear: 2026 }, '2026-12-09'),
    ).toBe(false);
  });

  it('normalizes role slugs cleanly', () => {
    expect(toRoleSlug('Director')).toBe('director');
    expect(toRoleSlug('Director & Writer')).toBe('director-writer');
    expect(toRoleSlug('  Actor & Director  ')).toBe('actor-director');
  });

  it('rejects spine substring, prefix, and cross-token false positives', () => {
    // On mock lists with numbered spines (#2, #44), partial spine tokens must never match
    for (const q of ['pine', 'spin', '2 spine', '#4']) {
      expect(
        filterAndSortLists(MOCK_LISTS, MOCK_FILMS, {
          ...DEFAULT_FILTER_STATE,
          query: q,
        }),
        `Expected "${q}" to return [] on MOCK_LISTS`,
      ).toEqual([]);
    }

    // On live CATALOG, "2 spine" returns [] (never matches #2 or #217)
    expect(
      filterAndSortLists(CATALOG.lists, CATALOG.filmsById, {
        ...DEFAULT_FILTER_STATE,
        query: '2 spine',
      }),
      'Expected "2 spine" to return [] on live CATALOG',
    ).toEqual([]);

    // "#2", "spine #2", and "spine 2" match ONLY lists containing Spine #2 (Seven Samurai), never #217 (Tokyo Story)
    const spine2Ids = filterAndSortLists(CATALOG.lists, CATALOG.filmsById, {
      ...DEFAULT_FILTER_STATE,
      query: '#2',
    }).map((l) => l.id);
    expect(spine2Ids).toContain('closet-771');
    expect(spine2Ids).not.toContain('closet-530');
    for (const q of ['spine #2', 'spine 2']) {
      expect(
        filterAndSortLists(CATALOG.lists, CATALOG.filmsById, {
          ...DEFAULT_FILTER_STATE,
          query: q,
        }).map((l) => l.id),
      ).toEqual(spine2Ids);
    }
  });

  it('matches curly apostrophes, Latin diacritics, 8½, and CJK queries against live CATALOG', () => {
    const cases: Array<[string, string[]]> = [
      ["L'avventura", ['top10-214']],
      ["A Hard Day's Night", ['closet-887']],
      ["Bong Joon Ho's", ['closet-530']],
      ['Francois Truffaut', ['closet-645', 'closet-634']],
      ['Kieslowski', ['closet-470', 'closet-771']],
      ['Bunuel', ['closet-944', 'top10-115']],
      ['8½', ['closet-618', 'closet-486', 'closet-823', 'top10-214']],
      ['奉俊昊', ['closet-530']],
      ['七武士', ['closet-771']],
      ['第七封印', ['closet-486']],
      ['Easy Rider', ['closet-887']],
    ];

    for (const [query, expectedIds] of cases) {
      const matchedIds = filterAndSortLists(CATALOG.lists, CATALOG.filmsById, {
        ...DEFAULT_FILTER_STATE,
        query,
      }).map((l) => l.id);
      for (const expectedId of expectedIds) {
        expect(
          matchedIds,
          `Query "${query}" should include ${expectedId}`,
        ).toContain(expectedId);
      }
    }
  });
});

describe('colorContrast utilities', () => {
  it('computes accurate WCAG 2.1 contrast ratios and handles shorthand/malformed hexes', () => {
    expect(getContrastRatio('#ffffff', '#000000')).toBeCloseTo(21, 5);
    expect(getContrastRatio('#fff', '000')).toBeCloseTo(21, 5);
    expect(getContrastRatio('#1f5ea8', '#1f5ea8')).toBeCloseTo(1, 5);
    expect(getContrastRatio('#1f5ea8', '#f5f3ee')).toBeCloseTo(
      getContrastRatio('#f5f3ee', '#1f5ea8'),
      6,
    );
    expect(getContrastRatio('invalid', '#ffffff')).toBe(1);
  });

  it('guarantees >= 4.5:1 WCAG AA across dark, light, and tricky mid-tone backgrounds', () => {
    const testColors = [
      '#0e0e10',
      '#1f5ea8',
      '#000000',
      '#f4efe6',
      '#ffffff',
      '#ffd700',
      '#767676',
      '#777777',
      '#808080',
      '#c84b31',
      '#2e856e',
      '#b5651d',
    ];

    for (const bg of testColors) {
      const fg = getReadableTextColor(bg);
      expect(getContrastRatio(bg, fg), `Contrast failed for ${bg} -> ${fg}`).toBeGreaterThanOrEqual(4.5);
    }

    // Full grayscale sweep (every 5 steps from 0..255)
    for (let v = 0; v <= 255; v += 5) {
      const hex = `#${v.toString(16).padStart(2, '0').repeat(3)}`;
      const fg = getReadableTextColor(hex);
      expect(getContrastRatio(hex, fg), `Grayscale contrast failed for ${hex}`).toBeGreaterThanOrEqual(4.5);
    }
  });

  it('honors preferredHex only when >= 4.5:1 and handles malformed inputs safely', () => {
    expect(getReadableTextColor('#111111', '#ffd700')).toBe('#ffd700');
    expect(getReadableTextColor('#111111', '#333333')).not.toBe('#333333');
    expect(
      getContrastRatio('#111111', getReadableTextColor('#111111', '#333333')),
    ).toBeGreaterThanOrEqual(4.5);

    expect(getReadableTextColor('')).toBe('#f5f1e8');
    expect(getReadableTextColor('xyz')).toBe('#f5f1e8');
    expect(getReadableTextColor('#12345')).toBe('#f5f1e8');
  });
});

describe('barcode utilities', () => {
  it('generates deterministic, distinct, non-overlapping bars within viewBox bounds', () => {
    const a1 = generateBarcodeBars(165);
    const a2 = generateBarcodeBars(165);
    const b = generateBarcodeBars(2);
    const c = generateBarcodeBars('boxset-844');

    expect(a1).toEqual(a2);
    expect(a1).not.toEqual(b);
    expect(a1).not.toEqual(c);

    for (const seed of [0, 2, 165, 'eclipse-21', '']) {
      const bars = generateBarcodeBars(seed);
      expect(bars.length).toBeGreaterThanOrEqual(20);

      for (let i = 0; i < bars.length; i += 1) {
        const bar = bars[i];
        expect(Number.isFinite(bar.x)).toBe(true);
        expect(Number.isFinite(bar.width)).toBe(true);
        expect(bar.x).toBeGreaterThanOrEqual(0);
        expect(bar.width).toBeGreaterThan(0);

        if (i > 0) {
          const prev = bars[i - 1];
          expect(bar.x).toBeGreaterThan(prev.x + prev.width);
        }
      }

      const last = bars[bars.length - 1];
      expect(last.x + last.width).toBeLessThanOrEqual(BARCODE_VIEWBOX_WIDTH);
    }
  });
});

describe('urlState utilities', () => {
  beforeEach(() => {
    window.history.replaceState(null, '', '/');
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    window.history.replaceState(null, '', '/');
  });

  it('reads list and film params cleanly while ignoring empty values', () => {
    expect(readUrlState()).toEqual({});

    window.history.replaceState(null, '', '/?list=closet-530');
    expect(readUrlState()).toEqual({ listId: 'closet-530' });

    window.history.replaceState(
      null,
      '',
      '/?list=%20closet-530%20&film=%20film-165%20',
    );
    expect(readUrlState()).toEqual({ listId: 'closet-530', filmId: 'film-165' });

    window.history.replaceState(null, '', '/?list=&film=%20');
    expect(readUrlState()).toEqual({});
  });

  it('writes and clears params while preserving unrelated query params and hash', () => {
    window.history.replaceState(null, '', '/gallery?utm=cc&lang=zh#shelf');

    writeUrlState({ listId: 'closet-530', filmId: 'film-165' });
    expect(window.location.pathname).toBe('/gallery');
    expect(window.location.hash).toBe('#shelf');
    const params = new URLSearchParams(window.location.search);
    expect(params.get('utm')).toBe('cc');
    expect(params.get('lang')).toBe('zh');
    expect(params.get('list')).toBe('closet-530');
    expect(params.get('film')).toBe('film-165');

    // Clear film only
    writeUrlState({ listId: 'closet-530' });
    expect(new URLSearchParams(window.location.search).get('film')).toBeNull();
    expect(new URLSearchParams(window.location.search).get('utm')).toBe('cc');

    // Drop dangling ? when all params cleared
    window.history.replaceState(null, '', '/gallery?list=closet-530#shelf');
    writeUrlState({});
    expect(window.location.search).toBe('');
    expect(window.location.pathname).toBe('/gallery');
    expect(window.location.hash).toBe('#shelf');
  });

  it('is SSR-safe when window is undefined', () => {
    vi.stubGlobal('window', undefined);
    expect(readUrlState()).toEqual({});
    expect(() => writeUrlState({ listId: 'closet-530' })).not.toThrow();
  });
});
