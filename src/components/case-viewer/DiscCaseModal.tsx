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
      className="fixed inset-0 z-[var(--z-modal-backdrop)] flex items-end justify-center bg-[var(--bg-modal-backdrop)] p-0 backdrop-blur-md sm:items-center sm:p-6"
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
        className="relative z-[var(--z-modal)] flex h-[94dvh] max-h-[94dvh] w-full max-w-5xl flex-col overflow-hidden rounded-t-2xl rounded-b-none border-t border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-case-3d)] focus:outline-none sm:h-auto sm:max-h-[92dvh] sm:rounded-2xl sm:border lg:max-h-[90vh]"
      >
        {/* Subtle mobile bottom-sheet top indicator pill */}
        <div
          aria-hidden="true"
          className="flex shrink-0 justify-center pt-2 pb-0.5 sm:hidden"
        >
          <span className="h-1 w-9 rounded-full bg-white/20" />
        </div>

        {/* Top Modal Header Bar: Mobile 2-zone grid (close pinned top-right), Desktop single row */}
        <div className="grid shrink-0 grid-cols-[minmax(0,1fr)_auto] items-center gap-x-2 gap-y-2 border-b border-[var(--border-hairline)] bg-[var(--bg-surface)] px-3.5 py-2.5 sm:flex sm:items-center sm:justify-between sm:gap-3 sm:px-5 sm:py-3">
          <div className="col-start-1 row-start-1 flex min-w-0 items-center gap-2 sm:mr-auto">
            <span className="inline-flex shrink-0 items-center rounded border border-[var(--accent-criterion)]/45 bg-[var(--accent-criterion)]/22 px-2 py-0.5 text-[10px] font-bold tracking-[0.1em] uppercase text-[#ffd4d0]">
              {list.listType === 'top-10' ? 'Top 10' : 'Closet Picks'}
            </span>
            <span className="truncate text-xs font-medium text-[var(--text-secondary)] sm:text-sm">
              {list.listTitle}
            </span>
          </div>

          {/* Prev / Counter / Next Disc Stepper (first focusable in DOM, Row 2 full-width on mobile) */}
          <div className="col-span-2 row-start-2 flex items-center justify-between gap-1 rounded-full border border-[var(--border-subtle)] bg-black/30 p-0.5 sm:col-span-1 sm:row-start-auto sm:w-auto sm:justify-start sm:p-1">
            <button
              type="button"
              data-testid="case-prev-disc-btn"
              disabled={!canPrev}
              onClick={onPrevDisc}
              aria-label="上一张碟片 Previous disc"
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-white/10 active:bg-white/15 disabled:cursor-not-allowed disabled:opacity-35 sm:h-8 sm:w-8 cursor-pointer"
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
              className="inline-flex h-9 w-9 items-center justify-center rounded-full text-[var(--text-primary)] transition-colors hover:bg-white/10 active:bg-white/15 disabled:cursor-not-allowed disabled:opacity-35 sm:h-8 sm:w-8 cursor-pointer"
            >
              <ChevronRight className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Close Button (pinned top-right on mobile via grid placement, far-right on desktop) */}
          <button
            ref={closeBtnRef}
            type="button"
            data-testid="case-close-btn"
            onClick={onClose}
            aria-label="关闭碟盒预览 Close case viewer"
            className="col-start-2 row-start-1 inline-flex h-9 w-9 shrink-0 items-center justify-center justify-self-end rounded-full border border-[var(--border-subtle)] bg-white/5 text-[var(--text-primary)] transition-colors hover:border-[var(--border-strong)] hover:bg-white/12 active:scale-95 sm:col-start-auto sm:row-start-auto sm:h-10 sm:w-10 cursor-pointer"
          >
            <X className="h-4 w-4" aria-hidden="true" />
          </button>
        </div>

        {/* Main Split Body: Single unified flex scroll on mobile/tablet, split grid on desktop */}
        <div className="flex min-h-0 flex-1 flex-col overflow-y-auto overscroll-contain lg:grid lg:grid-cols-[minmax(0,1.15fr)_minmax(320px,0.85fr)] lg:grid-rows-[minmax(0,1fr)] lg:overflow-hidden">
          <CriterionCase3D
            film={film}
            view={view}
            isDragging={isDragging}
            stageRef={stageRef}
            stagePointerHandlers={stagePointerHandlers}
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
