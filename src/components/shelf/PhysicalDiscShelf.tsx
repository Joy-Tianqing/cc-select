import { useMemo } from 'react';
import type {
  CelebrityPickEntry,
  CriterionFilm,
} from '../../types/criterion';
import { useKeyboardShelfNav } from '../../hooks/useKeyboardShelfNav';
import { DiscSpine3D } from './DiscSpine3D';

export interface PhysicalDiscShelfProps {
  listId: string;
  listTitle: string;
  picks: Array<{ entry: CelebrityPickEntry; film: CriterionFilm }>;
  pulledFilmId: string | null;
  selectedFilmId?: string | null;
  onPullFilm: (filmId: string) => void;
  onReleaseFilm: (filmId: string) => void;
  onOpenFilm: (filmId: string, triggerEl?: HTMLElement | null) => void;
}

export function PhysicalDiscShelf({
  listId,
  listTitle,
  picks,
  pulledFilmId,
  selectedFilmId = null,
  onPullFilm,
  onReleaseFilm,
  onOpenFilm,
}: PhysicalDiscShelfProps) {
  const itemIds = useMemo(() => picks.map((p) => p.film.id), [picks]);

  const { getItemProps } = useKeyboardShelfNav({
    itemIds,
    listId,
    selectedFilmId,
    onFocusChange: (filmId) => {
      onPullFilm(filmId);
    },
    onActivate: (filmId, _index, triggerEl) => {
      onOpenFilm(filmId, triggerEl);
    },
  });

  return (
    <div
      data-testid="physical-disc-shelf"
      role="region"
      aria-label={`${listTitle} — Physical Disc Shelf`}
      className="closet-bay"
    >
      {/* Subtle tactile shelf hint strip */}
      <div className="relative z-[2] flex items-center justify-between gap-2 px-4 pt-3 text-[10px] tracking-[0.16em] uppercase text-[var(--text-muted)] sm:px-6">
        <span>CRITERION CLOSET · 实体书脊架</span>
        <span className="hidden sm:inline">
          悬停或 ← → 方向键拉出书脊 · 点击或回车检视碟盒
        </span>
        <span className="sm:hidden">轻触拉出书脊 · 再次点击检视碟盒</span>
      </div>

      {/* Horizontal Scrollport with vertical headroom for 3D pull-out */}
      <div className="closet-shelf-scroll">
        <div
          className="closet-shelf-track"
          data-has-pulled={pulledFilmId ? 'true' : 'false'}
        >
          {picks.map(({ entry, film }, index) => {
            const navProps = getItemProps(film.id, index);
            return (
              <DiscSpine3D
                key={film.id}
                film={film}
                entry={entry}
                isPulled={pulledFilmId === film.id}
                isSelected={selectedFilmId === film.id}
                tabIndex={navProps.tabIndex}
                buttonRef={navProps.ref}
                onPull={onPullFilm}
                onRelease={onReleaseFilm}
                onFocusItem={navProps.onFocus}
                onKeyDown={navProps.onKeyDown}
                onOpen={(filmId, triggerEl) => onOpenFilm(filmId, triggerEl)}
              />
            );
          })}
        </div>
      </div>

      {/* Recessed Walnut Shelf Plank */}
      <div className="closet-plank" aria-hidden="true">
        <div className="closet-plank-top" />
        <div className="closet-plank-front" />
      </div>
    </div>
  );
}
