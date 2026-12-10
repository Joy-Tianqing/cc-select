import { useRef } from 'react';
import type {
  KeyboardEvent,
  MouseEvent,
  PointerEvent,
} from 'react';
import type {
  CelebrityPickEntry,
  CriterionFilm,
} from '../../types/criterion';
import { getReadableTextColor } from '../../utils/colorContrast';
import { CriterionLogoC } from '../common/CriterionLogoC';
import { CriterionPosterImage } from '../common/CriterionPosterImage';

export interface DiscSpine3DProps {
  film: CriterionFilm;
  entry: CelebrityPickEntry;
  isPulled: boolean;
  isSelected: boolean;
  tabIndex: 0 | -1;
  buttonRef: (node: HTMLButtonElement | null) => void;
  onPull: (filmId: string) => void;
  onRelease: (filmId: string) => void;
  onFocusItem: () => void;
  onKeyDown: (event: KeyboardEvent<HTMLButtonElement>) => void;
  onOpen: (filmId: string, triggerEl: HTMLElement) => void;
}

function getSpineBottomMark(film: CriterionFilm): {
  label: string;
  variant: 'number' | 'eclipse' | 'tag';
} {
  if (film.spineNumber !== null) {
    return { label: `#${film.spineNumber}`, variant: 'number' };
  }
  if (film.kind === 'eclipse') {
    return { label: 'ECLIPSE', variant: 'eclipse' };
  }
  if (film.kind === 'boxset') {
    return { label: 'SET', variant: 'tag' };
  }
  return { label: 'CC', variant: 'tag' };
}

function isHoverNoneViewport(): boolean {
  return (
    typeof window !== 'undefined' &&
    typeof window.matchMedia === 'function' &&
    window.matchMedia('(hover: none)').matches
  );
}

export function DiscSpine3D({
  film,
  entry,
  isPulled,
  isSelected,
  tabIndex,
  buttonRef,
  onPull,
  onRelease,
  onFocusItem,
  onKeyDown,
  onOpen,
}: DiscSpine3DProps) {
  const isTouchInteractionRef = useRef(false);
  const wasPulledAtTouchStartRef = useRef(false);

  const textColor = getReadableTextColor(film.spineColor, film.spineTextColor);
  const mark = getSpineBottomMark(film);
  const isUhd = film.primaryFormat === '4K UHD + Blu-ray';

  const ariaLabel = [
    film.title,
    film.director,
    film.spineNumber !== null ? `Spine #${film.spineNumber}` : mark.label,
    entry.rankLabel ? `Rank #${entry.rankLabel}` : null,
  ]
    .filter(Boolean)
    .join(' — ');

  const handlePointerDown = (event: PointerEvent<HTMLButtonElement>) => {
    if (event.pointerType === 'touch') {
      isTouchInteractionRef.current = true;
      wasPulledAtTouchStartRef.current = isPulled;
    } else {
      isTouchInteractionRef.current = false;
      wasPulledAtTouchStartRef.current = false;
    }
  };

  const handleTouchStart = () => {
    if (!isTouchInteractionRef.current) {
      isTouchInteractionRef.current = true;
      wasPulledAtTouchStartRef.current = isPulled;
    }
  };

  const handleTouchCancel = () => {
    isTouchInteractionRef.current = false;
    wasPulledAtTouchStartRef.current = false;
  };

  const handleMouseEnter = () => {
    if (isTouchInteractionRef.current || isHoverNoneViewport()) return;
    onPull(film.id);
  };

  const handleMouseLeave = () => {
    if (isTouchInteractionRef.current || isHoverNoneViewport()) return;
    onRelease(film.id);
  };

  const handleFocus = () => {
    onFocusItem();
  };

  const handleBlur = () => {
    if (isTouchInteractionRef.current) return;
    onRelease(film.id);
  };

  const handleButtonKeyDown = (event: KeyboardEvent<HTMLButtonElement>) => {
    isTouchInteractionRef.current = false;
    wasPulledAtTouchStartRef.current = false;
    onKeyDown(event);
  };

  const handleClick = (event: MouseEvent<HTMLButtonElement>) => {
    if (isTouchInteractionRef.current) {
      const shouldOpen = wasPulledAtTouchStartRef.current;
      isTouchInteractionRef.current = false;
      wasPulledAtTouchStartRef.current = false;
      if (!shouldOpen) {
        onPull(film.id);
        if (typeof event.currentTarget.scrollIntoView === 'function') {
          const reduced =
            typeof window !== 'undefined' &&
            typeof window.matchMedia === 'function' &&
            window.matchMedia('(prefers-reduced-motion: reduce)').matches;
          event.currentTarget.scrollIntoView({
            behavior: reduced ? 'auto' : 'smooth',
            block: 'nearest',
            inline: 'center',
          });
        }
        return;
      }
    }
    onOpen(film.id, event.currentTarget);
  };

  return (
    <div
      className="disc-spine-slot"
      data-pulled={isPulled ? 'true' : 'false'}
    >
      <button
        ref={buttonRef}
        type="button"
        data-testid={`disc-spine-${film.id}`}
        data-film-id={film.id}
        data-spine-number={
          film.spineNumber !== null ? String(film.spineNumber) : ''
        }
        data-pulled={isPulled ? 'true' : 'false'}
        data-selected={isSelected ? 'true' : 'false'}
        data-thickness={film.caseThickness}
        tabIndex={tabIndex}
        aria-haspopup="dialog"
        aria-label={ariaLabel}
        onPointerDown={handlePointerDown}
        onPointerCancel={handleTouchCancel}
        onTouchStart={handleTouchStart}
        onTouchCancel={handleTouchCancel}
        onMouseEnter={handleMouseEnter}
        onMouseLeave={handleMouseLeave}
        onFocus={handleFocus}
        onBlur={handleBlur}
        onKeyDown={handleButtonKeyDown}
        onClick={handleClick}
        className="disc-spine-btn"
      >
        {/* Planar Leaf Face A: Upright Criterion Scanavo Spine */}
        <span
          className="disc-spine-front"
          style={{
            backgroundColor: film.spineColor,
            color: textColor,
          }}
        >
          <span className="disc-spine-top">
            <CriterionLogoC size={15} />
            {entry.rankLabel ? (
              <span className="disc-spine-rank">#{entry.rankLabel}</span>
            ) : null}
            <span
              aria-hidden="true"
              className="disc-spine-rule"
              style={{
                backgroundColor: film.spineAccentColor || textColor,
              }}
            />
          </span>

          <span className="disc-spine-text-group">
            <span className="disc-spine-title">{film.title}</span>
            <span className="disc-spine-director">{film.director}</span>
          </span>

          <span className="disc-spine-bottom">
            <span
              aria-hidden="true"
              className="disc-spine-rule"
              style={{
                backgroundColor: film.spineAccentColor || textColor,
              }}
            />
            <span
              className={`disc-spine-mark disc-spine-mark--${mark.variant}`}
            >
              {mark.label}
            </span>
            {isUhd ? (
              <span
                aria-hidden="true"
                className="disc-spine-uhd-dot"
                title="4K UHD + Blu-ray"
              />
            ) : null}
          </span>
        </span>

        {/* Planar Leaf Face B: Right-Edge 3D Cover-Peek Prism Face */}
        <span className="disc-spine-cover-peek" aria-hidden="true">
          <span className="disc-spine-cover-peek-inner">
            <CriterionPosterImage film={film} size="medium" eager />
          </span>
        </span>
      </button>
    </div>
  );
}
