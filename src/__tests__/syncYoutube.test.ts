import { describe, expect, it } from 'vitest';
import {
  buildDraftObject,
  buildFilmMatcher,
  isAlreadyCataloged,
  parseClosetDescription,
  parsePickLine,
  parseYouTubeAtomFeed,
  renderSyncReportMarkdown,
} from '../../scripts/sync-youtube-closet.mjs';

const SAMPLE_FEED_XML = `<?xml version="1.0" encoding="UTF-8"?>
<feed xmlns:yt="http://www.youtube.com/xml/schemas/2015" xmlns:media="http://search.yahoo.com/mrss/" xmlns="http://www.w3.org/2005/Atom">
  <entry>
    <yt:videoId>2cIkJzjtmpE</yt:videoId>
    <title>Lee Chang-dong's Closet Picks</title>
    <link rel="alternate" href="https://www.youtube.com/watch?v=2cIkJzjtmpE"/>
    <published>2026-12-04T18:50:25+00:00</published>
    <media:group>
      <media:thumbnail url="https://i1.ytimg.com/vi/2cIkJzjtmpE/hqdefault.jpg"/>
      <media:description>Subscribe to Criterion: https://www.youtube.com/channel/UCAP57cF-FSjJKzzXg7ntPlQ

The filmmaker explores Krzysztof Kieślowski’s DEKALOG &amp; THE DOUBLE LIFE OF VÉRONIQUE.

The Films:
DEKALOG (Krzysztof Kieślowski, 1988)*
THELMA &amp; LOUISE (Ridley Scott, 1991)
JOHN CASSAVETES: FIVE FILMS*

Shop the Picks from criterion.com: https://www.criterion.com/shop/collection/1034-lee-chang-dong-s-closet-picks</media:description>
    </media:group>
  </entry>
  <entry>
    <yt:videoId>PSZbXfu4Vgs</yt:videoId>
    <title>Lee Chang-dong on John Cassavetes | Criterion Closet Picks</title>
    <link rel="alternate" href="https://www.youtube.com/shorts/PSZbXfu4Vgs"/>
    <published>2026-12-09T18:26:30+00:00</published>
    <media:group>
      <media:description>Short clip should be filtered out.</media:description>
    </media:group>
  </entry>
  <entry>
    <yt:videoId>wIKwsfbN42s</yt:videoId>
    <title>Coming to the Criterion Collection in December | Teaser</title>
    <link rel="alternate" href="https://www.youtube.com/watch?v=wIKwsfbN42s"/>
    <published>2026-12-05T14:00:17+00:00</published>
    <media:group>
      <media:description>Teaser should be filtered out.</media:description>
    </media:group>
  </entry>
</feed>`;

