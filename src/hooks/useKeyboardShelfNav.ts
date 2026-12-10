import { useCallback, useEffect, useRef, useState } from 'react';
import type { KeyboardEvent } from 'react';

export interface UseKeyboardShelfNavOptions {
  /** Ordered film IDs currently rendered on the active shelf. */
  itemIds: readonly string[];
  /** Active celebrity list ID; changing listId resets roving index cleanly without stealing focus. */
  listId: string;
  /** Optional currently selected/open filmId to sync roving index when a disc is deep-linked or stepped. */
  selectedFilmId?: string | null;
  /** Whether ArrowLeft/ArrowRight wrap around ends (default: false — clamp to [0, length - 1]). */
  wrap?: boolean;
  /** Fired when roving focused item changes via keyboard nav or element focus. */
  onFocusChange?: (filmId: string, index: number) => void;
  /** Fired when user presses Enter or Space on a focused disc spine. */
  onActivate?: (
    filmId: string,
    index: number,
    triggerEl: HTMLElement | null,
  ) => void;
}

export interface ShelfNavItemProps {
  ref: (node: HTMLButtonElement | null) => void;
  tabIndex: 0 | -1;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  onFocus: () => void;
}

export interface UseKeyboardShelfNavReturn {
  /** Clamped roving index in [0, itemIds.length - 1], or -1 when itemIds is empty. */
  focusedIndex: number;
  /** Film ID at focusedIndex, or null when itemIds is empty. */
  focusedFilmId: string | null;
  /** Programmatically update roving index (optionally moving DOM focus). */
  setFocusedIndex: (index: number, options?: { moveFocus?: boolean }) => void;
  /** Move roving index (and optionally DOM focus) to a specific filmId if present. */
  focusFilmById: (filmId: string, options?: { moveFocus?: boolean }) => void;
  /** Look up mounted HTMLElement for a filmId (e.g. for DiscCaseModal returnFocusEl). */
  getItemElement: (filmId: string) => HTMLButtonElement | null;
  /** Props helper to bind each DiscSpine3D interactive button element. */
  getItemProps: (filmId: string, index: number) => ShelfNavItemProps;
}

function prefersReducedMotion(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(prefers-reduced-motion: reduce)').matches
  );
}

