import { memo, useEffect, useMemo, useRef, useState } from 'react';
import type { MouseEvent } from 'react';
import type { CelebrityPickList, CriterionFilm } from '../../types/criterion';
import { CATALOG_LAST_SYNCED_AT } from '../../data/meta';
import { getReadableTextColor } from '../../utils/colorContrast';
import { isRecentList } from '../../utils/searchFilter';
import { CriterionLogoC } from '../common/CriterionLogoC';

export interface CelebrityPortraitProps {
  list: CelebrityPickList;
  size?: 'sm' | 'md' | 'lg';
  className?: string;
}

type PortraitStage = 'primary' | 's3' | 'monogram';

function getCelebrityMonogram(list: CelebrityPickList): string {
  if (list.celebrityNames.length >= 2) {
    const first = list.celebrityNames[0]?.trim().charAt(0) ?? '';
    const second = list.celebrityNames[1]?.trim().charAt(0) ?? '';
    const pair = `${first}${second}`.toUpperCase();
    if (pair.length > 0) return pair;
  }

  const parts = list.celebrityName
    .trim()
    .split(/\s+/)
    .filter((token) => token.length > 0 && token !== '&' && token.toLowerCase() !== 'and');

  if (parts.length >= 2) {
    return `${parts[0].charAt(0)}${parts[parts.length - 1].charAt(0)}`.toUpperCase();
  }
  return list.celebrityName.slice(0, 2).toUpperCase() || 'CC';
}

function getInitialPortraitStage(
  primaryUrl: string,
  s3Url: string,
): PortraitStage {
  if (primaryUrl) return 'primary';
  if (s3Url) return 's3';
  return 'monogram';
}

interface CelebrityPortraitInnerProps {
  list: CelebrityPickList;
  size: 'sm' | 'md' | 'lg';
  className: string;
}

