import { useState } from 'react';
import { ArrowUpRight, Disc3, ExternalLink, Quote, Sparkles } from 'lucide-react';
import type {
  CaseThickness,
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionFilm,
} from '../../types/criterion';

export interface FilmDetailsPanelProps {
  titleId: string;
  list: CelebrityPickList;
  film: CriterionFilm;
  pickEntry: CelebrityPickEntry;
  pickIndex: number;
  totalPicks: number;
  otherListsForFilm: CelebrityPickList[];
  onJumpToList: (listId: string, filmId: string) => void;
}

function getEditionSpineBadge(film: CriterionFilm): string {
  if (film.spineNumber !== null) {
    return `Spine #${film.spineNumber}`;
  }
  if (film.kind === 'eclipse') {
    return 'ECLIPSE';
  }
  if (film.kind === 'boxset') {
    return 'BOX SET';
  }
  return 'CRITERION';
}

function getThicknessLabel(thickness: CaseThickness): string {
  switch (thickness) {
    case 'triple-17mm':
      return '17mm Triple Scanavo';
    case 'box-22mm':
      return '22mm Box Set';
    case 'standard-14mm':
    default:
      return '14mm Scanavo';
  }
}

export function FilmDetailsPanel({
  titleId,
  list,
  film,
  pickEntry,
  pickIndex,
  totalPicks,
  otherListsForFilm,
  onJumpToList,
}: FilmDetailsPanelProps) {
  const [expandedAlsoPickedKey, setExpandedAlsoPickedKey] = useState<string | null>(null);
  const alsoPickedKey = `${list.id}::${film.id}`;
  const showAllAlsoPicked = expandedAlsoPickedKey === alsoPickedKey;
  const visibleOtherLists = showAllAlsoPicked
    ? otherListsForFilm
    : otherListsForFilm.slice(0, 12);

  const spineBadge = getEditionSpineBadge(film);
  const thicknessLabel = getThicknessLabel(film.caseThickness);
  const hasQuote = Boolean(pickEntry.quote && pickEntry.quote.trim().length > 0);

  const metaChips: string[] = [];
  if (film.year !== undefined && String(film.year).trim() !== '') {
    metaChips.push(String(film.year));
  }
  if (film.country) {
    metaChips.push(film.country);
  }
  if (typeof film.runtimeMinutes === 'number' && film.runtimeMinutes > 0) {
    metaChips.push(`${film.runtimeMinutes} min`);
  }
  if (film.colorMode) {
    metaChips.push(film.colorMode);
  }
  if (film.aspectRatio) {
    metaChips.push(film.aspectRatio);
  }
  if (film.languages && film.languages.length > 0) {
    metaChips.push(film.languages.join(' / '));
  }

  const synopsisText =
    film.synopsis?.trim() ||
    `${film.title}${film.year ? ` (${film.year})` : ''}, directed by ${film.director}. Official Criterion Collection ${film.primaryFormat} edition.`;

  return (
    <aside
      data-testid="film-details-panel"
      className="flex min-h-0 min-w-0 flex-col gap-4 border-t border-[var(--border-hairline)] bg-[var(--bg-surface-elevated)] p-4 pb-[max(1.25rem,env(safe-area-inset-bottom))] sm:gap-5 sm:p-6 lg:overflow-y-auto lg:border-t-0 lg:border-l"
    >
      {/* Edition Eyebrow Badges */}
      <div className="flex flex-wrap items-center gap-2">
        <span className="cc-tabular inline-flex items-center rounded border border-[var(--border-strong)] bg-white/6 px-2 py-0.5 text-[11px] font-semibold tracking-[0.08em] uppercase text-[var(--text-primary)]">
          {spineBadge}
        </span>
        <span className="inline-flex items-center rounded border border-[var(--border-subtle)] bg-black/30 px-2 py-0.5 text-[11px] font-medium text-[var(--text-secondary)]">
          {film.primaryFormat}
        </span>
        {film.directorApproved ? (
          <span
            className="inline-flex items-center gap-1 rounded px-2 py-0.5 text-[11px] font-semibold text-white"
            style={{ backgroundColor: 'var(--sticker-director-bg)' }}
          >
            <Sparkles className="h-3 w-3" aria-hidden="true" />
            Director-Approved
          </span>
        ) : null}
        <span className="cc-tabular ml-auto text-[11px] font-medium text-[var(--text-muted)]">
          {pickEntry.rankLabel
            ? `Rank #${pickEntry.rankLabel}`
            : `Pick ${pickIndex + 1} / ${totalPicks}`}
        </span>
      </div>

      {/* Title & Director Block */}
      <header className="space-y-1">
        <h2
          id={titleId}
          className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl"
          style={{ fontFamily: 'var(--font-serif)' }}
        >
          {film.title}
        </h2>
        {film.titleZh && film.titleZh !== film.title ? (
          <p className="text-sm font-medium text-[var(--text-secondary)]">
            {film.titleZh}
          </p>
        ) : null}
        {film.originalTitle && film.originalTitle !== film.title ? (
          <p
            className="text-xs italic text-[var(--text-muted)]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            {film.originalTitle}
          </p>
        ) : null}
        <p className="pt-1 text-sm text-[var(--text-secondary)]">
          <span className="text-[var(--text-muted)]">Directed by </span>
          <span className="font-medium text-[var(--text-primary)]">
            {film.director}
          </span>
        </p>
      </header>

      {/* Official Metadata Chips */}
      {metaChips.length > 0 ? (
        <div className="flex flex-wrap gap-1.5">
          {metaChips.map((chip, idx) => (
            <span
              key={`${idx}-${chip}`}
              className="cc-tabular rounded-md border border-[var(--border-hairline)] bg-[var(--bg-surface)] px-2 py-1 text-[11px] text-[var(--text-secondary)]"
            >
              {chip}
            </span>
          ))}
        </div>
      ) : null}

      {/* Formats & Scanavo Packaging Specs */}
      <section className="space-y-2">
        <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--text-muted)]">
          发行规格 · Formats &amp; Packaging
        </h3>
        <div className="flex flex-wrap gap-2">
          {film.formats.map((entry) => (
            <div
              key={`${entry.format}-${entry.discs}`}
              className="cc-tabular inline-flex items-center gap-1.5 rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2.5 py-1.5 text-xs text-[var(--text-primary)]"
            >
              <Disc3
                className="h-3.5 w-3.5 text-[var(--accent-gold)]"
                aria-hidden="true"
              />
              <span className="font-medium">{entry.format}</span>
              <span className="text-[var(--text-muted)]">
                · {entry.discs} {entry.discs === 1 ? 'disc' : 'discs'}
              </span>
              {entry.srp ? (
                <span className="text-[var(--accent-gold)]">· {entry.srp}</span>
              ) : null}
            </div>
          ))}
          <div className="inline-flex items-center rounded-lg border border-[var(--border-hairline)] bg-black/25 px-2.5 py-1.5 text-[11px] text-[var(--text-secondary)]">
            {thicknessLabel}
          </div>
        </div>
      </section>

      {/* Celebrity Selection Note / Quote Callout */}
      <section className="rounded-xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] p-4">
        <div className="mb-2 flex items-center justify-between gap-2">
          <div className="flex items-center gap-1.5 text-xs font-semibold text-[var(--text-primary)]">
            <Quote
              className="h-3.5 w-3.5 text-[var(--accent-criterion)]"
              aria-hidden="true"
            />
            <span>
              {list.celebrityName}
              {list.celebrityNameZh ? ` · ${list.celebrityNameZh}` : ''}
            </span>
          </div>
          <span className="rounded bg-white/8 px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.08em] uppercase text-[var(--text-secondary)]">
            {list.listType === 'top-10' ? 'Top 10' : 'Closet Picks'}
          </span>
        </div>

        {hasQuote ? (
          <blockquote
            className="text-[13px] italic leading-relaxed text-[var(--text-primary)]"
            style={{ fontFamily: 'var(--font-serif)' }}
          >
            “{pickEntry.quote}”
          </blockquote>
        ) : (
          <div className="space-y-1.5 text-xs leading-relaxed text-[var(--text-secondary)]">
            <p className="text-[var(--text-primary)]">
              入选 <strong>{list.listTitle}</strong>（{list.dateLabel}）
              {pickEntry.rankLabel ? ` · Rank #${pickEntry.rankLabel}` : ''}
            </p>
            {list.introNote ? <p>{list.introNote}</p> : null}
          </div>
        )}
      </section>

      {/* Cross-List Overlap ("Also Picked By") */}
      {otherListsForFilm.length > 0 ? (
        <section
          data-testid="film-also-picked-section"
          className="space-y-2 rounded-xl border border-[var(--accent-gold)]/28 bg-[var(--accent-gold)]/[0.06] p-3.5"
        >
          <div className="flex items-center justify-between gap-2">
            <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--accent-gold)]">
              也被以下影人选中 · Also Picked By ({otherListsForFilm.length})
            </h3>
            {otherListsForFilm.length > 12 ? (
              <button
                type="button"
                data-testid="also-picked-toggle-btn"
                onClick={() =>
                  setExpandedAlsoPickedKey((prev) =>
                    prev === alsoPickedKey ? null : alsoPickedKey,
                  )
                }
                className="text-[11px] font-medium text-[var(--accent-gold)] underline decoration-[var(--accent-gold)]/50 underline-offset-2 hover:text-[var(--text-primary)] cursor-pointer"
              >
                {showAllAlsoPicked
                  ? '收起'
                  : `展开全部 ${otherListsForFilm.length} 位`}
              </button>
            ) : null}
          </div>
          <div className="flex flex-wrap gap-2">
            {visibleOtherLists.map((otherList) => (
              <button
                key={otherList.id}
                type="button"
                data-testid={`also-picked-by-${otherList.id}`}
                onClick={() => onJumpToList(otherList.id, film.id)}
                className="inline-flex min-h-[36px] items-center gap-1.5 rounded-full border border-[var(--accent-gold)]/45 bg-[var(--bg-surface)] px-3 py-1.5 text-xs font-medium text-[var(--text-primary)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold)]/15 active:scale-[0.98] sm:min-h-0 cursor-pointer"
              >
                <span>{otherList.celebrityName}</span>
                {otherList.celebrityNameZh ? (
                  <span className="text-[11px] text-[var(--text-secondary)]">
                    {otherList.celebrityNameZh}
                  </span>
                ) : null}
                <span className="rounded bg-white/8 px-1.5 py-0.5 text-[9.5px] uppercase tracking-[0.06em] text-[var(--text-secondary)]">
                  {otherList.listType === 'top-10' ? 'Top 10' : 'Closet'}
                </span>
                <ArrowUpRight className="h-3.5 w-3.5 shrink-0 text-[var(--accent-gold)]" aria-hidden="true" />
              </button>
            ))}
          </div>
        </section>
      ) : null}

      {/* Official Synopsis & Credits */}
      <section className="space-y-2">
        <h3 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--text-muted)]">
          官方简介 · Synopsis
        </h3>
        <p className="text-[13px] leading-relaxed text-[var(--text-secondary)]">
          {synopsisText}
        </p>

        {film.includedFilms && film.includedFilms.length > 0 ? (
          <div
            data-testid="boxset-included-films"
            className="pt-3"
          >
            <div className="mb-2 flex items-center justify-between gap-2">
              <h4 className="text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--text-primary)]">
                套装收录电影名录 · Films In This Set
              </h4>
              <span className="cc-tabular rounded-full border border-[var(--border-subtle)] bg-[var(--bg-surface)] px-2 py-0.5 text-[10px] font-semibold text-[var(--text-secondary)]">
                共 {film.includedFilms.length} 部
              </span>
            </div>
            <ol
              className={`divide-y divide-[var(--border-hairline)] rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)]/80 ${
                film.includedFilms.length > 10
                  ? 'max-h-72 overflow-y-auto'
                  : ''
              }`}
            >
              {film.includedFilms.map((item, idx) => (
                <li
                  key={`${idx}-${item.title}-${item.year}`}
                  className="flex items-baseline justify-between gap-3 px-3 py-2 text-xs"
                >
                  <div className="flex min-w-0 items-baseline gap-2">
                    <span className="cc-tabular w-5 shrink-0 text-[10px] font-medium text-[var(--text-muted)]">
                      {String(idx + 1).padStart(2, '0')}
                    </span>
                    <div className="min-w-0">
                      <div className="flex flex-wrap items-baseline gap-x-1.5 gap-y-0.5">
                        <span className="font-medium text-[var(--text-primary)]">
                          {item.title}
                        </span>
                        {item.titleZh ? (
                          <span className="text-[11px] text-[var(--text-secondary)]">
                            {item.titleZh}
                          </span>
                        ) : null}
                        {item.note ? (
                          <span className="rounded bg-white/8 px-1.5 py-0.5 text-[9.5px] text-[var(--text-muted)]">
                            {item.note}
                          </span>
                        ) : null}
                      </div>
                      {item.director ? (
                        <div className="text-[11px] text-[var(--text-muted)]">
                          {item.director}
                        </div>
                      ) : null}
                    </div>
                  </div>
                  <span className="cc-tabular shrink-0 text-[11px] text-[var(--text-muted)]">
                    {item.year}
                  </span>
                </li>
              ))}
            </ol>
          </div>
        ) : null}

        {film.specialFeatures && film.specialFeatures.length > 0 ? (
          <div className="pt-2">
            <h4 className="mb-1.5 text-[11px] font-semibold tracking-[0.12em] uppercase text-[var(--text-muted)]">
              特别收录 · Special Edition Features
            </h4>
            <ul className="space-y-1 pl-4 text-xs leading-relaxed text-[var(--text-secondary)] list-disc">
              {film.specialFeatures.map((feature, idx) => (
                <li key={`${idx}-${feature}`}>{feature}</li>
              ))}
            </ul>
          </div>
        ) : null}

        {film.coverArtist || film.essayAuthor ? (
          <div className="flex flex-wrap gap-x-4 gap-y-1 pt-1 text-xs text-[var(--text-muted)]">
            {film.coverArtist ? (
              <span>
                Cover Artist:{' '}
                <strong className="font-medium text-[var(--text-secondary)]">
                  {film.coverArtist}
                </strong>
              </span>
            ) : null}
            {film.essayAuthor ? (
              <span>
                Essay:{' '}
                <strong className="font-medium text-[var(--text-secondary)]">
                  {film.essayAuthor}
                </strong>
              </span>
            ) : null}
          </div>
        ) : null}
      </section>

      {/* Official Criterion Link */}
      <div className="mt-auto border-t border-[var(--border-hairline)] pt-4">
        <a
          data-testid="film-official-link"
          href={film.officialUrl}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-[44px] w-full items-center justify-center gap-2 rounded-lg border border-[var(--border-strong)] bg-white/8 px-4 py-2.5 text-xs font-semibold tracking-[0.04em] text-[var(--text-primary)] transition-colors hover:border-[var(--accent-criterion)] hover:bg-[var(--accent-criterion)] hover:text-white active:scale-[0.99] sm:min-h-0"
        >
          <span>在 Criterion 官网查看 · View on Criterion.com</span>
          <ExternalLink className="h-3.5 w-3.5 shrink-0" aria-hidden="true" />
        </a>
      </div>
    </aside>
  );
}