describe('YouTube Closet Picks Sync Pipeline', () => {
  it('filters out Shorts and non-Closet videos and decodes XML entities cleanly', () => {
    const entries = parseYouTubeAtomFeed(SAMPLE_FEED_XML);
    expect(entries).toHaveLength(1);
    const [entry] = entries;
    expect(entry.videoId).toBe('2cIkJzjtmpE');
    expect(entry.celebrityName).toBe('Lee Chang-dong');
    expect(entry.publishedAt).toBe('2026-12-04');
    expect(entry.dateLabel).toBe('Dec 4, 2026');
    expect(entry.criterionId).toBe(1034);
    expect(entry.officialListUrl).toBe(
      'https://www.criterion.com/shop/collection/1034-lee-chang-dong-s-closet-picks',
    );
    expect(entry.introNote).toContain('DEKALOG & THE DOUBLE LIFE OF VÉRONIQUE');
    expect(entry.picks).toHaveLength(3);
    expect(entry.picks[1].title).toBe('THELMA & LOUISE');
    expect(entry.picks[2].title).toBe('JOHN CASSAVETES: FIVE FILMS');
  });

  it('parses pick lines across film, year-only, and boxset formats', () => {
    expect(parsePickLine('CRASH (David Cronenberg, 1997)*')).toEqual({
      raw: 'CRASH (David Cronenberg, 1997)',
      title: 'CRASH',
      director: 'David Cronenberg',
      year: '1997',
    });
    expect(parsePickLine('BEASTIE BOYS VIDEO ANTHOLOGY (2000)')).toEqual({
      raw: 'BEASTIE BOYS VIDEO ANTHOLOGY (2000)',
      title: 'BEASTIE BOYS VIDEO ANTHOLOGY',
      director: null,
      year: '2000',
    });
    expect(parsePickLine('PASOLINI 101*')).toEqual({
      raw: 'PASOLINI 101',
      title: 'PASOLINI 101',
      director: null,
      year: null,
    });
  });

  it('parses different Picks header styles cleanly', () => {
    const parsed = parseClosetDescription(
      `Subscribe to Criterion: https://youtube.com\n\nIntro paragraph.\n\nAnthony's Picks:\nCRASH (David Cronenberg, 1997)\nPASOLINI 101\n\nWatch on criterionchannel.com`,
    );
    expect(parsed.introNote).toBe('Intro paragraph.');
    expect(parsed.picks).toHaveLength(2);
  });

  it('matches local catalog films accurately and guards against different-director remakes', () => {
    const mockFilms = {
      'film-28661': {
        id: 'film-28661',
        title: 'Dekalog',
        director: 'Krzysztof Kieślowski',
        year: 1988,
      },
      'film-30000': {
        id: 'film-30000',
        title: 'Roma',
        director: 'Alfonso Cuarón',
        year: 2018,
      },
      'boxset-558': {
        id: 'boxset-558',
        title: 'John Cassavetes: Five Films',
        director: 'John Cassavetes',
      },
    };
    const matchPick = buildFilmMatcher(mockFilms, {
      'john cassavetes five films': 'boxset-558',
    });

    expect(
      matchPick({ title: 'DEKALOG', director: 'Krzysztof Kieślowski', year: '1988' }),
    ).toMatchObject({ filmId: 'film-28661' });

    expect(
      matchPick({ title: 'JOHN CASSAVETES: FIVE FILMS', director: null, year: null }),
    ).toMatchObject({ filmId: 'boxset-558', matchType: 'alias' });

    // Must NOT falsely match Fellini's Roma (1972) to Cuarón's Roma (2018)
    expect(
      matchPick({ title: 'ROMA', director: 'Federico Fellini', year: '1972' }),
    ).toMatchObject({ filmId: null, matchType: 'unmatched' });
  });

  it('deduplicates already-cataloged lists and renders a PR checklist report', () => {
    const [entry] = parseYouTubeAtomFeed(SAMPLE_FEED_XML);
    expect(
      isAlreadyCataloged(entry, [
        {
          id: 'closet-1034',
          criterionId: 1034,
          listType: 'closet-picks',
          celebrityName: 'Lee Chang-dong',
          publishedYear: 2026,
          sourceFeedId: '2cIkJzjtmpE',
        },
      ]),
    ).toBe(true);
    expect(isAlreadyCataloged(entry, [])).toBe(false);

    const matchedPicks = [
      { raw: 'DEKALOG (Krzysztof Kieślowski, 1988)', title: 'DEKALOG', filmId: 'film-28661' },
      { raw: 'THELMA & LOUISE (Ridley Scott, 1991)', title: 'THELMA & LOUISE', filmId: null },
    ];
    const draft = buildDraftObject(entry, matchedPicks);
    expect(draft.id).toBe('closet-1034');
    expect(draft._draftStatus.matchedFilmsCount).toBe(1);
    expect(draft._draftStatus.unmatchedFilmsCount).toBe(1);

    const md = renderSyncReportMarkdown(
      [{ entry, matchedPicks, draft, draftRelPath: 'data/drafts/closet-1034.json' }],
      '2026-12-09',
    );
    expect(md).toContain('Lee Chang-dong');
    expect(md).toContain('**1/2**');
    expect(md).toContain('THELMA & LOUISE');
  });
});