export function useKeyboardShelfNav({
  itemIds,
  listId,
  selectedFilmId = null,
  wrap = false,
  onFocusChange,
  onActivate,
}: UseKeyboardShelfNavOptions): UseKeyboardShelfNavReturn {
  const [navState, setNavState] = useState<{ listId: string; index: number }>(
    () => {
      const initialIdx =
        selectedFilmId != null ? itemIds.indexOf(selectedFilmId) : -1;
      return { listId, index: initialIdx >= 0 ? initialIdx : 0 };
    },
  );

  const itemRefs = useRef<Map<string, HTMLButtonElement>>(new Map());
  const onFocusChangeRef = useRef(onFocusChange);
  const onActivateRef = useRef(onActivate);
  const suppressNextFocusCallbackRef = useRef(false);

  useEffect(() => {
    onFocusChangeRef.current = onFocusChange;
    onActivateRef.current = onActivate;
  });

  // Synchronously derive a safe roving index even on the first render after a listId switch
  // (e.g. jumping from a 20-disc list at index 19 to a 7-disc list).
  const rawIndex =
    navState.listId === listId
      ? navState.index
      : selectedFilmId != null && itemIds.includes(selectedFilmId)
        ? itemIds.indexOf(selectedFilmId)
        : 0;

  const focusedIndex =
    itemIds.length === 0
      ? -1
      : Math.max(0, Math.min(rawIndex, itemIds.length - 1));

  const focusedFilmId = focusedIndex >= 0 ? (itemIds[focusedIndex] ?? null) : null;

  // Reset stored navState cleanly on list switch without stealing DOM focus.
  useEffect(() => {
    const validIds = new Set(itemIds);
    for (const key of itemRefs.current.keys()) {
      if (!validIds.has(key)) {
        itemRefs.current.delete(key);
      }
    }

    setNavState((prev) => {
      if (prev.listId === listId) {
        if (itemIds.length === 0) {
          return prev.index === 0 ? prev : { listId, index: 0 };
        }
        const clamped = Math.max(0, Math.min(prev.index, itemIds.length - 1));
        return clamped === prev.index ? prev : { listId, index: clamped };
      }

      const nextIdx =
        selectedFilmId != null ? itemIds.indexOf(selectedFilmId) : -1;
      return { listId, index: nextIdx >= 0 ? nextIdx : 0 };
    });
  }, [listId, itemIds, selectedFilmId]);

  // Sync roving index when selectedFilmId changes externally (deep-link or modal prev/next stepping)
  // without stealing focus away from an open modal.
  useEffect(() => {
    if (selectedFilmId == null) return;
    const idx = itemIds.indexOf(selectedFilmId);
    if (idx >= 0) {
      setNavState((prev) =>
        prev.listId === listId && prev.index === idx
          ? prev
          : { listId, index: idx },
      );
    }
  }, [listId, itemIds, selectedFilmId]);

  const moveToIndex = useCallback(
    (targetIndex: number, moveFocus: boolean) => {
      if (itemIds.length === 0) return;
      const clamped = Math.max(0, Math.min(targetIndex, itemIds.length - 1));
      const targetId = itemIds[clamped];
      if (!targetId) return;

      setNavState({ listId, index: clamped });

      if (moveFocus) {
        const el = itemRefs.current.get(targetId);
        if (el) {
          const alreadyFocused =
            typeof document !== 'undefined' && document.activeElement === el;
          if (!alreadyFocused) {
            suppressNextFocusCallbackRef.current = true;
            try {
              el.focus();
            } finally {
              suppressNextFocusCallbackRef.current = false;
            }
          }
          if (typeof el.scrollIntoView === 'function') {
            el.scrollIntoView({
              behavior: prefersReducedMotion() ? 'auto' : 'smooth',
              block: 'nearest',
              inline: 'nearest',
            });
          }
        }
      }

      onFocusChangeRef.current?.(targetId, clamped);
    },
    [itemIds, listId],
  );

  const setFocusedIndex = useCallback(
    (index: number, options?: { moveFocus?: boolean }) => {
      moveToIndex(index, options?.moveFocus ?? false);
    },
    [moveToIndex],
  );

  const focusFilmById = useCallback(
    (filmId: string, options?: { moveFocus?: boolean }) => {
      const idx = itemIds.indexOf(filmId);
      if (idx >= 0) {
        moveToIndex(idx, options?.moveFocus ?? false);
      }
    },
    [itemIds, moveToIndex],
  );

  const getItemElement = useCallback((filmId: string) => {
    return itemRefs.current.get(filmId) ?? null;
  }, []);

  const getItemProps = useCallback(
    (filmId: string, index: number): ShelfNavItemProps => ({
      ref: (node: HTMLButtonElement | null) => {
        if (node) {
          itemRefs.current.set(filmId, node);
        } else {
          itemRefs.current.delete(filmId);
        }
      },
      tabIndex: index === focusedIndex ? 0 : -1,
      onFocus: () => {
        setNavState((prev) =>
          prev.listId === listId && prev.index === index
            ? prev
            : { listId, index },
        );
        if (suppressNextFocusCallbackRef.current) {
          return;
        }
        onFocusChangeRef.current?.(filmId, index);
      },
      onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => {
        if (
          itemIds.length === 0 ||
          event.altKey ||
          event.ctrlKey ||
          event.metaKey
        ) {
          return;
        }

        const len = itemIds.length;

        switch (event.key) {
          case 'ArrowRight': {
            event.preventDefault();
            const next = wrap
              ? (index + 1) % len
              : Math.min(len - 1, index + 1);
            moveToIndex(next, true);
            break;
          }
          case 'ArrowLeft': {
            event.preventDefault();
            const prev = wrap
              ? (index - 1 + len) % len
              : Math.max(0, index - 1);
            moveToIndex(prev, true);
            break;
          }
          case 'Home': {
            event.preventDefault();
            moveToIndex(0, true);
            break;
          }
          case 'End': {
            event.preventDefault();
            moveToIndex(len - 1, true);
            break;
          }
          case 'Enter':
          case ' ': {
            // Prevent default scrolling on Space AND prevent native <button>
            // from firing a duplicate click event after keyboard activation.
            event.preventDefault();
            onActivateRef.current?.(filmId, index, event.currentTarget);
            break;
          }
          default:
            break;
        }
      },
    }),
    [focusedIndex, itemIds.length, listId, moveToIndex, wrap],
  );

  return {
    focusedIndex,
    focusedFilmId,
    setFocusedIndex,
    focusFilmById,
    getItemElement,
    getItemProps,
  };
}
