import { readCompressedImage } from '../../services/narration/browserMedia';

/**
 * DKAB LGS Deneme video page: the commission's green LGS frame (from its PowerPoint template),
 * with a plain question picture placed top-left inside it. Only the deneme number changes.
 * Pictures that already carry the frame are left as they are.
 */
export const LGS_CATEGORY_ID = 'dkab-lgs-deneme';
export const LGS_SIZE = { width: 1920, height: 1080 };
/** Where the question goes: top-left of the inner frame, about half the page wide (as in the template video). */
export const LGS_QUESTION_BOX = { x: 110, y: 96, width: 900, height: 920 };

type Pixels = { data: ArrayLike<number>; width: number; height: number };
type Box = { x: number; y: number; width: number; height: number };

/** The deneme number from the collection name ("LGS 3. Deneme" → "3"); empty when it has none. */
export function denemeNumber(examName?: string): string {
  return examName?.match(/\d+/)?.[0] || '';
}

const dark = (d: ArrayLike<number>, i: number) => d[i + 3] > 0 && Math.min(d[i], d[i + 1], d[i + 2]) < 235;
const frameGreen = (d: ArrayLike<number>, i: number) => d[i + 1] > d[i] + 35 && d[i + 1] > d[i + 2] + 10 && d[i + 1] < 170;

/** True when the picture is already a framed LGS page (dark green "LGS" tab top-left). */
export function hasLgsFrame({ data, width, height }: Pixels): boolean {
  if (Math.abs(width / height - 16 / 9) > .12) return false;
  const y = Math.round(height * .036);
  const greens = [.005, .012, .055, .1].filter(fx => frameGreen(data, (y * width + Math.round(width * fx)) * 4));
  return greens.length >= 3;
}

/** The inked part of the picture (white page margins cut off), with a few pixels to spare. */
export function inkBox({ data, width, height }: Pixels, pad = 6): Box {
  let x0 = width, y0 = height, x1 = -1, y1 = -1;
  for (let y = 0; y < height; y++) {
    for (let x = 0; x < width; x++) {
      if (!dark(data, (y * width + x) * 4)) continue;
      if (x < x0) x0 = x; if (x > x1) x1 = x;
      if (y < y0) y0 = y; if (y > y1) y1 = y;
    }
  }
  if (x1 < 0) return { x: 0, y: 0, width, height };
  x0 = Math.max(0, x0 - pad); y0 = Math.max(0, y0 - pad);
  x1 = Math.min(width - 1, x1 + pad); y1 = Math.min(height - 1, y1 + pad);
  return { x: x0, y: y0, width: x1 - x0 + 1, height: y1 - y0 + 1 };
}

/** Where a question of this size is drawn: as big as fits the box (at most twice its size), pinned top-left. */
export function lgsQuestionRect(width: number, height: number): Box {
  const box = LGS_QUESTION_BOX;
  const s = Math.min(box.width / width, box.height / height, 2);
  return { x: box.x, y: box.y, width: Math.round(width * s), height: Math.round(height * s) };
}

// The template's frame, in its own units (960 × 552, placed 24 px up on a 1920 × 1080 page).
const UNIT = 2, SHIFT = -24;
const PATHS: { d: string; fill?: string; stroke?: string; width?: number; dash?: boolean; shadow?: boolean }[] = [
  { d: 'M136.4 12 823.61 12 823.61 19.13C823.61 32.02 813.14 42.49 800.25 42.49L159.76 42.49C146.87 42.49 136.4 32.02 136.4 19.13Z', fill: '#94CAA0' },
  { d: 'M847.25 19 960.24 19 960.24 42.49 847.25 42.49C839.86 42.49 833.86 37.23 833.86 30.75 833.86 24.26 839.85 19.01 847.25 19.01Z', fill: '#2E784D' },
  { d: 'M955.85 19.8 847.71 19.8C840.82 19.8 835.24 24.7 835.24 30.74 835.24 36.78 840.82 41.68 847.71 41.68L956.44 41.68', stroke: '#FFFFFF', width: .5, dash: true },
  { d: 'M112.99 19 0 19 0 42.49 112.99 42.49C120.38 42.49 126.38 37.23 126.38 30.75 126.38 24.26 120.39 19.01 112.99 19.01Z', fill: '#2E784D' },
  { d: 'M4.38 19.8 112.52 19.8C119.41 19.8 124.99 24.7 124.99 30.74 124.99 36.78 119.41 41.68 112.52 41.68L4.38 41.68', stroke: '#FFFFFF', width: .5, dash: true },
  { d: 'M954.46 55.75 954.46 528.13C954.46 538.23 946.27 546.42 936.17 546.42L27.03 546.42C14.93 546.42 5.13 536.61 5.13 524.52L5.13 55.75', stroke: '#94CAA0', width: 3 },
  { d: 'M15.17 70.73 15.17 522.04C15.17 530.32 21.88 537.02 30.15 537.02L929.85 537.02C938.13 537.02 944.83 530.31 944.83 522.04L944.83 70.73', stroke: '#94CAA0', width: 7 },
  { d: 'M249.97 12 710.51 12 710.51 16.64C710.51 29.53 700.04 40 687.15 40L273.33 40C260.44 40 249.97 29.53 249.97 16.64Z', fill: '#2E784D', shadow: true },
];
const FONT = "Manrope, 'Segoe UI', Arial, sans-serif";

