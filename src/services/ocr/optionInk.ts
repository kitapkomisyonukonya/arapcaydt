import type { AnnotationRegion } from '../../types';

/** A picture as luminance (0 black – 255 white), row by row. */
export interface GrayImage { data: Uint8ClampedArray; width: number; height: number }

/** Darker than this is print (black text, and the red text of a highlighted answer; not its pink box). */
const INK = 130;
/** A blank wider than this ends the option's text: words sit closer, the answer tick and a panel beside it further. */
const GAP = .018;
/** Words the reading put in the box may stand this far apart (justified lines, options set as a table); a panel beside the options is further. */
const WIDE = .09;
/** How far after its label an option's text may start. */
const LEAD = .06;

/**
 * Options stacked one per row: each box takes the print of its label's line (and of the lines
 * wrapped under its text), right to where that print ends.
 * The reading often misses short Arabic options (the box is then only "A)") or reads only part of a
 * line, and a solution panel on the same row can be read into a box; the print itself shows where
 * the option's text ends.
 */
export function fitOptionsToInk(regions: AnnotationRegion[], image: GrayImage, words: { x: number; y: number; width: number; height: number }[] = []) {
  const options = regions.filter(r => /^option-[a-e]$/.test(r.id) && r.markerAnchor);
  if (options.length < 3) return;
  const labelX = (r: AnnotationRegion) => r.x + r.markerAnchor!.x * r.width;
  const xs = options.map(labelX);
  if (Math.max(...xs) - Math.min(...xs) > .05) return;
  const { data, width, height } = image;
  for (const option of options) {
    const half = Math.min(option.height / 2, .025);
    const anchorX = labelX(option), anchorY = option.y + option.markerAnchor!.y * option.height;
    // Past the label ("A)"), which a short word may touch.
    const start = Math.floor((anchorX + .045) * width);
    const inkAt = (x: number, y0: number, y1: number) => { for (let y = y0; y < y1; y++) if (data[y * width + x] < INK) return true; return false; };
    const bottomLimit = Math.ceil((option.y + option.height) * height);
    // A wrapped line is looked at only down to the box's bottom: below it is the next option.
    const lineEnd = (cy: number, clip = false, apart = GAP) => {
      const y0 = Math.max(0, Math.floor((cy - half) * height));
      const y1 = Math.min(height, Math.ceil((cy + half) * height), clip ? Math.max(bottomLimit, y0 + 1) : height);
      let last = -1, gap = 0;
      for (let x = start; x < width; x++) {
        if (inkAt(x, y0, y1)) { last = x; gap = 0; continue; }
        if (++gap > (last < 0 ? LEAD : apart) * width) break;
      }
      return last;
    };
    let first = lineEnd(anchorY);
    if (first < 0) continue;
    // Words read further along the line stay in (justified lines, options set as a table), unless a
    // wide blank parts them from the option (a panel beside the options).
    const wide = (lineEnd(anchorY, false, WIDE) + 1) / width;
    for (const w of words) {
      const right = w.x + w.width;
      if (Math.abs(w.y + w.height / 2 - anchorY) < half && w.x > anchorX + .03 && right <= wide + .005 && right <= option.x + option.width + .005)
        first = Math.max(first, Math.min(width - 1, Math.floor(right * width)));
    }
    const left = Math.max(0, Math.floor(anchorX * width));
    const rowInk = (y: number, to: number) => { for (let x = left; x <= to; x++) if (data[y * width + x] < INK) return true; return false; };
    const bandTop = Math.max(0, Math.floor((anchorY - half) * height)), bandBottom = Math.min(height, Math.ceil((anchorY + half) * height));
    let top = height, bottom = 0;
    for (let y = bandTop; y < bandBottom; y++) if (rowInk(y, first)) { top = Math.min(top, y); bottom = y + 1; }
    // A wrapped line sits under the text (Turkish from its start, Arabic up to its end); print further
    // along the row (a solution panel beside the options) is not the option's.
    // (A line, not the tips of the next option's marks peeking into the box.)
    let rows = 0;
    for (let y = Math.max(bandBottom, Math.ceil(bottom + .012 * height)); y < Math.min(height, bottomLimit); y++) {
      for (let x = start; x <= first; x++) if (data[y * width + x] < INK) { rows++; break; }
    }
    // A small print's line can be thinner than that; the reading still has its words under the text.
    const wrapped = rows > .025 * height || words.some(w => w.y + w.height / 2 > bandBottom / height
      && w.y + w.height / 2 < option.y + option.height && w.x < (first + 1) / width && w.x + w.width > anchorX + .03);
    let last = first;
    if (wrapped) {
      // Several lines: the box keeps its lines and reaches the longest one.
      for (let cy = anchorY + half * 2; cy - half < option.y + option.height; cy += half * 2) last = Math.max(last, lineEnd(cy, true));
      top = Math.min(top, Math.floor(option.y * height));
      bottom = Math.max(bottom, bottomLimit);
      option.x = Math.max(0, Math.min(option.x, anchorX - .007));
      option.y = top / height;
      option.width = Math.max(option.x + option.width, Math.min(1, (last + 1) / width + .007)) - option.x;
      option.height = Math.min(1, bottom / height) - option.y;
    } else {
      // One line: the box is its print.
      option.x = Math.max(0, Math.min(option.x, anchorX - .007));
      option.y = Math.max(0, top / height - .006);
      option.width = Math.min(1, (last + 1) / width + .007) - option.x;
      option.height = Math.min(1, bottom / height + .006) - option.y;
    }
    option.markerAnchor = { x: (anchorX - option.x) / option.width, y: Math.min(1, (anchorY - option.y) / option.height) };
  }
}
