import type { AnnotationRegion } from '../../types';
import type { OCRResult, OCRWord } from './ocrTypes';

/**
 * The commission's ready slide ("ARAPÇA – YDT": red header, instruction in a black frame, the
 * question's sentence under it, options A–E one under the other, a "ÇÖZÜM" box beside them and a
 * "DOĞRU CEVAP" badge). Nearly every question is made on it, always with the same print, so where
 * things are is read from the picture itself: no letter has to be recognized for it.
 */

/** A picture as RGBA pixels, row by row. */
export interface ColorImage { data: Uint8ClampedArray; width: number; height: number }
export interface SlideBox { x: number; y: number; width: number; height: number }
/** `lines` are the text's printed lines (none when only the letter is there). */
export interface SlideOption { letter: 'A' | 'B' | 'C' | 'D' | 'E'; label: SlideBox; lines: SlideBox[]; box: SlideBox; highlighted: boolean }
export interface ReadySlide {
  /** Found on one of the other question pages (see questionPage), whose sizes differ. */
  page?: true;
  /** The instruction's printed lines (inside the black frame) and the frame. */
  instruction: SlideBox[]; frame: SlideBox;
  /** The printed lines between the instruction and the options, top to bottom. */
  stem: SlideBox[];
  options: SlideOption[];
  /** The printed lines of a passage in its own column. */
  passage?: SlideBox[];
  /** The "ÇÖZÜM" box beside the options. */
  panel?: SlideBox;
}

/** The picture is looked at in this size. */
export const SLIDE_WIDTH = 1200;

/** Runs of true, joined over gaps up to `gap`: [start, end). */
function runs(size: number, on: (k: number) => boolean, gap = 0): [number, number][] {
  const out: [number, number][] = [];
  for (let k = 0; k < size; k++) {
    if (!on(k)) continue;
    const last = out[out.length - 1];
    if (last && k - last[1] <= gap) last[1] = k + 1; else out.push([k, k + 1]);
  }
  return out;
}

