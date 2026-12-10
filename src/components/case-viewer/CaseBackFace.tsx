import { useEffect, useMemo, useRef, useState } from 'react';
import type { CriterionFilm } from '../../types/criterion';
import {
  BARCODE_VIEWBOX_WIDTH,
  generateBarcodeBars,
} from '../../utils/barcode';
import { CriterionLogoC } from '../common/CriterionLogoC';

export interface CaseBackFaceProps {
  film: CriterionFilm;
  isActive: boolean;
}

function getBackSpineBadge(film: CriterionFilm): string {
  if (film.spineNumber !== null) {
    return `#${film.spineNumber}`;
  }
  if (film.kind === 'eclipse') {
    return 'ECLIPSE';
  }
  if (film.kind === 'boxset') {
    return 'BOX SET';
  }
  return 'CRITERION';
}

function buildSynopsisFallback(film: CriterionFilm): string {
  const yearSegment = film.year ? ` (${film.year})` : '';
  return `${film.title}${yearSegment}, directed by ${film.director}. Official Criterion Collection ${film.primaryFormat} edition.`;
}

function buildVerifiedFeatureHighlights(film: CriterionFilm): string[] {
  if (film.specialFeatures && film.specialFeatures.length > 0) {
    return film.specialFeatures;
  }

  const bullets: string[] = [];
  const primaryEntry =
    film.formats.find((f) => f.format === film.primaryFormat) ?? film.formats[0];

  if (primaryEntry) {
    const discWord = primaryEntry.discs === 1 ? 'Disc' : 'Discs';
    bullets.push(
      `${primaryEntry.format} · ${primaryEntry.discs} ${discWord} Scanavo Edition`,
    );
  }

  const otherFormats = film.formats
    .filter((f) => f.format !== primaryEntry?.format)
    .map((f) => `${f.format} (${f.discs}d)`);
  if (otherFormats.length > 0) {
    bullets.push(`Also issued in ${otherFormats.join(', ')}`);
  }

  if (film.directorApproved) {
    bullets.push('Director-approved special edition presentation');
  }

  const techBits = [
    film.colorMode,
    film.aspectRatio,
    film.languages && film.languages.length > 0
      ? `${film.languages.join(' / ')} soundtrack`
      : null,
  ].filter(Boolean);
  if (techBits.length > 0) {
    bullets.push(techBits.join(' · '));
  }

  if (film.spineNumber !== null) {
    bullets.push(`The Criterion Collection Spine #${film.spineNumber}`);
  } else if (film.kind === 'eclipse') {
    bullets.push('The Criterion Collection — Eclipse Series archival set');
  } else if (film.kind === 'boxset') {
    bullets.push('The Criterion Collection — Collector’s Box Set');
  } else {
    bullets.push('Official Criterion Collection archival release');
  }

  return bullets;
}

function buildSpecsList(film: CriterionFilm): string[] {
  const specs: string[] = [];
  if (film.year !== undefined && String(film.year).trim() !== '') {
    specs.push(String(film.year));
  }
  if (film.country) {
    specs.push(film.country);
  }
  if (typeof film.runtimeMinutes === 'number' && film.runtimeMinutes > 0) {
    specs.push(`${film.runtimeMinutes} MIN`);
  }
  if (film.colorMode) {
    specs.push(film.colorMode);
  }
  if (film.aspectRatio) {
    specs.push(film.aspectRatio);
  }
  if (film.languages && film.languages.length > 0) {
    specs.push(film.languages.join(' / '));
  }

  if (specs.length === 0) {
    specs.push(film.director, film.primaryFormat);
  }

  return specs;
}

