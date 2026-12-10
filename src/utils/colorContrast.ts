const MIN_AA_CONTRAST = 4.5;
const LIGHT_EDITORIAL = '#f5f1e8';
const DARK_EDITORIAL = '#111111';
const PURE_WHITE = '#ffffff';
const PURE_BLACK = '#000000';

interface RgbColor {
  r: number;
  g: number;
  b: number;
  normalizedHex: string;
}

function parseHex(hex: string): RgbColor | null {
  if (typeof hex !== 'string') {
    return null;
  }

  const cleaned = hex.trim().replace(/^#/, '');
  let expanded: string;

  if (/^[0-9a-fA-F]{3}$/.test(cleaned)) {
    expanded =
      cleaned[0] +
      cleaned[0] +
      cleaned[1] +
      cleaned[1] +
      cleaned[2] +
      cleaned[2];
  } else if (/^[0-9a-fA-F]{6}$/.test(cleaned)) {
    expanded = cleaned;
  } else {
    return null;
  }

  const value = parseInt(expanded, 16);
  return {
    r: (value >> 16) & 255,
    g: (value >> 8) & 255,
    b: value & 255,
    normalizedHex: `#${expanded.toLowerCase()}`,
  };
}

function channelToLinear(channel: number): number {
  const s = channel / 255;
  return s <= 0.04045 ? s / 12.92 : Math.pow((s + 0.055) / 1.055, 2.4);
}

function getRelativeLuminance(rgb: RgbColor): number {
  const r = channelToLinear(rgb.r);
  const g = channelToLinear(rgb.g);
  const b = channelToLinear(rgb.b);
  return 0.2126 * r + 0.7152 * g + 0.0722 * b;
}

export function getContrastRatio(hex1: string, hex2: string): number {
  const rgb1 = parseHex(hex1);
  const rgb2 = parseHex(hex2);

  if (!rgb1 || !rgb2) {
    return 1;
  }

  const l1 = getRelativeLuminance(rgb1);
  const l2 = getRelativeLuminance(rgb2);
  const lighter = Math.max(l1, l2);
  const darker = Math.min(l1, l2);

  return (lighter + 0.05) / (darker + 0.05);
}

export function getReadableTextColor(
  bgHex: string,
  preferredHex?: string,
): string {
  const parsedBg = parseHex(bgHex);
  if (!parsedBg) {
    return LIGHT_EDITORIAL;
  }

  if (preferredHex) {
    const parsedPreferred = parseHex(preferredHex);
    if (
      parsedPreferred &&
      getContrastRatio(parsedBg.normalizedHex, parsedPreferred.normalizedHex) >=
        MIN_AA_CONTRAST
    ) {
      return parsedPreferred.normalizedHex;
    }
  }

  const lightRatio = getContrastRatio(parsedBg.normalizedHex, LIGHT_EDITORIAL);
  const darkRatio = getContrastRatio(parsedBg.normalizedHex, DARK_EDITORIAL);

  if (Math.max(lightRatio, darkRatio) >= MIN_AA_CONTRAST) {
    return lightRatio >= darkRatio ? LIGHT_EDITORIAL : DARK_EDITORIAL;
  }

  const whiteRatio = getContrastRatio(parsedBg.normalizedHex, PURE_WHITE);
  const blackRatio = getContrastRatio(parsedBg.normalizedHex, PURE_BLACK);

  return whiteRatio >= blackRatio ? PURE_WHITE : PURE_BLACK;
}