function CelebrityPortraitInner({
  list,
  size,
  className,
}: CelebrityPortraitInnerProps) {
  const [stage, setStage] = useState<PortraitStage>(() =>
    getInitialPortraitStage(list.portraitUrl, list.portraitFallbackS3Url),
  );
  const [loaded, setLoaded] = useState(false);
  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    if (img && img.complete && img.naturalWidth > 0 && !loaded) {
      setLoaded(true);
    }
  }, [stage, loaded]);

  const sizeClass =
    size === 'sm'
      ? 'h-7 w-7 rounded-full text-[10px]'
      : size === 'lg'
        ? 'h-12 w-12 rounded-lg text-sm sm:h-[72px] sm:w-[72px] sm:rounded-xl sm:text-base'
        : 'h-12 w-12 rounded-lg text-xs sm:h-13 sm:w-13';

  const handleError = () => {
    if (
      stage === 'primary' &&
      list.portraitFallbackS3Url &&
      list.portraitFallbackS3Url !== list.portraitUrl
    ) {
      setStage('s3');
      setLoaded(false);
      return;
    }
    setStage('monogram');
    setLoaded(true);
  };

  if (stage === 'monogram') {
    return (
      <div
        role="img"
        aria-label={list.celebrityName}
        data-portrait-fallback="true"
        className={`flex shrink-0 items-center justify-center border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] font-semibold tracking-wider text-[var(--text-primary)] select-none ${sizeClass} ${className}`.trim()}
      >
        {getCelebrityMonogram(list)}
      </div>
    );
  }

  const activeSrc =
    stage === 'primary' ? list.portraitUrl : list.portraitFallbackS3Url;

  return (
    <div
      className={`relative shrink-0 overflow-hidden border border-[var(--border-subtle)] bg-[var(--bg-surface-elevated)] ${sizeClass} ${className}`.trim()}
    >
      <img
        ref={imgRef}
        src={activeSrc}
        alt={list.celebrityName}
        referrerPolicy="no-referrer"
        loading={size === 'lg' ? 'eager' : 'lazy'}
        fetchPriority={size === 'lg' ? 'high' : 'low'}
        decoding="async"
        draggable={false}
        onLoad={() => setLoaded(true)}
        onError={handleError}
        data-portrait-stage={stage}
        className={`h-full w-full object-cover transition-opacity duration-200 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export function CelebrityPortrait({
  list,
  size = 'md',
  className = '',
}: CelebrityPortraitProps) {
  const resetKey = `${list.id}::${list.portraitUrl}::${list.portraitFallbackS3Url}`;
  return (
    <CelebrityPortraitInner
      key={resetKey}
      list={list}
      size={size}
      className={className}
    />
  );
}

export interface CelebrityCardProps {
  list: CelebrityPickList;
  filmsById: Record<string, CriterionFilm>;
  isActive: boolean;
  onSelectList: (listId: string) => void;
  onSelectMiniSpine: (
    listId: string,
    filmId: string,
    triggerEl?: HTMLElement | null,
  ) => void;
}

function getMiniSpineWidthClass(thickness: CriterionFilm['caseThickness']): string {
  switch (thickness) {
    case 'box-22mm':
      return 'w-[26px] sm:w-[22px]';
    case 'triple-17mm':
      return 'w-[22px] sm:w-[18px]';
    default:
      return 'w-[19px] sm:w-[15px]';
  }
}

export const CelebrityCard = memo(function CelebrityCard({
  list,
  filmsById,
  isActive,
  onSelectList,
  onSelectMiniSpine,
}: CelebrityCardProps) {
  const [hoveredFilm, setHoveredFilm] = useState<CriterionFilm | null>(null);

  const resolvedFilms = useMemo(() => {
    const sorted = [...list.picks].sort((a, b) => a.order - b.order);
    const items: CriterionFilm[] = [];
    for (const pick of sorted) {
      if (Object.prototype.hasOwnProperty.call(filmsById, pick.filmId)) {
        const film = filmsById[pick.filmId];
        if (film) items.push(film);
      }
    }
    return items;
  }, [list.picks, filmsById]);

  const handleArticleClick = (event: MouseEvent<HTMLElement>) => {
    const target = event.target as HTMLElement | null;
    if (target?.closest('[data-card-interactive="true"]')) {
      return;
    }
    onSelectList(list.id);
  };

  const isTop10 = list.listType === 'top-10';
  const isNew = isRecentList(list, CATALOG_LAST_SYNCED_AT);

  return (
    <article
      data-testid={`celebrity-card-${list.id}`}
      data-active={isActive ? 'true' : 'false'}
      data-list-type={list.listType}
      onClick={handleArticleClick}
      className={`cc-card-lazy group flex cursor-pointer flex-col justify-between rounded-xl border transition-all duration-[var(--duration-spine)] ease-[var(--ease-tactile)] ${
        isActive
          ? 'border-[var(--accent-criterion)]/85 bg-[var(--bg-surface-elevated)] shadow-[0_0_0_1px_rgba(224,60,49,0.45),var(--shadow-card-hover)]'
          : 'border-[var(--border-hairline)] bg-[var(--bg-surface)] shadow-[var(--shadow-card)] hover:border-[var(--border-strong)] hover:bg-[var(--bg-surface-elevated)]/80 hover:shadow-[var(--shadow-card-hover)]'
      }`}
    >
      {/* Top Interactive Region — Primary Card Activation Button (No nested buttons) */}
      <button
        type="button"
        data-card-interactive="true"
        aria-pressed={isActive}
        onClick={() => onSelectList(list.id)}
        className="flex flex-1 flex-col gap-2.5 rounded-t-xl p-3.5 pb-3 text-left sm:gap-3 sm:p-4 sm:pb-3.5"
      >
        <div className="flex items-start gap-3 sm:gap-3.5">
          <CelebrityPortrait list={list} size="md" />

          <div className="min-w-0 flex-1">
            {/* Badges & Meta Row */}
            <div className="flex flex-wrap items-center gap-1.5">
              <span
                className={`inline-flex items-center rounded px-1.5 py-0.5 text-[10px] font-semibold tracking-[0.12em] uppercase ${
                  isTop10
                    ? 'border border-[var(--accent-gold)]/45 bg-[var(--accent-gold)]/12 text-[var(--accent-gold)]'
                    : 'border border-[var(--accent-criterion)]/45 bg-[var(--accent-criterion)]/14 text-[#ff8e86]'
                }`}
              >
                {isTop10
                  ? 'TOP 10'
                  : list.isMobileCloset
                    ? 'MOBILE CLOSET'
                    : 'CLOSET PICKS'}
              </span>

              {isNew ? (
                <span
                  data-testid={`new-list-badge-${list.id}`}
                  className="inline-flex items-center rounded border border-emerald-400/45 bg-emerald-500/15 px-1.5 py-0.5 text-[9px] font-semibold tracking-[0.1em] uppercase text-emerald-300"
                >
                  NEW
                </span>
              ) : null}

              <span className="cc-tabular text-[11px] text-[var(--text-muted)]">
                {list.dateLabel}
              </span>

              <span className="cc-tabular ml-auto rounded bg-[var(--bg-canvas)]/80 px-1.5 py-0.5 text-[10px] font-medium text-[var(--text-secondary)]">
                {resolvedFilms.length} 张碟片
              </span>
            </div>

            {/* Celebrity Name & Role */}
            <h3 className="mt-1.5 line-clamp-2 text-[15px] font-bold leading-snug text-[var(--text-primary)] sm:text-base">
              {list.celebrityName}
            </h3>

            <div className="mt-0.5 flex flex-wrap items-center gap-x-2 gap-y-0.5 text-xs text-[var(--text-secondary)]">
              {list.celebrityNameZh ? (
                <>
                  <span>{list.celebrityNameZh}</span>
                  <span aria-hidden="true" className="text-[var(--text-muted)]">
                    ·
                  </span>
                </>
              ) : null}
              <span className="text-[var(--text-muted)]">{list.roleZh}</span>
              {isActive ? (
                <span className="ml-auto inline-flex items-center gap-1 text-[10px] font-semibold text-[#ff8e86]">
                  <span
                    aria-hidden="true"
                    className="h-1.5 w-1.5 rounded-full bg-[var(--accent-criterion)]"
                  />
                  当前书架
                </span>
              ) : null}
            </div>
          </div>
        </div>

        <p className="line-clamp-2 font-serif text-[13px] leading-relaxed text-[var(--text-secondary)]">
          {list.introNote}
        </p>
      </button>

      {/* Bottom Sibling Region — Miniature Recessed Physical Criterion Spine Strip */}
      <div className="rounded-b-xl border-t border-[var(--border-hairline)] bg-[var(--bg-closet-bay)]/95 px-3 pt-1.5 pb-2.5 sm:px-3.5 sm:pt-2 sm:pb-3">
        {/* Non-clipped hover/focus readout above mini spines (collapsed when idle on mobile) */}
        <div
          className={`flex items-center justify-between gap-2 overflow-hidden ${
            hoveredFilm ? 'h-5' : 'h-0 sm:h-5'
          }`}
        >
          {hoveredFilm ? (
            <>
              <span className="truncate text-[11px] font-medium text-[var(--text-primary)]">
                {hoveredFilm.title}
              </span>
              <span className="cc-tabular shrink-0 text-[10px] text-[var(--accent-gold)]">
                {hoveredFilm.spineNumber !== null
                  ? `#${hoveredFilm.spineNumber}`
                  : hoveredFilm.kind === 'eclipse'
                    ? 'ECLIPSE'
                    : hoveredFilm.kind === 'boxset'
                      ? 'BOX SET'
                      : 'CC'}
              </span>
            </>
          ) : null}
        </div>

        {/* Miniature Upright Spines Row */}
        <div
          role="group"
          aria-label={`${list.celebrityName} 选片迷你书脊`}
          className="cc-no-scrollbar flex items-end gap-[4px] overflow-x-auto overscroll-x-contain pt-1.5 pb-1 sm:gap-[3px] sm:pt-2"
        >
          {resolvedFilms.map((film) => {
            const textColor = getReadableTextColor(
              film.spineColor,
              film.spineTextColor,
            );
            const spineHint =
              film.spineNumber !== null
                ? `#${film.spineNumber}`
                : film.kind === 'eclipse'
                  ? 'ECLIPSE'
                  : film.kind === 'boxset'
                    ? 'SET'
                    : 'CC';

            return (
              <button
                key={film.id}
                type="button"
                data-card-interactive="true"
                data-testid={`celebrity-card-mini-spine-${list.id}-${film.id}`}
                data-film-id={film.id}
                data-spine-number={
                  film.spineNumber !== null ? String(film.spineNumber) : ''
                }
                title={`${film.title} (${spineHint})`}
                aria-label={`打开 ${film.title}${
                  film.spineNumber !== null
                    ? ` (Spine #${film.spineNumber})`
                    : ''
                } 实体碟盒`}
                onMouseEnter={() => setHoveredFilm(film)}
                onMouseLeave={() =>
                  setHoveredFilm((prev) => (prev?.id === film.id ? null : prev))
                }
                onFocus={() => setHoveredFilm(film)}
                onBlur={() =>
                  setHoveredFilm((prev) => (prev?.id === film.id ? null : prev))
                }
                onClick={(event) => {
                  event.stopPropagation();
                  onSelectMiniSpine(list.id, film.id, event.currentTarget);
                }}
                style={{
                  backgroundColor: film.spineColor,
                  backgroundImage: 'var(--scanavo-sheen)',
                  color: textColor,
                  boxShadow: '1px 2px 5px rgba(0, 0, 0, 0.5)',
                }}
                className={`flex h-[60px] shrink-0 flex-col items-center justify-between overflow-hidden rounded-[2px] border border-white/15 px-[1px] py-[3px] transition-transform duration-[var(--duration-fast)] ease-[var(--ease-tactile)] hover:-translate-y-1.5 focus-visible:-translate-y-1.5 active:-translate-y-1 sm:h-[56px] ${getMiniSpineWidthClass(film.caseThickness)}`}
              >
                <CriterionLogoC size={8} className="shrink-0 opacity-85" />
                <span
                  aria-hidden="true"
                  style={{ writingMode: 'vertical-rl' }}
                  className="max-h-[28px] overflow-hidden text-ellipsis whitespace-nowrap text-[6.5px] font-semibold tracking-wider uppercase"
                >
                  {film.title}
                </span>
                {film.spineNumber !== null ? (
                  <span
                    aria-hidden="true"
                    className="cc-tabular shrink-0 text-[6px] leading-none"
                  >
                    {film.spineNumber}
                  </span>
                ) : (
                  <span
                    aria-hidden="true"
                    style={{
                      backgroundColor: film.spineAccentColor || textColor,
                    }}
                    className="h-[3px] w-[3px] shrink-0 rounded-full opacity-75"
                  />
                )}
              </button>
            );
          })}
        </div>

        {/* Mini Walnut Shelf Plank Echo */}
        <div
          aria-hidden="true"
          style={{
            background: 'var(--shelf-wood-gradient)',
            boxShadow: '0 3px 8px var(--shelf-wood-shadow)',
          }}
          className="h-[5px] w-full rounded-[2px] border-t border-white/15"
        />
      </div>
    </article>
  );
});
