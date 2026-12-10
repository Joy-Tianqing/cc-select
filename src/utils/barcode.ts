export interface BarcodeBar {
  x: number;
  width: number;
}

export const BARCODE_VIEWBOX_WIDTH = 140;

const BAR_WIDTHS = [1.2, 2.0, 2.8, 3.6] as const;
const GAP_WIDTHS = [1.2, 2.0, 2.8] as const;

function fnv1a32(input: string): number {
  let hash = 2166136261;
  for (let i = 0; i < input.length; i += 1) {
    hash ^= input.charCodeAt(i);
    hash = Math.imul(hash, 16777619);
  }
  return hash >>> 0;
}

function createMulberry32(seed: number): () => number {
  let state = seed >>> 0;
  return () => {
    state = (state + 0x6d2b79f5) >>> 0;
    let t = Math.imul(state ^ (state >>> 15), 1 | state);
    t = (t + Math.imul(t ^ (t >>> 7), 61 | t)) ^ t;
    return ((t ^ (t >>> 14)) >>> 0) / 4294967296;
  };
}

function round2(n: number): number {
  return Math.round(n * 100) / 100;
}

export function generateBarcodeBars(seed: number | string): BarcodeBar[] {
  const normalizedSeed = String(seed ?? 'criterion');
  const rng = createMulberry32(fnv1a32(normalizedSeed));
  const bars: BarcodeBar[] = [];

  // Left guard bars
  bars.push({ x: 4, width: 1.5 });
  bars.push({ x: 7, width: 1.5 });

  // Left data group (between 10.5 and 64.5)
  let cursor = 10.5;
  const leftEndLimit = 64.5;
  while (cursor < leftEndLimit) {
    const barW = BAR_WIDTHS[Math.floor(rng() * BAR_WIDTHS.length)];
    const gapW = GAP_WIDTHS[Math.floor(rng() * GAP_WIDTHS.length)];
    if (cursor + barW > leftEndLimit) {
      break;
    }
    bars.push({ x: round2(cursor), width: barW });
    cursor = round2(cursor + barW + gapW);
  }

  // Center guard bars
  bars.push({ x: 67, width: 1.5 });
  bars.push({ x: 70, width: 1.5 });

  // Right data group (between 73.5 and 129.0)
  cursor = 73.5;
  const rightEndLimit = 129;
  while (cursor < rightEndLimit) {
    const barW = BAR_WIDTHS[Math.floor(rng() * BAR_WIDTHS.length)];
    const gapW = GAP_WIDTHS[Math.floor(rng() * GAP_WIDTHS.length)];
    if (cursor + barW > rightEndLimit) {
      break;
    }
    bars.push({ x: round2(cursor), width: barW });
    cursor = round2(cursor + barW + gapW);
  }

  // Right guard bars (ends at 136 <= 140)
  bars.push({ x: 131.5, width: 1.5 });
  bars.push({ x: 134.5, width: 1.5 });

  return bars;
}
