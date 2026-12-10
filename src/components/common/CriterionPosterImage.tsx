import { useEffect, useRef, useState } from 'react';
import type { CriterionFilm } from '../../types/criterion';
import { getReadableTextColor } from '../../utils/colorContrast';
import { CriterionLogoC } from './CriterionLogoC';

export type PosterSize = 'small' | 'medium' | 'large';
type PosterStage = 'primary' | 's3' | 'fallback';

export interface CriterionPosterImageProps {
  film: CriterionFilm;
  size?: PosterSize;
  eager?: boolean;
  className?: string;
  imgTestId?: string;
  fallbackTestId?: string;
}

function resolvePrimaryUrl(film: CriterionFilm, size: PosterSize): string {
  if (size === 'small') {
    return film.posterSmallUrl || film.posterMediumUrl || film.posterUrl || '';
  }
  if (size === 'medium') {
    return film.posterMediumUrl || film.posterUrl || film.posterSmallUrl || '';
  }
  return film.posterUrl || film.posterMediumUrl || film.posterSmallUrl || '';
}

function getInitialStage(primaryUrl: string, s3Url: string): PosterStage {
  if (primaryUrl) {
    return 'primary';
  }
  if (s3Url) {
    return 's3';
  }
  return 'fallback';
}

interface CriterionPosterImageInnerProps {
  film: CriterionFilm;
  size: PosterSize;
  eager: boolean;
  className: string;
  imgTestId?: string;
  fallbackTestId?: string;
  primaryUrl: string;
  s3Url: string;
}

function CriterionPosterImageInner({
  film,
  size,
  eager,
  className,
  imgTestId,
  fallbackTestId,
  primaryUrl,
  s3Url,
}: CriterionPosterImageInnerProps) {
  const [stage, setStage] = useState<PosterStage>(() =>
    getInitialStage(primaryUrl, s3Url),
  );
  const [loaded, setLoaded] = useState(false);

  const imgRef = useRef<HTMLImageElement | null>(null);

  useEffect(() => {
    const img = imgRef.current;
    // Only clear shimmer when an image is genuinely loaded in a real browser
    // (jsdom reports complete=true with naturalWidth=0 on freshly mounted imgs).
    if (img && img.complete && img.naturalWidth > 0 && !loaded) {
      setLoaded(true);
    }
  }, [stage, loaded]);

  const handleLoad = () => {
    setLoaded(true);
  };

  const handleError = () => {
    if (stage === 'primary' && s3Url && s3Url !== primaryUrl) {
      setStage('s3');
      setLoaded(false);
      return;
    }

    setStage('fallback');
    setLoaded(true);
  };

  if (stage === 'fallback') {
    const textColor = getReadableTextColor(film.spineColor, film.spineTextColor);
    const isSmall = size === 'small';
    const isLarge = size === 'large';
    const spineBadge =
      film.spineNumber !== null
        ? `#${film.spineNumber}`
        : film.kind === 'eclipse'
          ? 'ECLIPSE'
          : film.kind === 'boxset'
            ? 'BOX SET'
            : 'CRITERION';

    return (
      <div
        data-testid={fallbackTestId}
        role="img"
        aria-label={`${film.title} (${film.director}) — Criterion Collection cover`}
        style={{
          backgroundColor: film.spineColor,
          backgroundImage:
            'linear-gradient(180deg, rgba(255,255,255,0.08) 0%, rgba(0,0,0,0) 42%, rgba(0,0,0,0.22) 100%)',
          color: textColor,
        }}
        className={`relative flex aspect-[0.805] w-full flex-col justify-between overflow-hidden select-none ${
          isSmall ? 'p-2.5' : isLarge ? 'p-5' : 'p-3.5'
        } ${className}`.trim()}
      >
        <div className="flex items-start justify-between gap-2">
          <div className="flex items-center gap-1.5">
            <CriterionLogoC size={isSmall ? 16 : isLarge ? 26 : 20} />
            {!isSmall ? (
              <span className="text-[9px] font-semibold tracking-[0.18em] uppercase opacity-80">
                THE CRITERION COLLECTION
              </span>
            ) : null}
          </div>
          {film.year ? (
            <span className="cc-tabular text-[10px] font-medium opacity-75">
              {film.year}
            </span>
          ) : null}
        </div>

        <div className="my-auto flex flex-col gap-2 py-2">
          <div
            className={`font-bold tracking-[0.04em] uppercase leading-tight ${
              isSmall ? 'text-xs' : isLarge ? 'text-xl' : 'text-sm'
            }`}
          >
            {film.title}
          </div>
          {isLarge && film.originalTitle ? (
            <div className="font-serif text-xs italic opacity-80">
              {film.originalTitle}
            </div>
          ) : null}
          <div
            className="h-px w-10"
            style={{
              backgroundColor: film.spineAccentColor || 'currentColor',
              opacity: film.spineAccentColor ? 0.85 : 0.32,
            }}
          />
          <div
            className={`font-medium opacity-90 ${
              isSmall ? 'text-[10px]' : isLarge ? 'text-sm' : 'text-xs'
            }`}
          >
            {film.director}
          </div>
        </div>

        <div className="flex items-end justify-between gap-2 border-t border-current/20 pt-2">
          <span
            className={`cc-tabular font-semibold tracking-wider ${
              isSmall ? 'text-[10px]' : 'text-xs'
            }`}
          >
            {spineBadge}
          </span>
          {!isSmall ? (
            <span className="text-[9px] font-medium tracking-[0.12em] uppercase opacity-75">
              {film.primaryFormat}
            </span>
          ) : null}
        </div>
      </div>
    );
  }

  const activeSrc = stage === 'primary' ? primaryUrl : s3Url;

  return (
    <div
      className={`relative aspect-[0.805] w-full overflow-hidden bg-[var(--bg-surface)] ${className}`.trim()}
    >
      {!loaded ? (
        <div
          aria-hidden="true"
          data-poster-shimmer="true"
          className="cc-poster-shimmer pointer-events-none absolute inset-0"
        />
      ) : null}
      <img
        ref={imgRef}
        src={activeSrc}
        alt={`${film.title} — The Criterion Collection cover art`}
        referrerPolicy="no-referrer"
        loading={eager ? 'eager' : 'lazy'}
        fetchPriority={eager ? 'high' : 'low'}
        decoding="async"
        draggable={false}
        onLoad={handleLoad}
        onError={handleError}
        data-testid={imgTestId}
        data-poster-stage={stage}
        className={`h-full w-full object-cover transition-opacity duration-300 ${
          loaded ? 'opacity-100' : 'opacity-0'
        }`}
      />
    </div>
  );
}

export function CriterionPosterImage({
  film,
  size = 'large',
  eager = false,
  className = '',
  imgTestId,
  fallbackTestId,
}: CriterionPosterImageProps) {
  const primaryUrl = resolvePrimaryUrl(film, size);
  const s3Url = film.posterFallbackS3Url || '';
  const resetKey = `${film.id}::${size}::${primaryUrl}::${s3Url}`;

  return (
    <CriterionPosterImageInner
      key={resetKey}
      film={film}
      size={size}
      eager={eager}
      className={className}
      imgTestId={imgTestId}
      fallbackTestId={fallbackTestId}
      primaryUrl={primaryUrl}
      s3Url={s3Url}
    />
  );
}