export function readReadySlide(image: ColorImage): ReadySlide | null {
  const { data, width: W, height: H } = image;
  if (W !== SLIDE_WIDTH || Math.abs(H / W - 9 / 16) > .01) return null;
  const at = (x: number, y: number) => (y * W + x) * 4;
  const isHeader = (x: number, y: number) => { const i = at(x, y); return data[i] > 80 && data[i] < 150 && data[i + 1] < 45 && data[i + 2] < 50; };
  const isPink = (x: number, y: number) => { const i = at(x, y); return data[i] > 215 && data[i + 1] > 80 && data[i + 1] < 130 && data[i + 2] > 80 && data[i + 2] < 135; };
  const isInk = (x: number, y: number) => { const i = at(x, y); return data[i] * 299 + data[i + 1] * 587 + data[i + 2] * 114 < 130000; };
  const share = (x0: number, x1: number, y: number, on: (x: number, y: number) => boolean) => { let n = 0; for (let x = x0; x < x1; x++) if (on(x, y)) n++; return n / (x1 - x0); };

  // The red header at the right of the logo, and the footer.
  const px = (v: number) => Math.round(v * W), py = (v: number) => Math.round(v * H);
  if (share(px(.75), px(.98), py(.06), isHeader) < .8 || share(px(.45), px(.85), py(.96), isHeader) < .7) return null;

  // The slide's white page.
  const top = py(.155), bottom = py(.93), left = px(.05), right = px(.955);
  const rowInk = (y: number, x0: number, x1: number) => { for (let x = x0; x < x1; x++) if (isInk(x, y)) return true; return false; };
  const rowsInk = (y0: number, y1: number, x0: number, x1: number) => { for (let y = Math.round(y0); y < y1; y++) if (rowInk(y, x0, x1)) return true; return false; };
  const colInk = (x: number, y0: number, y1: number) => { for (let y = y0; y < y1; y++) if (isInk(x, y)) return true; return false; };
  const box = (x0: number, y0: number, x1: number, y1: number): SlideBox => ({ x: x0 / W, y: y0 / H, width: (x1 - x0) / W, height: (y1 - y0) / H });
  /** The print inside a rectangle, tight. */
  const printIn = (x0: number, y0: number, x1: number, y1: number): [number, number, number, number] | null => {
    let a = x1, b = y1, c = -1, d = -1;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (isInk(x, y)) { if (x < a) a = x; if (x > c) c = x; if (y < b) b = y; if (y > d) d = y; }
    return c < 0 ? null : [a, b, c + 1, d + 1];
  };

  // The instruction's frame: two long black lines starting at the same place.
  const frameX = px(.0575);
  const lines = runs(py(.55) - top, k => share(frameX + 2, frameX + px(.1), top + k, isInk) > .97, 1).map(([a, b]) => [top + a, top + b]);
  if (lines.length < 2 || lines[0][1] - lines[0][0] > 6 || lines[1][1] - lines[1][0] > 6) return null;
  const frameTop = lines[0][0], frameBottom = lines[1][1];
  let frameRight = frameX; while (frameRight < right && isInk(frameRight + 2, frameTop + 1)) frameRight++;
  frameRight += 2;
  const inner = [frameX + 8, lines[0][1] + 2, frameRight - 6, lines[1][0] - 2] as const;
  const instruction = printLines(inner[1], inner[3], y => rowInk(y, inner[0], inner[2]))
    .map(([a, b]) => printIn(inner[0], a, inner[2], b)).filter(b => b !== null).map(b => box(...b));

  // The "ÇÖZÜM" box: its pink band (the badge is higher and slanted), then its pink frame.
  let panel: [number, number, number, number] | undefined;
  for (let y = frameBottom; y < bottom - 20 && !panel; y++) {
    const band = runs(right + 4 - px(.45), k => isPink(px(.45) + k, y), 60).find(([a, b]) => b - a > px(.15));
    if (!band || share(px(.45) + band[0], px(.45) + band[1], y + 3, isPink) < .8) continue;
    const x0 = px(.45) + band[0], x1 = px(.45) + band[1];
    // Its thin pink frame closes it.
    const isFrame = (x: number, yy: number) => { const i = at(x, yy); return data[i] > 205 && data[i + 1] > 90 && data[i + 1] < 215 && data[i] - data[i + 1] > 25; };
    let y1 = y + 40; while (y1 < bottom && share(x0 + 12, x1 - 12, y1, isFrame) < .9) y1++;
    panel = [x0 - 3, y, x1 + 3, Math.min(bottom, y1 + 2)];
  }

  // The option letters: five prints in one narrow column, each followed by a blank. The answer's
  // row has a dark bar at its left, outside the column.
  const labelX = px(.0675), labelEnd = px(.0905), textX = px(.101);
  const labels = runs(bottom - frameBottom - 4, k => rowInk(frameBottom + 4 + k, labelX - 2, labelEnd), 2)
    .map(([a, b]) => [frameBottom + 4 + a, frameBottom + 4 + b] as [number, number])
    .filter(([a, b]) => {
      if (b - a < 20 || b - a > 34) return false;
      const print = printIn(labelX - 4, a, labelEnd + 4, b)!;
      if (Math.abs(print[0] - labelX) > 3 || print[2] - print[0] < 18 || print[2] - print[0] > 32) return false;
      for (let x = labelEnd + 1; x < textX; x++) if (colInk(x, a, b)) return false;
      return true;
    });
  if (labels.length !== 5) return null;

  // An option of n lines takes 60 + 50(n - 1) rows with its letter in the middle, one after the other.
  // The first one's lines give all the others'; a line runs through the letter's middle when n is odd.
  const middles = labels.map(([a, b]) => (a + b) / 2);
  const heights = [1, 2, 3, 4].map(first => {
    const lines = [first];
    for (let k = 0; k < 4; k++) {
      const next = (middles[k + 1] - middles[k] - 10 - 25 * lines[k]) / 25;
      if (next < .7 || Math.abs(next - Math.round(next)) > .3) return null;
      lines.push(Math.round(next));
    }
    const fits = lines.filter((v, k) => rowsInk(middles[k] - 4, middles[k] + 4, textX, px(.4)) === (v % 2 === 1)).length;
    return { lines, fits };
  }).filter(h => h !== null).sort((a, b) => b.fits - a.fits)[0];
  if (!heights) return null;

  const options = labels.map(([a, b], k): SlideOption => {
    const middle = middles[k], n = heights.lines[k], half = 5 + 25 * n;
    const y0 = Math.max(frameBottom + 4, Math.round(middle - half)), y1 = Math.min(bottom, Math.round(middle + half));
    const highlighted = share(frameX, frameX + 5, Math.round(middle), isHeader) > .6;
    let limit = right;
    // Beside the "ÇÖZÜM" box the option ends before it; the answer's row ends with its pink ground (a tick follows).
    if (panel && panel[1] < y1 && panel[3] > y0) limit = Math.min(limit, panel[0] - 4);
    if (highlighted) {
      const isGround = (x: number) => [half - 8, half - 6].flatMap(d => [-d, d]).filter(d => { const i = at(x, Math.round(middle + d)); return data[i] > 246 && Math.abs(data[i + 1] - 233) < 6 && Math.abs(data[i + 2] - 235) < 6; }).length >= 2;
      const ground = runs(limit - labelX, k => isGround(labelX + k), 30)[0];
      if (ground) limit = Math.max(textX + 4, Math.min(limit, labelX + ground[1]));
    }
    const lines = Array.from({ length: n }, (_, j) => middle + 50 * (j - (n - 1) / 2)).map((centre): [number, number, number, number] | null => {
      // The print at the letters' height says how far a line goes; the next line's harakat may peek in.
      const core = printIn(textX, Math.max(y0, Math.round(centre - 14)), limit, Math.min(y1, Math.round(centre + 16)));
      if (!core) return null;
      const l0 = Math.max(y0, Math.round(centre - 30)), l1 = Math.min(y1, Math.round(centre + 30));
      const own = runs(l1 - l0, dy => rowInk(l0 + dy, core[0], core[2]), 5).filter(([p, q]) => l0 + p < centre + 14 && l0 + q > centre - 14);
      return [core[0], l0 + own[0][0], core[2], l0 + own[own.length - 1][1]];
    }).filter(l => l !== null);
    const label = printIn(labelX - 4, a, labelEnd + 4, b)!;
    const all = [label, ...lines];
    return { letter: 'ABCDE'[k] as SlideOption['letter'], label: box(...label), highlighted, lines: lines.map(l => box(...l)),
      box: box(Math.min(...all.map(l => l[0])), Math.min(...all.map(l => l[1])), Math.max(...all.map(l => l[2])), Math.max(...all.map(l => l[3]))) };
  });

  // The question's text: the printed lines between the frame and the first option (the answer's dark bar can start higher than its print).
  let bar = Math.round(middles[0]); while (bar > frameBottom && share(frameX, frameX + 5, bar, isHeader) > .6) bar--;
  const firstTop = Math.min(bar - 2, Math.round(middles[0] - 3 - 25 * heights.lines[0]));
  const stem = printLines(frameBottom + 6, firstTop, y => rowInk(y, left, right))
    .map(([a, b]) => printIn(left, a, right, b)).filter(b => b !== null).map(b => box(...b));
  return { instruction, frame: box(frameX, frameTop, frameRight, frameBottom), stem, options,
    ...(panel ? { panel: box(...panel) } : {}) };

  /** Printed lines: rows of print; dots and harakat printed apart belong to the nearest line. */
  function printLines(y0: number, y1: number, on: (y: number) => boolean): [number, number][] {
    const all = runs(y1 - y0, k => on(y0 + k)).map(([a, b]) => [y0 + a, y0 + b] as [number, number]);
    const tall = all.filter(([a, b]) => b - a >= 14);
    if (!tall.length) return [];
    for (const [a, b] of all) {
      if (b - a >= 14) continue;
      const near = tall.reduce((best, t) => distance(t, a, b) < distance(best, a, b) ? t : best);
      if (distance(near, a, b) > 14) continue;
      near[0] = Math.min(near[0], a); near[1] = Math.max(near[1], b);
    }
    return tall;
  }
  function distance(line: [number, number], a: number, b: number) { return Math.max(0, line[0] - b, a - line[1]); }
}

