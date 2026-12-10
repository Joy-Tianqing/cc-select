import type { CriterionFilm } from '../../types/criterion';
import { CriterionPosterImage } from '../common/CriterionPosterImage';
import { EditionSticker } from '../common/EditionSticker';

export interface CaseFrontFaceProps {
  film: CriterionFilm;
  isActive: boolean;
}

export function CaseFrontFace({ film, isActive }: CaseFrontFaceProps) {
  return (
    <div
      data-testid="case-front-face"
      aria-hidden={!isActive}
      style={{ pointerEvents: isActive ? 'auto' : 'none' }}
      className="case-face case-face--front"
    >
      <div className="case-face-shell case-face-shell--front">
        <div
          className="case-hinge-crease case-hinge-crease--left"
          aria-hidden="true"
        />
        <div
          className="case-thumb-notch case-thumb-notch--right"
          aria-hidden="true"
        />

        {/* Official Criterion 0.805 poster inside clear polycarbonate rim.
            Official covers already include the top-left Criterion "C" emblem,
            so no duplicate "C" logo is stamped here. */}
        <div className="case-front-artwork">
          <CriterionPosterImage
            film={film}
            size="large"
            eager
            imgTestId="case-poster-img"
            fallbackTestId="case-poster-fallback"
            className="rounded-[2px] shadow-[0_1px_5px_rgba(0,0,0,0.5)]"
          />
        </div>

        {/* Dynamic polycarbonate specular sheen */}
        <div className="case-specular-glare" aria-hidden="true" />

        {/* Outer shrinkwrap circular sticker (renders data-testid="case-edition-sticker" when 4K UHD or Director-Approved) */}
        <EditionSticker
          film={film}
          className="absolute top-2.5 right-2.5 z-20 sm:top-3.5 sm:right-3.5"
        />
      </div>
    </div>
  );
}
