import { useEffect, useRef } from 'react';
import type { RefObject } from 'react';

const FOCUSABLE_SELECTOR = [
  'a[href]',
  'area[href]',
  'button:not([disabled])',
  'input:not([disabled]):not([type="hidden"])',
  'select:not([disabled])',
  'textarea:not([disabled])',
  'iframe',
  'object',
  'embed',
  '[contenteditable]:not([contenteditable="false"])',
  '[tabindex]:not([tabindex="-1"])',
].join(', ');

export interface UseFocusTrapOptions {
  containerRef: RefObject<HTMLElement | null>;
  isActive?: boolean;
  onEscape?: () => void;
  returnFocusEl?: HTMLElement | null;
  initialFocusRef?: RefObject<HTMLElement | null>;
}

function isFocusableVisible(el: HTMLElement): boolean {
  if (el.hasAttribute('disabled') || el.getAttribute('aria-disabled') === 'true') {
    return false;
  }
  if (el.closest('[hidden], [inert], [aria-hidden="true"]')) {
    return false;
  }
  const style = window.getComputedStyle(el);
  if (style.display === 'none' || style.visibility === 'hidden') {
    return false;
  }
  return true;
}

function getFocusableElements(container: HTMLElement): HTMLElement[] {
  const candidates = container.querySelectorAll<HTMLElement>(FOCUSABLE_SELECTOR);
  const result: HTMLElement[] = [];
  for (const el of candidates) {
    if (isFocusableVisible(el)) {
      result.push(el);
    }
  }
  return result;
}

export function useFocusTrap({
  containerRef,
  isActive = true,
  onEscape,
  returnFocusEl,
  initialFocusRef,
}: UseFocusTrapOptions): void {
  const onEscapeRef = useRef(onEscape);
  onEscapeRef.current = onEscape;

  const returnFocusElRef = useRef(returnFocusEl);
  returnFocusElRef.current = returnFocusEl;

  const initialFocusRefHolder = useRef(initialFocusRef);
  initialFocusRefHolder.current = initialFocusRef;

  useEffect(() => {
    if (!isActive) {
      return;
    }

    const container = containerRef.current;
    if (!container) {
      return;
    }

    const previouslyFocusedEl =
      document.activeElement instanceof HTMLElement
        ? document.activeElement
        : null;

    // Lock body scroll while preserving any prior inline value
    const previousBodyOverflow = document.body.style.overflow;
    document.body.style.overflow = 'hidden';

    // Move initial focus inside dialog
    const preferredInitial = initialFocusRefHolder.current?.current ?? null;
    if (
      preferredInitial &&
      container.contains(preferredInitial) &&
      isFocusableVisible(preferredInitial)
    ) {
      preferredInitial.focus({ preventScroll: true });
    } else {
      const focusables = getFocusableElements(container);
      if (focusables.length > 0) {
        focusables[0].focus({ preventScroll: true });
      } else {
        container.focus({ preventScroll: true });
      }
    }

    const handleKeyDown = (e: KeyboardEvent) => {
      if (e.key === 'Escape') {
        if (onEscapeRef.current) {
          e.preventDefault();
          e.stopPropagation();
          onEscapeRef.current();
        }
        return;
      }

      if (e.key !== 'Tab') {
        return;
      }

      const focusables = getFocusableElements(container);
      if (focusables.length === 0) {
        e.preventDefault();
        container.focus({ preventScroll: true });
        return;
      }

      const first = focusables[0];
      const last = focusables[focusables.length - 1];
      const active =
        document.activeElement instanceof HTMLElement
          ? document.activeElement
          : null;

      if (!active || !container.contains(active)) {
        e.preventDefault();
        (e.shiftKey ? last : first).focus();
        return;
      }

      if (e.shiftKey) {
        if (active === first || active === container) {
          e.preventDefault();
          last.focus();
        }
      } else if (active === last) {
        e.preventDefault();
        first.focus();
      }
    };

    document.addEventListener('keydown', handleKeyDown);

    return () => {
      document.removeEventListener('keydown', handleKeyDown);
      document.body.style.overflow = previousBodyOverflow;

      const restoreTarget = returnFocusElRef.current ?? previouslyFocusedEl;
      if (
        restoreTarget &&
        restoreTarget.isConnected &&
        typeof restoreTarget.focus === 'function'
      ) {
        restoreTarget.focus({ preventScroll: true });
      }
    };
  }, [isActive, containerRef]);
}
