import { useCallback, useEffect, useRef, useState } from 'react';
import type {
  KeyboardEvent as ReactKeyboardEvent,
  MouseEvent as ReactMouseEvent,
  PointerEvent as ReactPointerEvent,
  RefObject,
} from 'react';
import type { CaseViewMode } from '../types/criterion';

const REST_GLARE_X = '28%';
const REST_GLARE_Y = '22%';
const REST_GLARE_OPACITY = '0.15';
const ACTIVE_GLARE_OPACITY = '0.28';
const REDUCED_GLARE_OPACITY = '0';

const MAX_TILT_Y_DEG = 12;
const MAX_TILT_X_DEG = 8;
const MAX_DRAG_PREVIEW_DEG = 45;
const DRAG_SLOP_PX = 8;

interface DragSession {
  pointerId: number;
  startX: number;
  startY: number;
  active: boolean;
  movedBeyondSlop: boolean;
}

export interface UseCaseInteractionOptions {
  filmId: string;
  canPrev?: boolean;
  canNext?: boolean;
  onPrevDisc?: () => void;
  onNextDisc?: () => void;
  enabled?: boolean;
  dragThresholdPx?: number;
}

export interface StagePointerHandlers {
  onClick: (e: ReactMouseEvent<HTMLDivElement>) => void;
  onKeyDown: (e: ReactKeyboardEvent<HTMLDivElement>) => void;
  onPointerDown: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerMove: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerUp: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerCancel: (e: ReactPointerEvent<HTMLDivElement>) => void;
  onPointerLeave: (e: ReactPointerEvent<HTMLDivElement>) => void;
}

export interface UseCaseInteractionResult {
  view: CaseViewMode;
  setView: (next: CaseViewMode) => void;
  flipFrontBack: () => void;
  isSpinning: boolean;
  toggleSpin: () => void;
  isDragging: boolean;
  prefersReducedMotion: boolean;
  stageRef: RefObject<HTMLDivElement | null>;
  stagePointerHandlers: StagePointerHandlers;
}

function clamp(value: number, min: number, max: number): number {
  return Math.min(max, Math.max(min, value));
}

function readReducedMotion(): boolean {
  if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
    return false;
  }
  return Boolean(window.matchMedia('(prefers-reduced-motion: reduce)').matches);
}

function isEditableTarget(target: EventTarget | null): boolean {
  if (!(target instanceof HTMLElement)) {
    return false;
  }
  const tag = target.tagName;
  if (tag === 'INPUT' || tag === 'TEXTAREA' || tag === 'SELECT') {
    return true;
  }
  if (target.isContentEditable) {
    return true;
  }
  const editableAncestor = target.closest('[contenteditable]');
  if (!editableAncestor) {
    return false;
  }
  const contentEditableAttr = editableAncestor.getAttribute('contenteditable');
  return (
    contentEditableAttr !== null &&
    contentEditableAttr.toLowerCase() !== 'false'
  );
}

function isNestedInteractiveControl(
  target: EventTarget | null,
  stageEl: Element | null,
): boolean {
  if (!(target instanceof Element)) {
    return false;
  }
  const interactive = target.closest(
    'button, a, input, select, textarea, [role="button"], [data-no-drag]',
  );
  if (!interactive || interactive === stageEl) {
    return false;
  }
  return true;
}

