import type { CriterionFilm } from '../../types/criterion';
import { getReadableTextColor } from '../../utils/colorContrast';
import { CriterionLogoC } from '../common/CriterionLogoC';

export interface OpticalDiscProps {
  film: CriterionFilm;
  isSpinning: boolean;
  onToggleSpin: () => void;
}

function getDiscSpineBadge(film: CriterionFilm): string {
  if (film.spineNumber !== null) {
    return `#${film.spineNumber}`;
  }
  if (film.kind === 'eclipse') {
    return 'ECLIPSE';
  }
  if (film.kind === 'boxset') {
    return 'BOX SET';
  }
  return 'CC';
}

export function OpticalDisc({
  film,
  isSpinning,
  onToggleSpin,
}: OpticalDiscProps) {
  const labelInk = getReadableTextColor(film.spineColor, film.spineTextColor);
  const badge = getDiscSpineBadge(film);
  const accentColor = film.spineAccentColor || 'rgba(255, 255, 255, 0.28)';

  return (
    <button
      type="button"
      data-testid="case-optical-disc"
      data-spinning={isSpinning ? 'true' : 'false'}
      aria-pressed={isSpinning}
      aria-label={
        isSpinning
          ? `停止旋转碟片 ${film.title} — Stop spinning optical disc`
          : `点击旋转碟片 ${film.title} — Spin optical disc`
      }
      onClick={onToggleSpin}
      className="optical-disc-btn"
    >
      <span
        className="optical-disc-platter"
        style={{
          backgroundColor: film.spineColor,
          backgroundImage:
            'radial-gradient(circle at 30% 24%, rgba(255, 255, 255, 0.14) 0%, rgba(0, 0, 0, 0) 48%, rgba(0, 0, 0, 0.28) 100%)',
          color: labelInk,
        }}
      >
        <span className="optical-disc-iridescence" aria-hidden="true" />

        {/* Subtle silkscreened inner decorative ring */}
        <span
          aria-hidden="true"
          className="pointer-events-none absolute inset-2.5 rounded-full border"
          style={{ borderColor: accentColor, opacity: 0.45 }}
        />

        {/* Upper silkscreen arc */}
        <span className="relative z-10 flex flex-col items-center gap-0.5 text-center">
          <CriterionLogoC size={18} />
          <span className="text-[6.5px] font-bold tracking-[0.18em] uppercase opacity-85">
            THE CRITERION COLLECTION
          </span>
        </span>

        {/* Center clear clamping ring & spindle hole */}
        <span className="optical-disc-ring" aria-hidden="true" />
        <span className="optical-disc-hole" aria-hidden="true" />

        {/* Lower silkscreen arc */}
        <span className="relative z-10 flex max-w-[144px] flex-col items-center gap-0.5 text-center">
          <span className="line-clamp-2 text-[9px] font-bold tracking-[0.04em] uppercase leading-tight">
            {film.title}
          </span>
          <span className="cc-tabular text-[7px] font-semibold tracking-[0.1em] uppercase opacity-80">
            {badge} · {film.primaryFormat}
          </span>
        </span>
      </span>
    </button>
  );
}
