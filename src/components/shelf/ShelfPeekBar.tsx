import { useState } from 'react';
import { ArrowUpRight, Disc3 } from 'lucide-react';
import type {
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionFilm,
  PickListType,
} from '../../types/criterion';
import { CriterionPosterImage } from '../common/CriterionPosterImage';

export interface ShelfPeekBarProps {
  film: CriterionFilm;
  entry: CelebrityPickEntry;
  listType: PickListType;
  celebrityName: string;
  otherListsForFilm?: CelebrityPickList[];
  onOpenFilm: (filmId: string, triggerEl?: HTMLElement | null) => void;
  onSelectList?: (listId: string) => void;
}

export function ShelfPeekBar({
  film,
  entry,
  listType,
  celebrityName,
  otherListsForFilm = [],
  onOpenFilm,
  onSelectList,
}: ShelfPeekBarProps) {
  const [expandedKey, setExpandedKey] = useState<string | null>(null);
  const peekKey = `${celebrityName}::${film.id}`;
  const isExpanded = expandedKey === peekKey;
  const visibleOtherLists = isExpanded
    ? otherListsForFilm
    : otherListsForFilm.slice(0, 6);

  const spineTag =
    film.spineNumber !== null
      ? `Spine #${film.spineNumber}`
      : film.kind === 'eclipse'
        ? 'Eclipse Series'
        : film.kind === 'boxset'
          ? 'Box Set'
          : 'Criterion Edition';

  const metaLine = [
    film.director,
    film.year != null ? String(film.year) : null,
    film.country ?? null,
    film.runtimeMinutes != null ? `${film.runtimeMinutes} min` : null,
  ]
    .filter(Boolean)
    .join(' · ');

  const formatFallback = film.formats
    .map((f) => `${f.format} · ${f.discs}D${f.srp ? ` (${f.srp})` : ''}`)
    .join(' / ');

  return (
    <div
      data-testid="shelf-peek-bar"
      aria-live="polite"
      className="flex flex-col gap-3 rounded-xl border border-[var(--border-hairline)] bg-[var(--bg-surface)] p-3 shadow-[var(--shadow-card)] sm:flex-row sm:items-center sm:justify-between sm:gap-3.5 sm:p-4"
    >
      <div className="flex min-w-0 items-start gap-3 sm:gap-3.5">
        {/* Mini Scanavo Cover Preview */}
        <div className="w-13 shrink-0 overflow-hidden rounded-[4px] border border-[var(--scanavo-rim)] bg-[var(--bg-surface-elevated)] p-[2px] shadow-[var(--shadow-card)] sm:w-16">
          <CriterionPosterImage film={film} size="small" eager />
        </div>

        {/* Film Metadata & Quote / Synopsis Teaser */}
        <div className="min-w-0 flex-1 space-y-1">
          <div className="flex flex-wrap items-center gap-1.5">
            {listType === 'top-10' && entry.rankLabel ? (
              <span className="cc-tabular rounded border border-[var(--accent-gold)]/45 bg-[var(--accent-gold)]/12 px-1.5 py-0.5 text-[10px] font-semibold text-[var(--accent-gold)]">
                Top 10 · #{entry.rankLabel}
              </span>
            ) : null}

            <span className="cc-tabular rounded border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-1.5 py-0.5 text-[10px] font-semibold text-[var(--text-primary)]">
              {spineTag}
            </span>

            {film.primaryFormat !== spineTag ? (
              <span className="rounded bg-[var(--bg-surface-elevated)] px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                {film.primaryFormat}
              </span>
            ) : null}

            {film.directorApproved ? (
              <span className="rounded border border-[#1f5ea8]/60 bg-[#1f5ea8]/20 px-1.5 py-0.5 text-[10px] font-medium text-[#9cc6f8]">
                Director-Approved
              </span>
            ) : null}
          </div>

          <div className="flex flex-wrap items-baseline gap-x-2 gap-y-0.5">
            <h3
              data-testid="shelf-peek-title"
              className="truncate text-sm font-bold text-[var(--text-primary)] sm:text-base"
            >
              {film.title}
            </h3>
            {film.titleZh ? (
              <span className="truncate text-xs text-[var(--text-secondary)]">
                {film.titleZh}
              </span>
            ) : null}
          </div>

          {metaLine ? (
            <p className="truncate text-xs text-[var(--text-muted)]">
              {metaLine}
            </p>
          ) : null}

          {entry.quote ? (
            <p className="line-clamp-2 font-serif text-xs italic leading-relaxed text-[var(--text-secondary)]">
              “{entry.quote}”{' '}
              <span className="not-italic text-[var(--text-muted)]">
                — {celebrityName}
              </span>
            </p>
          ) : film.synopsis ? (
            <p className="line-clamp-1 text-xs text-[var(--text-secondary)]">
              {film.synopsis}
            </p>
          ) : formatFallback ? (
            <p className="cc-tabular truncate text-[11px] text-[var(--text-muted)]">
              {formatFallback}
            </p>
          ) : null}

          {film.includedFilms && film.includedFilms.length > 0 ? (
            <p
              data-testid="shelf-peek-included-films"
              className="line-clamp-1 text-[11px] text-[var(--text-secondary)]"
            >
              <span className="font-medium text-[var(--text-primary)]">
                收录 {film.includedFilms.length} 部：
              </span>
              {film.includedFilms
                .slice(0, 5)
                .map((item) =>
                  item.titleZh ? `${item.title}（${item.titleZh}）` : item.title,
                )
                .join(' · ')}
              {film.includedFilms.length > 5
                ? ` 等 ${film.includedFilms.length} 部`
                : ''}
            </p>
          ) : null}

          {otherListsForFilm.length > 0 && onSelectList ? (
            <div
              data-testid="shelf-peek-also-picked"
              className="flex flex-wrap items-center gap-1.5 pt-1"
            >
              <span className="text-[11px] text-[var(--text-muted)]">
                也被选中：
              </span>
              {visibleOtherLists.map((otherList) => (
                <button
                  key={otherList.id}
                  type="button"
                  data-testid={`peek-also-picked-${otherList.id}`}
                  onClick={() => onSelectList(otherList.id)}
                  className="inline-flex min-h-[28px] items-center gap-1 rounded-full border border-[var(--accent-gold)]/40 bg-[var(--accent-gold)]/10 px-2.5 py-1 text-[11px] font-medium text-[var(--accent-gold)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold)]/20 active:scale-[0.98] sm:min-h-0 sm:py-0.5 cursor-pointer"
                >
                  <span>
                    {otherList.celebrityNameZh || otherList.celebrityName}
                  </span>
                  <span className="text-[9.5px] uppercase opacity-80">
                    {otherList.listType === 'top-10' ? 'Top 10' : 'Closet'}
                  </span>
                  <ArrowUpRight size={11} aria-hidden="true" />
                </button>
              ))}
              {otherListsForFilm.length > 6 ? (
                <button
                  type="button"
                  data-testid="peek-also-picked-toggle"
                  onClick={() =>
                    setExpandedKey((prev) =>
                      prev === peekKey ? null : peekKey,
                    )
                  }
                  className="rounded-full border border-[var(--border-subtle)] bg-[var(--bg-canvas)] px-2 py-0.5 text-[10.5px] font-medium text-[var(--text-secondary)] hover:border-[var(--accent-gold)]/50 hover:text-[var(--text-primary)] cursor-pointer"
                >
                  {isExpanded
                    ? '收起'
                    : `+${otherListsForFilm.length - 6} 位`}
                </button>
              ) : null}
            </div>
          ) : null}
        </div>
      </div>

      {/* Inspect Physical Case CTA */}
      <button
        type="button"
        data-testid="shelf-peek-open-btn"
        aria-haspopup="dialog"
        onClick={(event) => onOpenFilm(film.id, event.currentTarget)}
        className="inline-flex min-h-[42px] w-full shrink-0 items-center justify-center gap-2 rounded-lg border border-[var(--accent-criterion)]/75 bg-[#c42f25] px-4 py-2.5 text-xs font-semibold tracking-wide text-white shadow-sm transition-all duration-[var(--duration-fast)] hover:bg-[#b0261d] active:scale-[0.99] sm:min-h-0 sm:w-auto"
      >
        <Disc3 size={15} aria-hidden="true" />
        <span>查看实体碟盒</span>
      </button>
    </div>
  );
}