export function CaseBackFace({ film, isActive }: CaseBackFaceProps) {
  const [prevFilmId, setPrevFilmId] = useState<string>(film.id);
  const [failedStillUrl, setFailedStillUrl] = useState<string | null>(null);
  const [loadedStillUrl, setLoadedStillUrl] = useState<string | null>(null);
  const stillImgRef = useRef<HTMLImageElement | null>(null);

  if (prevFilmId !== film.id) {
    setPrevFilmId(film.id);
    setFailedStillUrl(null);
    setLoadedStillUrl(null);
  }

  useEffect(() => {
    const img = stillImgRef.current;
    if (
      film.supportStillUrl &&
      img &&
      img.complete &&
      img.naturalWidth > 0 &&
      loadedStillUrl !== film.supportStillUrl
    ) {
      setLoadedStillUrl(film.supportStillUrl);
    }
  }, [film.id, film.supportStillUrl, loadedStillUrl]);

  const spineBadge = getBackSpineBadge(film);
  const synopsisText = film.synopsis?.trim() || buildSynopsisFallback(film);
  const featureBullets = useMemo(
    () => buildVerifiedFeatureHighlights(film),
    [film],
  );
  const specs = useMemo(() => buildSpecsList(film), [film]);

  const barcodeSeed = film.spineNumber ?? film.criterionId ?? film.id;
  const barcodeBars = useMemo(
    () => generateBarcodeBars(barcodeSeed),
    [barcodeSeed],
  );
  const catalogCode = `CC-${film.spineNumber ?? film.criterionId}`;
  const showStill = Boolean(
    film.supportStillUrl && failedStillUrl !== film.supportStillUrl,
  );
  const accentRuleColor = film.spineAccentColor || 'var(--accent-criterion)';

  return (
    <div
      data-testid="case-back-face"
      aria-hidden={!isActive}
      style={{ pointerEvents: isActive ? 'auto' : 'none' }}
      className="case-face case-face--back"
    >
      <div className="case-face-shell case-face-shell--back">
        <div
          className="case-hinge-crease case-hinge-crease--right"
          aria-hidden="true"
        />
        <div
          className="case-thumb-notch case-thumb-notch--left"
          aria-hidden="true"
        />

        <div className="case-back-artwork">
          <div className="case-back-sleeve">
            {/* Criterion Brand Header */}
            <div
              className="flex items-center justify-between gap-2 border-b pb-1.5"
              style={{ borderColor: accentRuleColor }}
            >
              <div className="flex min-w-0 items-center gap-1.5 text-[#f5f3ee]">
                <CriterionLogoC size={13} className="shrink-0" />
                <span className="truncate text-[7px] font-bold tracking-[0.08em] uppercase">
                  THE CRITERION COLLECTION
                </span>
              </div>
              <div className="flex shrink-0 items-center gap-1.5">
                <span className="cc-tabular text-[8.5px] font-bold tracking-[0.06em] text-[#f5f3ee]">
                  {spineBadge}
                </span>
                <span className="rounded-[2px] border border-white/20 bg-white/8 px-1 py-0.5 text-[6.5px] font-semibold tracking-[0.08em] uppercase text-[#d8d3ca]">
                  {film.primaryFormat}
                </span>
              </div>
            </div>

            {/* Scrollable Editorial Body */}
            <div className="case-back-scroll my-1.5 flex-1 min-h-0 space-y-2 overflow-y-auto pr-1">
              <div>
                <div className="text-[10.5px] font-bold tracking-[0.04em] uppercase leading-snug text-[#f5f3ee]">
                  {film.title}
                </div>
                <div className="text-[8.5px] text-[#b0aba2]">
                  {film.director}
                  {film.year ? ` · ${film.year}` : ''}
                </div>
              </div>

              {showStill && film.supportStillUrl ? (
                <div className="aspect-video w-full overflow-hidden rounded-[2px] border border-white/12 bg-black/40">
                  <img
                    ref={stillImgRef}
                    src={film.supportStillUrl}
                    alt={`${film.title} official film still`}
                    referrerPolicy="no-referrer"
                    loading="lazy"
                    draggable={false}
                    onLoad={() =>
                      setLoadedStillUrl(film.supportStillUrl ?? null)
                    }
                    onError={() =>
                      setFailedStillUrl(film.supportStillUrl ?? null)
                    }
                    className={`h-full w-full object-cover transition-opacity duration-200 ${
                      loadedStillUrl === film.supportStillUrl
                        ? 'opacity-100'
                        : 'opacity-0'
                    }`}
                  />
                </div>
              ) : null}

              <p
                data-testid="case-back-synopsis"
                className="text-[9px] leading-[1.46] text-[#dbd6cd]"
              >
                {synopsisText}
              </p>

              {film.includedFilms && film.includedFilms.length > 0 ? (
                <div
                  data-testid="case-back-included-films"
                  className="space-y-1 border-t border-white/10 pt-1.5"
                >
                  <div className="text-[7px] font-bold tracking-[0.14em] uppercase text-[#f5f3ee]">
                    FILMS IN THIS SET ({film.includedFilms.length})
                  </div>
                  <ol className="space-y-0.5 text-[8px] leading-[1.35] text-[#c8c3ba]">
                    {film.includedFilms.map((item, idx) => (
                      <li
                        key={`${idx}-${item.title}-${item.year}`}
                        className="flex items-baseline justify-between gap-2"
                      >
                        <span className="truncate">
                          <span className="cc-tabular mr-1 text-[#908b82]">
                            {String(idx + 1).padStart(2, '0')}.
                          </span>
                          <span className="text-[#ebe6dc]">{item.title}</span>
                          {item.titleZh ? (
                            <span className="ml-1 text-[#a8a298]">
                              {item.titleZh}
                            </span>
                          ) : null}
                        </span>
                        <span className="cc-tabular shrink-0 text-[#9a948b]">
                          {item.year}
                        </span>
                      </li>
                    ))}
                  </ol>
                </div>
              ) : null}

              <div
                data-testid="case-back-features"
                className="space-y-1 border-t border-white/10 pt-1.5"
              >
                <div className="text-[7px] font-bold tracking-[0.14em] uppercase text-[#f5f3ee]">
                  {film.directorApproved
                    ? 'DIRECTOR-APPROVED SPECIAL EDITION FEATURES'
                    : 'EDITION FEATURES'}
                </div>
                <ul className="space-y-0.5 pl-3 text-[8.5px] leading-[1.35] text-[#c8c3ba] list-disc">
                  {featureBullets.map((item, idx) => (
                    <li key={`${idx}-${item}`}>{item}</li>
                  ))}
                </ul>
                {film.coverArtist ? (
                  <div className="pt-0.5 text-[7.5px] italic text-[#a8a298]">
                    Cover by {film.coverArtist}
                  </div>
                ) : null}
              </div>
            </div>

            {/* Technical Specs Strip */}
            <div
              data-testid="case-back-specs"
              className="cc-tabular border-y border-white/12 py-1 text-[7px] tracking-[0.06em] uppercase text-[#b8b3aa] leading-snug"
            >
              {specs.join(' · ')}
            </div>

            {/* Deterministic SVG Barcode Footer */}
            <div
              data-testid="case-back-barcode"
              className="mt-1.5 flex items-center justify-between gap-2"
            >
              <div className="min-w-0">
                <div className="text-[6.5px] font-semibold tracking-[0.12em] uppercase text-[#9d9890]">
                  CRITERION.COM · NEW YORK
                </div>
                <div className="cc-tabular text-[7.5px] font-medium text-[#cfc9bf]">
                  {catalogCode}
                </div>
              </div>
              <div className="shrink-0 rounded-[2px] bg-[#f4efe6] px-1.5 py-1 text-[#111111] shadow-sm">
                <svg
                  xmlns="http://www.w3.org/2000/svg"
                  viewBox={`0 0 ${BARCODE_VIEWBOX_WIDTH} 26`}
                  className="block h-[20px] w-[88px]"
                  role="img"
                  aria-label={`Criterion catalog barcode ${catalogCode}`}
                >
                  {barcodeBars.map((bar, idx) => (
                    <rect
                      key={`${idx}-${bar.x}`}
                      x={bar.x}
                      y={0}
                      width={bar.width}
                      height={26}
                      fill="currentColor"
                    />
                  ))}
                </svg>
              </div>
            </div>
          </div>
        </div>

        {/* Subtle back polycarbonate sheen */}
        <div className="case-specular-glare" aria-hidden="true" />
      </div>
    </div>
  );
}