const grow = (b: SlideBox, dx: number, dy: number): SlideBox => {
  const x = Math.max(0, b.x - dx), y = Math.max(0, b.y - dy);
  return { x, y, width: Math.min(1, b.x + b.width + dx) - x, height: Math.min(1, b.y + b.height + dy) - y };
};
const holds = (b: SlideBox, w: SlideBox) => {
  const x = w.x + w.width / 2, y = w.y + w.height / 2;
  return x >= b.x && x <= b.x + b.width && y >= b.y && y <= b.y + b.height;
};

/** Where the question's own text is printed: not the "ÇÖZÜM" box, the badge, the header or the footer. */
export const slideText = (slide: ReadySlide): SlideBox[] =>
  [...slide.instruction, ...slide.stem, ...(slide.passage || []), ...slide.options.flatMap(o => [o.label, ...o.lines])].map(b => grow(b, .005, .006));

/** The question's own lines and its passage's, in reading order, as drawn under them. */
export const slideSentenceLines = (slide: ReadySlide): SlideBox[] => [...slide.stem, ...(slide.passage || [])].map(b => grow(b, .005, .004));

/** A reading of the slide, only its own text; the option letters are where the slide has them. */
export function readingOnSlide(ocr: OCRResult, slide: ReadySlide): OCRResult {
  const text = slideText(slide), stem = slideSentenceLines(slide);
  const words = ocr.words.filter(w => text.some(b => holds(b, w)));
  return { ...ocr, words, arabicStemWords: ocr.arabicStemWords?.filter(w => stem.some(b => holds(b, w))), optionMarkers: slideLabels(slide, ocr) };
}

