import type { CriterionFilm } from '../../types/criterion';

export interface EditionStickerProps {
  film: CriterionFilm;
  className?: string;
}

export function EditionSticker({ film, className = '' }: EditionStickerProps) {
  const is4k =
    film.primaryFormat === '4K UHD + Blu-ray' ||
    film.formats.some((entry) => entry.format === '4K UHD + Blu-ray');
  const isDirectorApproved = Boolean(film.directorApproved);

  if (is4k) {
    const ariaLabel = isDirectorApproved
      ? '4K UHD Director-Approved Edition'
      : '4K UHD + Blu-ray Edition';

    return (
      <div
        data-testid="case-edition-sticker"
        data-sticker-variant="4k-uhd"
        role="img"
        aria-label={ariaLabel}
        style={{
          backgroundColor: 'var(--sticker-4k-bg)',
          borderColor: 'var(--sticker-4k-ring)',
          color: 'var(--sticker-4k-accent)',
          boxShadow: 'var(--shadow-sticker)',
        }}
        className={`pointer-events-none select-none flex h-11 w-11 rotate-[8deg] flex-col items-center justify-center rounded-full border-2 p-0.5 text-center sm:h-14 sm:w-14 sm:p-1 ${className}`.trim()}
      >
        <div
          style={{ borderColor: 'rgba(200, 205, 212, 0.45)' }}
          className="flex h-full w-full flex-col items-center justify-center rounded-full border px-0.5 leading-none"
        >
          <span className="text-[9px] font-extrabold tracking-[0.03em] text-white sm:text-[11px] sm:tracking-[0.04em]">
            4K UHD
          </span>
          <span className="mt-0.5 text-[5px] font-semibold tracking-[0.06em] uppercase text-[#c8cdd4] sm:text-[6px] sm:tracking-[0.08em]">
            {isDirectorApproved ? 'DIRECTOR-APPROVED' : 'ULTRA HD + BD'}
          </span>
        </div>
      </div>
    );
  }

  if (isDirectorApproved) {
    return (
      <div
        data-testid="case-edition-sticker"
        data-sticker-variant="director-approved"
        role="img"
        aria-label="Director-Approved Special Edition"
        style={{
          backgroundColor: 'var(--sticker-director-bg)',
          borderColor: 'var(--sticker-director-ring)',
          boxShadow: 'var(--shadow-sticker)',
        }}
        className={`pointer-events-none select-none flex h-11 w-11 rotate-[8deg] flex-col items-center justify-center rounded-full border p-0.5 text-center text-white sm:h-14 sm:w-14 sm:p-1 ${className}`.trim()}
      >
        <div
          style={{ borderColor: 'var(--sticker-director-ring)' }}
          className="flex h-full w-full flex-col items-center justify-center rounded-full border px-0.5 leading-[1.08]"
        >
          <span className="text-[5.5px] font-extrabold tracking-[0.05em] uppercase sm:text-[6.5px] sm:tracking-[0.06em]">
            DIRECTOR-
          </span>
          <span className="text-[5.5px] font-extrabold tracking-[0.05em] uppercase sm:text-[6.5px] sm:tracking-[0.06em]">
            APPROVED
          </span>
          <span className="mt-0.5 text-[4.5px] font-medium tracking-[0.06em] uppercase opacity-90 sm:text-[5.5px] sm:tracking-[0.08em]">
            SPECIAL ED.
          </span>
        </div>
      </div>
    );
  }

  return null;
}