function text(ctx: CanvasRenderingContext2D, value: string, x: number, y: number, size: number, spacing: number, align: CanvasTextAlign) {
  ctx.font = `700 ${size}px ${FONT}`;
  ctx.textAlign = align; ctx.textBaseline = 'alphabetic'; ctx.fillStyle = '#FFFFFF';
  (ctx as CanvasRenderingContext2D & { letterSpacing?: string }).letterSpacing = `${spacing}px`;
  ctx.fillText(value, x, y);
}

/** Paints the empty LGS page (white, green frame, titles and the deneme number) on a 1920 × 1080 canvas. */
export function drawLgsFrame(ctx: CanvasRenderingContext2D, number: string) {
  ctx.save();
  ctx.fillStyle = '#FFFFFF'; ctx.fillRect(0, 0, LGS_SIZE.width, LGS_SIZE.height);
  ctx.translate(0, SHIFT); ctx.scale(UNIT, UNIT);
  ctx.lineCap = 'round'; ctx.lineJoin = 'round';
  for (const p of PATHS) {
    const path = new Path2D(p.d);
    ctx.save();
    if (p.shadow) { ctx.shadowColor = 'rgba(0,0,0,.6)'; ctx.shadowBlur = 10; ctx.shadowOffsetX = 8; ctx.shadowOffsetY = 6; }
    if (p.fill) { ctx.fillStyle = p.fill; ctx.fill(path); }
    if (p.stroke) { ctx.strokeStyle = p.stroke; ctx.lineWidth = p.width || 1; if (p.dash) ctx.setLineDash([1.99, 1.99]); ctx.stroke(path); }
    ctx.restore();
  }
  ctx.restore();
  text(ctx, 'LGS', 74, 52, 42, 12, 'left');
  text(ctx, 'DİN KÜLTÜRÜ VE AHLAK BİLGİSİ', 966, 45, 46, 4.6, 'center');
  text(ctx, number ? `${number}. DENEME` : 'DENEME', 1808, 52, 38, 1, 'center');
}

/**
 * A plain question picture laid out on the LGS page, as a data URL; `null` when the picture
 * already carries the frame (it is then used as it is).
 */
export async function layOutLgsQuestion(file: Blob, examName?: string): Promise<string | null> {
  const bitmap = await createImageBitmap(file);
  try {
    const probe = document.createElement('canvas');
    probe.width = bitmap.width; probe.height = bitmap.height;
    const pctx = probe.getContext('2d', { willReadFrequently: true });
    if (!pctx) return null;
    pctx.fillStyle = '#FFFFFF'; pctx.fillRect(0, 0, probe.width, probe.height);
    pctx.drawImage(bitmap, 0, 0);
    const pixels = pctx.getImageData(0, 0, probe.width, probe.height);
    if (hasLgsFrame(pixels)) return null;
    const ink = inkBox(pixels);
    const canvas = document.createElement('canvas');
    canvas.width = LGS_SIZE.width; canvas.height = LGS_SIZE.height;
    const ctx = canvas.getContext('2d');
    if (!ctx) return null;
    await document.fonts?.load(`700 44px ${FONT}`, 'DİN KÜLTÜRÜ').catch(() => undefined);
    drawLgsFrame(ctx, denemeNumber(examName));
    const at = lgsQuestionRect(ink.width, ink.height);
    ctx.imageSmoothingQuality = 'high';
    ctx.drawImage(probe, ink.x, ink.y, ink.width, ink.height, at.x, at.y, at.width, at.height);
    const webp = canvas.toDataURL('image/webp', 0.92);
    return webp.startsWith('data:image/webp') ? webp : canvas.toDataURL('image/png');
  } finally {
    bitmap.close();
  }
}

/** A question picture as stored with the project: on the LGS page for DKAB LGS Deneme, otherwise as uploaded. */
export async function readQuestionImage(file: Blob, category?: string, examName?: string): Promise<string> {
  if (category === LGS_CATEGORY_ID && /^image\/(png|jpeg|webp|bmp)$/.test(file.type)) {
    try {
      const page = await layOutLgsQuestion(file, examName);
      if (page) return page;
    } catch { /* falls back to the picture as uploaded */ }
  }
  return readCompressedImage(file);
}