export function useCaseInteraction({
  filmId,
  canPrev = true,
  canNext = true,
  onPrevDisc,
  onNextDisc,
  enabled = true,
  dragThresholdPx = 45,
}: UseCaseInteractionOptions): UseCaseInteractionResult {
  const [view, setViewState] = useState<CaseViewMode>('front');
  const [isSpinning, setIsSpinning] = useState<boolean>(false);
  const [isDragging, setIsDragging] = useState<boolean>(false);
  const [prefersReducedMotion, setPrefersReducedMotion] =
    useState<boolean>(readReducedMotion);

  // Synchronous render-time reset when active film changes (no 1-frame flash)
  const [prevFilmId, setPrevFilmId] = useState<string>(filmId);
  if (prevFilmId !== filmId) {
    setPrevFilmId(filmId);
    setViewState('front');
    setIsSpinning(false);
    setIsDragging(false);
  }

  const stageRef = useRef<HTMLDivElement | null>(null);
  const dragRef = useRef<DragSession | null>(null);
  const suppressNextClickRef = useRef<boolean>(false);

  const navRef = useRef({ canPrev, canNext, onPrevDisc, onNextDisc });
  navRef.current = { canPrev, canNext, onPrevDisc, onNextDisc };

  const applyNeutralVars = useCallback((reduced: boolean) => {
    const el = stageRef.current;
    if (!el) return;
    el.style.setProperty('--tilt-x', '0deg');
    el.style.setProperty('--tilt-y', '0deg');
    el.style.setProperty('--drag-y', '0deg');
    el.style.setProperty('--glare-x', reduced ? '50%' : REST_GLARE_X);
    el.style.setProperty('--glare-y', reduced ? '50%' : REST_GLARE_Y);
    el.style.setProperty(
      '--glare-opacity',
      reduced ? REDUCED_GLARE_OPACITY : REST_GLARE_OPACITY,
    );
  }, []);

  // Subscribe to prefers-reduced-motion changes (jsdom-safe)
  useEffect(() => {
    if (typeof window === 'undefined' || typeof window.matchMedia !== 'function') {
      return;
    }
    const mq = window.matchMedia('(prefers-reduced-motion: reduce)');
    setPrefersReducedMotion(Boolean(mq.matches));

    const handleChange = (event: MediaQueryListEvent) => {
      setPrefersReducedMotion(Boolean(event.matches));
    };

    if (typeof mq.addEventListener === 'function') {
      mq.addEventListener('change', handleChange);
      return () => mq.removeEventListener('change', handleChange);
    }
    return undefined;
  }, []);

  // Reset inline CSS vars & drag ref on film change or reduced-motion change
  useEffect(() => {
    dragRef.current = null;
    suppressNextClickRef.current = false;
    applyNeutralVars(prefersReducedMotion);
  }, [filmId, prefersReducedMotion, applyNeutralVars]);

  const setView = useCallback((next: CaseViewMode) => {
    setViewState(next === 'back' ? 'back' : 'front');
  }, []);

  const flipFrontBack = useCallback(() => {
    setViewState((prev) => (prev === 'front' ? 'back' : 'front'));
  }, []);

  const toggleSpin = useCallback(() => {
    setIsSpinning((prev) => !prev);
  }, []);

  // Modal keyboard shortcuts: 1/F -> front, 2/B -> back, ArrowLeft/Right -> prev/next
  useEffect(() => {
    if (!enabled) {
      return;
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.defaultPrevented) {
        return;
      }
      if (e.ctrlKey || e.metaKey || e.altKey) {
        return;
      }
      if (isEditableTarget(e.target)) {
        return;
      }

      const lower = e.key.toLowerCase();
      if (lower === '1' || lower === 'f') {
        e.preventDefault();
        setViewState('front');
        return;
      }
      if (lower === '2' || lower === 'b') {
        e.preventDefault();
        setViewState('back');
        return;
      }
      if (e.key === 'ArrowLeft') {
        if (navRef.current.canPrev && navRef.current.onPrevDisc) {
          e.preventDefault();
          navRef.current.onPrevDisc();
        }
        return;
      }
      if (e.key === 'ArrowRight') {
        if (navRef.current.canNext && navRef.current.onNextDisc) {
          e.preventDefault();
          navRef.current.onNextDisc();
        }
      }
    };

    window.addEventListener('keydown', handleKeyDown);
    return () => window.removeEventListener('keydown', handleKeyDown);
  }, [enabled]);

  const onClick = useCallback(
    (e: ReactMouseEvent<HTMLDivElement>) => {
      if (suppressNextClickRef.current) {
        suppressNextClickRef.current = false;
        return;
      }
      if (isNestedInteractiveControl(e.target, e.currentTarget)) {
        return;
      }
      flipFrontBack();
    },
    [flipFrontBack],
  );

  const onKeyDown = useCallback(
    (e: ReactKeyboardEvent<HTMLDivElement>) => {
      if (e.target !== e.currentTarget) {
        return;
      }
      if (e.key === 'Enter' || e.key === ' ') {
        e.preventDefault();
        flipFrontBack();
      }
    },
    [flipFrontBack],
  );

  const onPointerDown = useCallback((e: ReactPointerEvent<HTMLDivElement>) => {
    if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) {
      return;
    }
    if (typeof e.button === 'number' && e.button !== 0) {
      return;
    }
    if (isNestedInteractiveControl(e.target, e.currentTarget)) {
      return;
    }

    suppressNextClickRef.current = false;
    dragRef.current = {
      pointerId: e.pointerId,
      startX: e.clientX,
      startY: e.clientY,
      active: true,
      movedBeyondSlop: false,
    };

    if (e.pointerType !== 'touch') {
      try {
        e.currentTarget.setPointerCapture?.(e.pointerId);
      } catch {
        // jsdom / unsupported environments ignore pointer capture
      }
    }
  }, []);

  const onPointerMove = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      if (!Number.isFinite(e.clientX) || !Number.isFinite(e.clientY)) {
        return;
      }
      const stageEl = stageRef.current;
      const drag = dragRef.current;

      if (drag && drag.active && drag.pointerId === e.pointerId) {
        const dx = e.clientX - drag.startX;
        const dy = e.clientY - drag.startY;
        if (Math.hypot(dx, dy) > DRAG_SLOP_PX) {
          drag.movedBeyondSlop = true;
        }
        if (Math.abs(dx) > DRAG_SLOP_PX && Math.abs(dx) > Math.abs(dy)) {
          if (!isDragging) {
            setIsDragging(true);
            if (e.pointerType === 'touch') {
              try {
                e.currentTarget.setPointerCapture?.(e.pointerId);
              } catch {
                // Ignore unsupported pointer capture
              }
            }
          }
          if (stageEl && !prefersReducedMotion) {
            const previewDeg = clamp(
              dx * 0.28,
              -MAX_DRAG_PREVIEW_DEG,
              MAX_DRAG_PREVIEW_DEG,
            );
            stageEl.style.setProperty('--drag-y', `${previewDeg.toFixed(2)}deg`);
          }
        }
      }

      if (!stageEl) {
        return;
      }

      if (prefersReducedMotion || e.pointerType === 'touch') {
        if (prefersReducedMotion) {
          applyNeutralVars(true);
        }
        return;
      }

      const rect = stageEl.getBoundingClientRect();
      if (rect.width <= 0 || rect.height <= 0) {
        return;
      }

      const px = clamp((e.clientX - rect.left) / rect.width, 0, 1);
      const py = clamp((e.clientY - rect.top) / rect.height, 0, 1);
      const nx = px * 2 - 1;
      const ny = py * 2 - 1;

      const tiltY = nx * MAX_TILT_Y_DEG;
      const tiltX = -ny * MAX_TILT_X_DEG;

      stageEl.style.setProperty('--tilt-x', `${tiltX.toFixed(2)}deg`);
      stageEl.style.setProperty('--tilt-y', `${tiltY.toFixed(2)}deg`);
      stageEl.style.setProperty('--glare-x', `${(px * 100).toFixed(1)}%`);
      stageEl.style.setProperty('--glare-y', `${(py * 100).toFixed(1)}%`);
      stageEl.style.setProperty('--glare-opacity', ACTIVE_GLARE_OPACITY);
    },
    [prefersReducedMotion, isDragging, applyNeutralVars],
  );

  const finishDrag = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>, allowFlip: boolean) => {
      const drag = dragRef.current;
      if (!drag || !drag.active || drag.pointerId !== e.pointerId) {
        return;
      }

      const dx = e.clientX - drag.startX;
      const dy = e.clientY - drag.startY;
      const movedBeyondSlop =
        drag.movedBeyondSlop || Math.hypot(dx, dy) > DRAG_SLOP_PX;

      dragRef.current = null;
      setIsDragging(false);

      if (stageRef.current) {
        stageRef.current.style.setProperty('--drag-y', '0deg');
      }

      try {
        e.currentTarget.releasePointerCapture?.(e.pointerId);
      } catch {
        // Ignore when capture was not held
      }

      if (movedBeyondSlop) {
        suppressNextClickRef.current = true;
      }

      if (
        allowFlip &&
        Math.abs(dx) >= dragThresholdPx &&
        Math.abs(dx) > Math.abs(dy) * 1.2
      ) {
        setViewState((prev) => (prev === 'front' ? 'back' : 'front'));
      }
    },
    [dragThresholdPx],
  );

  const onPointerUp = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      finishDrag(e, true);
    },
    [finishDrag],
  );

  const onPointerCancel = useCallback(
    (e: ReactPointerEvent<HTMLDivElement>) => {
      finishDrag(e, false);
      applyNeutralVars(prefersReducedMotion);
    },
    [finishDrag, applyNeutralVars, prefersReducedMotion],
  );

  const onPointerLeave = useCallback(() => {
    if (!dragRef.current?.active) {
      applyNeutralVars(prefersReducedMotion);
    }
  }, [applyNeutralVars, prefersReducedMotion]);

  return {
    view,
    setView,
    flipFrontBack,
    isSpinning,
    toggleSpin,
    isDragging,
    prefersReducedMotion,
    stageRef,
    stagePointerHandlers: {
      onClick,
      onKeyDown,
      onPointerDown,
      onPointerMove,
      onPointerUp,
      onPointerCancel,
      onPointerLeave,
    },
  };
}
