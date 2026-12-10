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
        className={`pointer-events-none select-none flex h-14 w-14 rotate-[8deg] flex-col items-center justify-center rounded-full border-2 p-1 text-center ${className}`.trim()}
      >
        <div
          style={{ borderColor: 'rgba(200, 205, 212, 0.45)' }}
          className="flex h-full w-full flex-col items-center justify-center rounded-full border px-0.5 leading-none"
        >
          <span className="text-[11px] font-extrabold tracking-[0.04em] text-white">
            4K UHD
          </span>
          <span className="mt-0.5 text-[6px] font-semibold tracking-[0.08em] uppercase text-[#c8cdd4]">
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
        className={`pointer-events-none select-none flex h-14 w-14 rotate-[8deg] flex-col items-center justify-center rounded-full border p-1 text-center text-white ${className}`.trim()}
      >
        <div
          style={{ borderColor: 'var(--sticker-director-ring)' }}
          className="flex h-full w-full flex-col items-center justify-center rounded-full border px-0.5 leading-[1.08]"
        >
          <span className="text-[6.5px] font-extrabold tracking-[0.06em] uppercase">
            DIRECTOR-
          </span>
          <span className="text-[6.5px] font-extrabold tracking-[0.06em] uppercase">
            APPROVED
          </span>
          <span className="mt-0.5 text-[5.5px] font-medium tracking-[0.08em] uppercase opacity-90">
            SPECIAL ED.
          </span>
        </div>
      </div>
    );
  }

  return null;
}
