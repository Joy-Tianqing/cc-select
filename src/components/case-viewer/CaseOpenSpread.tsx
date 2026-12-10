import type {
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionFilm,
} from '../../types/criterion';
import { CriterionLogoC } from '../common/CriterionLogoC';
import { OpticalDisc } from './OpticalDisc';

export interface CaseOpenSpreadProps {
  film: CriterionFilm;
  list: CelebrityPickList;
  pickEntry: CelebrityPickEntry;
  isSpinning: boolean;
  onToggleSpin: () => void;
}

function getBookletSpineTag(film: CriterionFilm): string {
  if (film.spineNumber !== null) {
    return `SPINE #${film.spineNumber}`;
  }
  if (film.kind === 'eclipse') {
    return 'ECLIPSE SERIES';
  }
  if (film.kind === 'boxset') {
    return 'BOX SET';
  }
  return 'CRITERION';
}

export function CaseOpenSpread({
  film,
  list,
  pickEntry,
  isSpinning,
  onToggleSpin,
}: CaseOpenSpreadProps) {
  const hasQuote = Boolean(pickEntry.quote && pickEntry.quote.trim().length > 0);
  const spineTag = getBookletSpineTag(film);
  const accentColor = film.spineAccentColor || 'var(--accent-criterion)';

  const secondaryTitle =
    film.originalTitle && film.originalTitle !== film.title
      ? film.originalTitle
      : film.titleZh && film.titleZh !== film.title
        ? film.titleZh
        : null;

  return (
    <div data-testid="case-open-spread" className="case-open-spread">
      {/* Left Interior Shell: Clear Retaining Clips + Archival Cream Booklet */}
      <div className="case-open-panel">
        <div
          className="case-booklet-clip case-booklet-clip--top"
          aria-hidden="true"
        />
        <div
          className="case-booklet-clip case-booklet-clip--bottom"
          aria-hidden="true"
        />

        <article data-testid="case-booklet" className="case-booklet">
          {/* Booklet Header */}
          <div className="flex items-center justify-between gap-2 border-b border-black/15 pb-2">
            <div className="flex items-center gap-1.5 text-[var(--paper-ink)]">
              <CriterionLogoC size={15} className="shrink-0" />
              <span className="text-[8px] font-bold tracking-[0.16em] uppercase">
                CRITERION BOOKLET
              </span>
            </div>
            <span className="cc-tabular text-[8px] font-semibold tracking-[0.08em] text-[var(--paper-ink-muted)]">
              {spineTag}
            </span>
          </div>

          {/* Booklet Film Title + Editorial Note / Quote */}
          <div className="my-3 flex flex-1 flex-col gap-2.5 overflow-y-auto pr-1">
            <div>
              <h3
                className="text-base font-bold leading-snug text-[var(--paper-ink)]"
                style={{ fontFamily: 'var(--font-serif)' }}
              >
                {film.title}
              </h3>
              {secondaryTitle ? (
                <p
                  className="mt-0.5 text-[11px] italic text-[var(--paper-ink-muted)]"
                  style={{ fontFamily: 'var(--font-serif)' }}
                >
                  {secondaryTitle}
                </p>
              ) : null}
              <p className="mt-1 text-[10px] font-medium tracking-[0.04em] uppercase text-[var(--paper-ink-muted)]">
                {film.director}
                {film.year ? ` · ${film.year}` : ''}
              </p>
              <div
                className="mt-2 h-[2px] w-10"
                style={{ backgroundColor: accentColor }}
              />
            </div>

            <div
              data-testid="case-booklet-quote"
              className="flex flex-col gap-1.5"
            >
              {pickEntry.rankLabel ? (
                <span className="cc-tabular inline-flex w-fit items-center rounded bg-black/8 px-1.5 py-0.5 text-[9px] font-bold tracking-[0.08em] uppercase text-[var(--paper-ink)]">
                  Top 10 · Rank #{pickEntry.rankLabel}
                </span>
              ) : (
                <span className="cc-tabular inline-flex w-fit items-center rounded bg-black/8 px-1.5 py-0.5 text-[9px] font-bold tracking-[0.08em] uppercase text-[var(--paper-ink)]">
                  Closet Pick #{pickEntry.order}
                </span>
              )}

              {hasQuote ? (
                <>
                  <blockquote
                    className="text-[12px] italic leading-relaxed text-[var(--paper-ink)]"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    “{pickEntry.quote}”
                  </blockquote>
                  <p className="text-[10px] font-semibold tracking-[0.03em] text-[var(--paper-ink-muted)]">
                    — {list.celebrityName} ({list.listTitle})
                  </p>
                </>
              ) : (
                <>
                  <p
                    className="text-[11.5px] leading-relaxed text-[var(--paper-ink)]"
                    style={{ fontFamily: 'var(--font-serif)' }}
                  >
                    Selected by <strong>{list.celebrityName}</strong> for{' '}
                    <em>{list.listTitle}</em> ({list.dateLabel}).
                  </p>
                  {list.introNote ? (
                    <p className="text-[10.5px] leading-relaxed text-[var(--paper-ink-muted)]">
                      {list.introNote}
                    </p>
                  ) : null}
                </>
              )}
            </div>
          </div>

          {/* Booklet Footer Credit */}
          <div className="border-t border-black/15 pt-2 text-[9px] text-[var(--paper-ink-muted)]">
            {film.essayAuthor ? (
              <div className="font-semibold text-[var(--paper-ink)]">
                Essay by {film.essayAuthor}
              </div>
            ) : (
              <div>
                {list.listTitle} · {list.dateLabel}
              </div>
            )}
            <div className="mt-0.5 flex items-center justify-between gap-2 text-[8px] uppercase tracking-[0.08em]">
              <span>{film.primaryFormat}</span>
              {film.coverArtist ? <span>Cover: {film.coverArtist}</span> : null}
            </div>
          </div>
        </article>
      </div>

      {/* Center Translucent Polycarbonate Hinge Spine */}
      <div
        className="case-open-hinge"
        aria-hidden="true"
        style={{
          boxShadow: `inset 0 0 12px ${film.spineColor}55`,
        }}
      />

      {/* Right Interior Shell: Molded Disc Tray + Interactive OpticalDisc */}
      <div className="case-open-panel gap-3">
        <div className="case-disc-well">
          <div className="case-disc-rosette" aria-hidden="true" />
          <OpticalDisc
            film={film}
            isSpinning={isSpinning}
            onToggleSpin={onToggleSpin}
          />
        </div>
        <p className="text-center text-[11px] text-[var(--text-secondary)]">
          {isSpinning
            ? '碟片旋转中 · 点击停止 (Spinning)'
            : '点击碟片旋转 · 聚焦后可按空格/回车 (Tap disc to spin)'}
        </p>
      </div>
    </div>
  );
}
