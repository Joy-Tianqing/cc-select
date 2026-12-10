export interface CriterionLogoCProps {
  className?: string;
  size?: number | string;
  title?: string;
}

/**
 * Pentagram-inspired geometric Criterion "C" emblem rendered as a filled path
 * so optical weight stays crisp from 12px mini-spines up to 48px mastheads.
 */
export function CriterionLogoC({
  className,
  size = 24,
  title,
}: CriterionLogoCProps) {
  const isDecorative = !title;

  return (
    <svg
      xmlns="http://www.w3.org/2000/svg"
      viewBox="0 0 32 32"
      width={size}
      height={size}
      fill="none"
      className={className}
      aria-hidden={isDecorative ? 'true' : undefined}
      focusable={isDecorative ? 'false' : undefined}
      role={isDecorative ? undefined : 'img'}
      aria-label={isDecorative ? undefined : title}
    >
      {title ? <title>{title}</title> : null}
      <path
        fill="currentColor"
        d="M25.62 9.48A11.6 11.6 0 1 0 25.62 22.52L22.34 19.62A7.22 7.22 0 1 1 22.34 12.38L25.62 9.48Z"
        transform="rotate(-12 16 16)"
      />
    </svg>
  );
}
