import type { RefObject } from 'react';
import type { StagePointerHandlers } from '../../hooks/useCaseInteraction';
import type {
  CaseViewMode,
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionFilm,
} from '../../types/criterion';
import { getReadableTextColor } from '../../utils/colorContrast';
import { CriterionLogoC } from '../common/CriterionLogoC';
import { CaseBackFace } from './CaseBackFace';
import { CaseFrontFace } from './CaseFrontFace';
import { CaseOpenSpread } from './CaseOpenSpread';

export interface CriterionCase3DProps {
  film: CriterionFilm;
  list: CelebrityPickList;
  pickEntry: CelebrityPickEntry;
  view: CaseViewMode;
  isSpinning: boolean;
  isDragging: boolean;
  stageRef: RefObject<HTMLDivElement | null>;
  stagePointerHandlers: StagePointerHandlers;
  onChangeView: (view: CaseViewMode) => void;
  onToggleSpin: () => void;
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
  list,
  pickEntry,
  view,
  isSpinning,
  isDragging,
  stageRef,
  stagePointerHandlers,
  onChangeView,
  onToggleSpin,
}: CriterionCase3DProps) {
  const spineInk = getReadableTextColor(film.spineColor, film.spineTextColor);
  const spineCode = getCompactSpineLabel(film);
  const logoSize = film.caseThickness === 'box-22mm' ? 16 : 13;

  return (
    <div
      data-testid="criterion-case-3d"
      data-view={view}
      data-thickness={film.caseThickness}
      className="case-viewer-stage"
    >
      {/* Segmented View Control Bar */}
      <div
        role="group"
        aria-label="碟盒视图切换 Case view selector"
        className="case-view-tabs"
      >
        <button
          type="button"
          data-testid="case-view-front-btn"
          aria-pressed={view === 'front'}
          onClick={() => onChangeView('front')}
          className="case-view-tab"
        >
          <span>正面封面</span>
          <span className="case-view-tab-kbd" aria-hidden="true">
            1
          </span>
        </button>

        <button
          type="button"
          data-testid="case-view-back-btn"
          aria-pressed={view === 'back'}
          onClick={() => onChangeView('back')}
          className="case-view-tab"
        >
          <span>背面信息</span>
          <span className="case-view-tab-kbd" aria-hidden="true">
            2
          </span>
        </button>

        <button
          type="button"
          data-testid="case-view-open-btn"
          aria-pressed={view === 'open'}
          onClick={() => onChangeView('open')}
          className="case-view-tab"
        >
          <span>打开碟盒</span>
          <span className="case-view-tab-kbd" aria-hidden="true">
            3
          </span>
        </button>
      </div>

      {/* 3D Physical Scanavo Case (Front/Back) OR Open Gatefold Spread */}
      {view === 'open' ? (
        <div className="flex w-full flex-1 items-center justify-center py-2">
          <CaseOpenSpread
            film={film}
            list={list}
            pickEntry={pickEntry}
            isSpinning={isSpinning}
            onToggleSpin={onToggleSpin}
          />
        </div>
      ) : (
        <div
          ref={stageRef}
          data-dragging={isDragging ? 'true' : 'false'}
          className={`case-3d-stage case-thickness-${film.caseThickness}`}
          {...stagePointerHandlers}
        >
          <div
            data-dragging={isDragging ? 'true' : 'false'}
            className="case-3d-tilter"
          >
            <div data-view={view} className="case-3d-body">
              <CaseFrontFace film={film} isActive={view === 'front'} />
              <CaseBackFace film={film} isActive={view === 'back'} />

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
      )}

      {/* Subtle Interaction Hint */}
      <p className="text-center text-[11px] text-[var(--text-muted)]">
        {view === 'open'
          ? '点击碟片旋转 · 键盘 1 / 2 / 3 切换视图 · ← / → 切换碟片'
          : '左右拖拽翻转碟盒 · 键盘 1 / 2 / 3 切换视图 · ← / → 切换碟片'}
      </p>
    </div>
  );
}
