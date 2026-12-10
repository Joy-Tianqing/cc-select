import { useId, useRef } from 'react';
import type { MouseEvent as ReactMouseEvent } from 'react';
import { ChevronLeft, ChevronRight, X } from 'lucide-react';
import '../../styles/case-3d.css';
import { useCaseInteraction } from '../../hooks/useCaseInteraction';
import { useFocusTrap } from '../../hooks/useFocusTrap';
import type {
  CelebrityPickEntry,
  CelebrityPickList,
  CriterionFilm,
} from '../../types/criterion';
import { CriterionCase3D } from './CriterionCase3D';
import { FilmDetailsPanel } from './FilmDetailsPanel';

export interface DiscCaseModalProps {
  list: CelebrityPickList;
  film: CriterionFilm;
  pickEntry: CelebrityPickEntry;
  pickIndex: number;
  totalPicks: number;
  otherListsForFilm: CelebrityPickList[];
  onClose: () => void;
  onPrevDisc: () => void;
  onNextDisc: () => void;
  onJumpToList: (listId: string, filmId: string) => void;
  returnFocusEl?: HTMLElement | null;
}

export function DiscCaseModal({
  list,
  film,
  pickEntry,
  pickIndex,
  totalPicks,
  otherListsForFilm,
  onClose,
  onPrevDisc,
  onNextDisc,
  onJumpToList,
  returnFocusEl,
}: DiscCaseModalProps) {
  const titleId = useId();
  const dialogRef = useRef<HTMLDivElement | null>(null);
  const closeBtnRef = useRef<HTMLButtonElement | null>(null);

  const safeTotal = Math.max(1, totalPicks);
  const clampedIndex = Math.min(Math.max(0, pickIndex), safeTotal - 1);
  const canPrev = safeTotal > 1 && clampedIndex > 0;
  const canNext = safeTotal > 1 && clampedIndex < safeTotal - 1;

  const {
    view,
    setView,
    isSpinning,
    toggleSpin,
    isDragging,
    stageRef,
    stagePointerHandlers,
  } = useCaseInteraction({
    filmId: film.id,
    canPrev,
    canNext,
    onPrevDisc,
    onNextDisc,
    enabled: true,
  });

  useFocusTrap({
    containerRef: dialogRef,
    isActive: true,
    onEscape: onClose,
    returnFocusEl,
    initialFocusRef: closeBtnRef,
  });

  const handleBackdropClick = (e: ReactMouseEvent<HTMLDivElement>) => {
    if (e.target === e.currentTarget) {
      onClose();
    }
  };

  return (
    <div
      data-testid="disc-case-backdrop"
      onClick={handleBackdropClick}
      className="fixed inset-0 z-[var(--z-modal-backdrop)] flex items-center justify-center bg-[var(--bg-modal-backdrop)] p-3 backdrop-blur-md sm:p-6"
    >
      <div
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-labelledby={titleId}
        tabIndex={-1}
        data-testid="disc-case-modal"
        data-film-id={film.id}
        data-case-view={view}
        className="relative z-[var(--z-modal)] flex max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-2xl border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-case-3d)] focus:outline-none lg:max-h-[90vh]"
      >
        {/* Top Modal Header Bar */}
        <div className="flex shrink-0 flex-wrap items-center justify-between gap-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-4 py-3 sm:px-5">
          <div className="flex min-w-0 items-center gap-2">
            <span className="inline-flex shrink-0 items-center rounded border border-[var(--accent-criterion)]/45 bg-[var(--accent-criterion)]/22 px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase text-[#ffd4d0]">
              {list.listType === 'top-10' ? 'Top 10' : 'Closet Picks'}
            </span>
            <span className="truncate text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              {list.listTitle}
            </span>
          </div>

          <div className="flex items-center gap-2">
            {/* Prev / Counter / Next Disc Stepper */}
            <div className="inline-flex items-center gap-1 rounded-full border border-[var(--border-subtle)] bg-black/30 p-1">
              <button
                type="button"
                data-testid="case-prev-disc-btn"
                disabled={!canPrev}
                onClick={onPrevDisc}
                aria-label="上一张碟片 Previous disc"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <ChevronLeft className="h-4 w-4" aria-hidden="true" />
              </button>

              <span
                data-testid="case-disc-counter"
                className="cc-tabular px-2 text-xs font-semibold text-[var(--text-primary)]"
              >
                Pick {clampedIndex + 1} / {safeTotal}
              </span>

              <button
                type="button"
                data-testid="case-next-disc-btn"
                disabled={!canNext}
                onClick={onNextDisc}
                aria-label="下一张碟片 Next disc"
                className="inline-flex h-8 w-8 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-white/10 disabled:cursor-not-allowed disabled:opacity-35 cursor-pointer"
              >
                <ChevronRight className="h-4 w-4" aria-hidden="true" />
              </button>
            </div>

            {/* Close Button */}
            <button
              ref={closeBtnRef}
              type="button"
              data-testid="case-close-btn"
              onClick={onClose}
              aria-label="关闭碟盒预览 Close case viewer"
              className="inline-flex h-10 w-10 items-center justify-center rounded-full border border-[var(--border-subtle)] bg-white/5 text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-white/12 cursor-pointer"
            >
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>
        </div>

        {/* Main Split Body: 3D Case Stage + Official Film Details Panel */}
        <div className="grid min-h-0 flex-1 grid-cols-1 overflow-y-auto lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden">
          <CriterionCase3D
            film={film}
            list={list}
            pickEntry={pickEntry}
            view={view}
            isSpinning={isSpinning}
            isDragging={isDragging}
            stageRef={stageRef}
            stagePointerHandlers={stagePointerHandlers}
            onChangeView={setView}
            onToggleSpin={toggleSpin}
          />

          <FilmDetailsPanel
            titleId={titleId}
            list={list}
            film={film}
            pickEntry={pickEntry}
            pickIndex={clampedIndex}
            totalPicks={safeTotal}
            otherListsForFilm={otherListsForFilm}
            onJumpToList={onJumpToList}
          />
        </div>
      </div>
    </div>
  );
}
