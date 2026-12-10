import type { RefObject } from 'react';
import type { StagePointerHandlers } from '../../hooks/useCaseInteraction';
import type { CaseViewMode, CriterionFilm } from '../../types/criterion';
import { getReadableTextColor } from '../../utils/colorContrast';
import { CriterionLogoC } from '../common/CriterionLogoC';
import { CaseBackFace } from './CaseBackFace';
import { CaseFrontFace } from './CaseFrontFace';

export interface CriterionCase3DProps {
  film: CriterionFilm;
  view: CaseViewMode;
  isDragging: boolean;
  stageRef: RefObject<HTMLDivElement | null>;
  stagePointerHandlers: StagePointerHandlers;
}

function getCompactSpineLabel(film: CriterionFilm): string {
  if (film.spineNumber !== null) {
    return String(film.spineNumber);
  }
  if (film.kind === 'eclipse') {
    return 'ECL';
  }
  if (film.kind === 'boxset') {
    return 'SET';
  }
  return 'CC';
}

export function CriterionCase3D({
  film,
  view,
  isDragging,
  stageRef,
  stagePointerHandlers,
}: CriterionCase3DProps) {
  const spineInk = getReadableTextColor(film.spineColor, film.spineTextColor);
  const spineCode = getCompactSpineLabel(film);
  const logoSize = film.caseThickness === 'box-22mm' ? 16 : 13;
  const activeSide: 'front' | 'back' = view === 'back' ? 'back' : 'front';

  return (
    <div
      data-testid="criterion-case-3d"
      data-view={activeSide}
      data-thickness={film.caseThickness}
      className="case-viewer-stage"
    >
      <div
        ref={stageRef}
        role="button"
        tabIndex={0}
        aria-pressed={activeSide === 'back'}
        aria-label={
          activeSide === 'front'
            ? `翻转查看 ${film.title} 背面`
            : `翻转查看 ${film.title} 正面`
        }
        data-testid="case-3d-flip-stage"
        data-dragging={isDragging ? 'true' : 'false'}
        className={`case-3d-stage case-thickness-${film.caseThickness}`}
        {...stagePointerHandlers}
      >
        <div
          data-dragging={isDragging ? 'true' : 'false'}
          className="case-3d-tilter"
        >
          <div data-view={activeSide} className="case-3d-body">
            <CaseFrontFace film={film} isActive={activeSide === 'front'} />
            <CaseBackFace film={film} isActive={activeSide === 'back'} />

            {/* Left 3D Criterion Spine */}
            <div
              aria-hidden="true"
              className="case-face case-face--spine"
              style={{
                backgroundColor: film.spineColor,
                color: spineInk,
              }}
            >
              <div className="case-spine-cap" />
              <div className="case-spine-sheen" />
              <div className="case-spine-content">
                <CriterionLogoC size={logoSize} className="shrink-0" />
                <span className="case-spine-title">{film.title}</span>
                {film.spineAccentColor ? (
                  <span
                    className="case-spine-accent"
                    style={{ backgroundColor: film.spineAccentColor }}
                  />
                ) : null}
                <span className="case-spine-number">{spineCode}</span>
              </div>
              <div className="case-spine-cap case-spine-cap--bottom" />
            </div>

            {/* Clear Polycarbonate Right Opening Edge */}
            <div aria-hidden="true" className="case-face case-face--right">
              <div className="case-right-thumb-well" />
            </div>

            {/* Clear Polycarbonate Top & Bottom Edges */}
            <div aria-hidden="true" className="case-face case-face--top" />
            <div aria-hidden="true" className="case-face case-face--bottom" />
          </div>
        </div>

        {/* Grounded Gallery Ambient Floor Shadow (sibling outside preserve-3d) */}
        <div className="case-floor-shadow" aria-hidden="true" />
      </div>
    </div>
  );
}
