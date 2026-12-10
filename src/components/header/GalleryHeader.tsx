import type { CriterionCatalog } from '../../types/criterion';
import { CriterionLogoC } from '../common/CriterionLogoC';

export interface GalleryHeaderProps {
  totalLists: number;
  totalFilms: number;
  totalPicks: number;
  archiveMetadata: CriterionCatalog['archiveMetadata'];
}

export function GalleryHeader({
  totalLists,
  totalFilms,
  totalPicks,
  archiveMetadata,
}: GalleryHeaderProps) {
  return (
    <header
      data-testid="gallery-header"
      className="relative z-[var(--z-header)] border-b border-[var(--border-hairline)] bg-[var(--bg-canvas)]/95 backdrop-blur-md"
    >
      {/* Signature Criterion vermilion top editorial hairline */}
      <div
        aria-hidden="true"
        className="h-[2px] w-full bg-gradient-to-r from-[var(--accent-criterion)] via-[var(--accent-criterion)]/75 to-transparent"
      />

      <div className="mx-auto flex max-w-[1400px] flex-col gap-5 px-4 py-5 sm:px-6 sm:py-6 lg:flex-row lg:items-end lg:justify-between lg:px-8">
        {/* Left Identity Masthead */}
        <div className="flex items-start gap-3.5 sm:gap-4">
          <div className="mt-0.5 flex h-11 w-11 shrink-0 items-center justify-center rounded-lg border border-[var(--border-subtle)] bg-[var(--bg-surface)] text-[var(--text-primary)] shadow-[var(--shadow-card)] sm:h-12 sm:w-12">
            <CriterionLogoC size={30} />
          </div>

          <div className="min-w-0">
            <p className="text-[10px] font-semibold tracking-[0.26em] uppercase text-[var(--text-muted)] sm:text-[11px]">
              THE CRITERION COLLECTION · CC SELECT
            </p>
            <div className="mt-1 flex flex-wrap items-baseline gap-x-3 gap-y-0.5">
              <h1 className="text-xl font-bold tracking-tight text-[var(--text-primary)] sm:text-2xl lg:text-[28px] lg:leading-tight">
                明星选片典藏库
              </h1>
              <span className="font-serif text-sm italic text-[var(--text-secondary)] sm:text-base">
                Celebrity Closet Picks &amp; Top 10 Lists
              </span>
            </div>
            <p className="mt-1.5 text-xs leading-relaxed text-[var(--text-muted)] sm:text-[13px]">
              浏览 Criterion 官方影人选片清单，拉出实体 3D 书脊，点击检视官方海报与 Scanavo 典藏碟盒。
            </p>
          </div>
        </div>

        {/* Right Live Catalog Metrics & Archive Context */}
        <div
          data-testid="collection-stats"
          className="flex flex-col items-start gap-2 lg:items-end"
        >
          <div className="flex flex-wrap items-center divide-x divide-[var(--border-hairline)] rounded-lg border border-[var(--border-hairline)] bg-[var(--bg-surface)]/90 shadow-[var(--shadow-card)]">
            <div className="px-3.5 py-2 sm:px-4">
              <div className="cc-tabular text-base font-semibold leading-none text-[var(--text-primary)] sm:text-lg">
                {totalLists}
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-muted)]">
                份影人片单
              </div>
            </div>

            <div className="px-3.5 py-2 sm:px-4">
              <div className="cc-tabular text-base font-semibold leading-none text-[var(--text-primary)] sm:text-lg">
                {totalFilms}
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-muted)]">
                部典藏碟片
              </div>
            </div>

            <div className="px-3.5 py-2 sm:px-4">
              <div className="cc-tabular text-base font-semibold leading-none text-[var(--text-primary)] sm:text-lg">
                {totalPicks}
              </div>
              <div className="mt-1 text-[11px] text-[var(--text-muted)]">
                次官方推荐
              </div>
            </div>
          </div>

          <p className="cc-tabular text-[11px] text-[var(--text-muted)]">
            收录自 Criterion 官方片库（全站{' '}
            <span className="text-[var(--text-secondary)]">
              {archiveMetadata.totalOfficialClosetPicks}+
            </span>{' '}
            Closet Picks ·{' '}
            <span className="text-[var(--text-secondary)]">
              {archiveMetadata.totalOfficialTop10Lists}
            </span>{' '}
            Top 10 Lists）
          </p>
        </div>
      </div>
    </header>
  );
}