/** The slide's option letters as words read on the picture. */
export function slideLabels(slide: ReadySlide, { imageWidth, imageHeight }: Pick<OCRResult, 'imageWidth' | 'imageHeight'>): OCRWord[] {
  return slide.options.map(o => ({ text: `${o.letter})`, confidence: 99, ...o.label,
    pixelX: o.label.x * imageWidth, pixelY: o.label.y * imageHeight, pixelWidth: o.label.width * imageWidth, pixelHeight: o.label.height * imageHeight }));
}

/** The option boxes and the question's text, where the slide has them. */
export function placeOnSlide(regions: AnnotationRegion[], slide: ReadySlide, words: OCRWord[]) {
  const put = (region: AnnotationRegion) => {
    const at = regions.findIndex(r => r.id === region.id);
    if (at >= 0) regions[at] = region; else regions.push(region);
  };
  const content = (boxes: SlideBox[]) => boxes.flatMap(b => words.filter(w => holds(grow(b, .005, .006), w)).sort((a, z) => a.x - z.x)).map(w => w.text).join(' ');
  if (slide.stem.length) {
    const x = Math.min(...slide.stem.map(b => b.x)), y = Math.min(...slide.stem.map(b => b.y));
    const all = { x, y, width: Math.max(...slide.stem.map(b => b.x + b.width)) - x, height: Math.max(...slide.stem.map(b => b.y + b.height)) - y };
    put({ id: 'question-root', label: 'Soru Kökü / Metin', type: 'paragraph', ...grow(all, .007, .006), content: content(slide.stem) });
  }
  for (const option of slide.options) {
    const box = grow(option.box, .007, .006), letter = option.letter.toLowerCase();
    put({ id: `option-${letter}`, label: `${option.letter} Seçeneği`, type: `option-${letter}` as AnnotationRegion['type'], ...box,
      markerAnchor: { x: (option.label.x - box.x) / box.width, y: (option.label.y + option.label.height / 2 - box.y) / box.height },
      content: `${option.letter}) ${content(option.lines)}`.trim() });
  }
}
