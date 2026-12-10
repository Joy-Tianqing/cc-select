import { ArrowUpRight } from 'lucide-react';
import type {
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionFilm,
} from '../../types/criterion';
import { CriterionPosterImage } from '../common/CriterionPosterImage';

export interface CoverRackGridProps {
  picks: Array<{ entry: CelebrityPickEntry; film: CriterionFilm }>;
  selectedFilmId?: string | null;
  getOtherLists?: (filmId: string) => CelebrityPickList[];
  onOpenFilm: (filmId: string, triggerEl?: HTMLElement | null) => void;
  onPeekFilm?: (filmId: string) => void;
  onSelectList?: (listId: string) => void;
}

function getFormatBadgeLabel(film: CriterionFilm): string {
  if (film.primaryFormat === '4K UHD + Blu-ray') return '4K UHD';
  return film.primaryFormat;
}

export function CoverRackGrid({
  picks,
  selectedFilmId = null,
  getOtherLists,
  onOpenFilm,
  onPeekFilm,
  onSelectList,
}: CoverRackGridProps) {
  return (
    <div className="cover-rack-bay">
      <div
        data-testid="cover-rack-grid"
        className="cover-rack-grid"
        role="region"
        aria-label="封面陈列视图"
      >
        {picks.map(({ entry, film }) => {
          const isSelected = selectedFilmId === film.id;
          const otherLists = getOtherLists ? getOtherLists(film.id) : [];
          const spineLabel =
            film.spineNumber !== null
              ? `#${film.spineNumber}`
              : film.kind === 'eclipse'
                ? 'ECLIPSE'
                : film.kind === 'boxset'
                  ? 'BOX SET'
                  : 'CC';

          return (
            <div key={film.id} className="flex flex-col">
              <button
                type="button"
                data-testid={`cover-rack-card-${film.id}`}
                data-film-id={film.id}
                data-selected={isSelected ? 'true' : 'false'}
                aria-haspopup="dialog"
                aria-label={`查看 ${film.title} (${film.director}) 实体碟盒`}
                onClick={(event) => onOpenFilm(film.id, event.currentTarget)}
                onMouseEnter={() => onPeekFilm?.(film.id)}
                onFocus={() => onPeekFilm?.(film.id)}
                className="cover-rack-card flex-1"
              >
                {/* Translucent Scanavo Case Shell framing official 0.805 Criterion cover art */}
                <div className="scanavo-rack-shell">
                  <CriterionPosterImage film={film} size="medium" eager />
                </div>

                {/* Metadata Footer (NEVER renders EditionSticker so case-edition-sticker stays unique to M3) */}
                <div className="mt-2 flex flex-1 flex-col gap-1 sm:mt-2.5">
                  <div className="flex flex-wrap items-center gap-1 sm:gap-1.5">
                    {entry.rankLabel ? (
                      <span className="cc-tabular rounded bg-[var(--accent-gold)]/18 px-1 py-0.5 text-[9.5px] font-semibold text-[var(--accent-gold)] sm:px-1.5 sm:text-[10px]">
                        #{entry.rankLabel}
                      </span>
                    ) : null}
                    <span className="cc-tabular text-[10px] font-semibold text-[var(--text-secondary)]">
                      {spineLabel}
                    </span>
                    <span className="ml-auto rounded border border-[var(--border-hairline)] bg-[var(--bg-canvas)]/70 px-1 py-0.5 text-[9px] font-medium tracking-wider uppercase text-[var(--text-muted)] sm:px-1.5 sm:text-[9.5px]">
                      {getFormatBadgeLabel(film)}
                    </span>
                  </div>

                  <h3 className="line-clamp-2 text-xs font-bold leading-snug text-[var(--text-primary)] sm:text-[13px]">
                    {film.title}
                  </h3>

                  <p className="mt-auto truncate text-[11px] text-[var(--text-muted)]">
                    {film.director}
                    {film.year != null ? ` · ${film.year}` : ''}
                  </p>
                </div>
              </button>

              {otherLists.length > 0 && onSelectList ? (
                <div
                  data-testid={`cover-also-picked-${film.id}`}
                  className="mt-1.5 flex flex-wrap items-center gap-1 px-0.5"
                >
                  <span className="text-[10px] text-[var(--text-muted)]">
                    也被选中:
                  </span>
                  {otherLists.slice(0, 3).map((otherList) => (
                    <button
                      key={otherList.id}
                      type="button"
                      data-testid={`cover-also-picked-${film.id}-${otherList.id}`}
                      onClick={() => onSelectList(otherList.id)}
                      className="inline-flex min-h-[26px] items-center gap-0.5 rounded-full border border-[var(--accent-gold)]/35 bg-[var(--accent-gold)]/10 px-2 py-0.5 text-[10px] font-medium text-[var(--accent-gold)] transition-colors hover:border-[var(--accent-gold)] hover:bg-[var(--accent-gold)]/20 active:scale-[0.98] sm:min-h-0 cursor-pointer"
                    >
                      <span className="max-w-[92px] truncate">
                        {otherList.celebrityNameZh || otherList.celebrityName}
                      </span>
                      <ArrowUpRight size={10} aria-hidden="true" />
                    </button>
                  ))}
                  {otherLists.length > 3 ? (
                    <span className="cc-tabular text-[10px] text-[var(--text-muted)]">
                      +{otherLists.length - 3}
                    </span>
                  ) : null}
                </div>
              ) : null}
            </div>
          );
        })}
      </div>
    </div>
  );
}
