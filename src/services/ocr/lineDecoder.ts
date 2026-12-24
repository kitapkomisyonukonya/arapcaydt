/**
 * What the line reader's network gives back, made into words. The network looks at a printed line in
 * steps of eight pixels and says for each step which letter it sees (or none); words are where it saw
 * a space, and their edges are the blanks in the print itself.
 */

/** What the network reads, in the order of its outputs; the first output is "nothing here". */
export const LETTERS = ' 0123456789ABCDEFGHIJKLMNOPQRSTUVWXYZabcdefghijklmnopqrstuvwxyzءآأؤإئابةتثجحخدذرزسشصضطظعغفقكلمنهوىي';
/** A line's height as the network sees it, and how much wider than printed it is drawn (its letters are thin). */
export const LINE_HEIGHT = 48;
export const LINE_STRETCH = 1.6;
const STEP = 8;
/** Darker than this is print, also where thin strokes are drawn small. */
const INK = 170;
/** A blank at least this wide (in the network's pixels) can part two words. */
const WORD_GAP = 7;
const ARABIC = /[\u0621-\u064A]/;

/** `left` and `right` are in pixels of the drawn line. */
export interface LineWord { text: string; confidence: number; left: number; right: number }

/** Printed left to right as seen; Arabic words are turned around, numbers and Latin in them stay as they are. */
const asWritten = (seen: string) => ARABIC.test(seen) ? (seen.match(/[0-9A-Za-z]+|./g) || []).reverse().join('') : seen;

/** `chances`: steps × (letters + 1); `gray`: the drawn line's pixels, LINE_HEIGHT rows of `width`. */
export function lineWords(chances: Float32Array, gray: Uint8ClampedArray, width: number): LineWord[] {
  const kinds = LETTERS.length + 1, steps = Math.floor(chances.length / kinds);
  const seen: { text: string; chance: number; first: number; last: number }[] = [];
  let word: typeof seen[number] | null = null, before = 0;
  for (let t = 0; t < steps; t++) {
    let best = 0;
    for (let k = 1; k < kinds; k++) if (chances[t * kinds + k] > chances[t * kinds + best]) best = k;
    if (best && best !== before) {
      const letter = LETTERS[best - 1], chance = chances[t * kinds + best], at = (t + .5) * STEP;
      if (letter === ' ') word = null;
      else if (!word) seen.push(word = { text: letter, chance, first: at, last: at });
      else { word.text += letter; word.chance = Math.min(word.chance, chance); word.last = at; }
    }
    before = best;
  }
  if (!seen.length) return [];

  // Blank columns between prints; the narrow ones are inside words.
  const ink = Array.from({ length: width }, (_, x) => { for (let y = 0; y < LINE_HEIGHT; y++) if (gray[y * width + x] < INK) return true; return false; });
  const blanks: [number, number][] = [];
  for (let x = 0, from = 0; x <= width; x++) if (x === width || ink[x]) { if (x > from) blanks.push([from, x]); from = x + 1; }
  const wide = ([a, b]: [number, number]) => b - a >= WORD_GAP || a === 0 || b === width;
  return seen.map((w, k) => {
    // Its print ends at the first blank after its last letter; a dotted gap ("----") before the next word stays out.
    // Letters are seen a little early or late, so the blank may start just before the letter's place.
    const next = seen[k + 1]?.first ?? width, previous = seen[k - 1]?.last ?? 0;
    const after = blanks.filter(b => b[1] > w.last && b[0] < next + STEP && (b[0] + b[1]) / 2 > w.last - STEP);
    const ahead = blanks.filter(b => b[0] < w.first && b[1] > previous - STEP && (b[0] + b[1]) / 2 < w.first + STEP);
    const widest = (list: [number, number][]) => list.reduce<[number, number] | undefined>((best, b) => !best || b[1] - b[0] > best[1] - best[0] ? b : best, undefined);
    const right = (after.find(wide) ?? widest(after))?.[0] ?? Math.min(next, w.last + STEP);
    const left = ([...ahead].reverse().find(wide) ?? widest(ahead))?.[1] ?? Math.max(previous, w.first - STEP);
    return { text: asWritten(w.text), confidence: Math.round(w.chance * 100), left: Math.min(left, w.first), right: Math.max(right, w.last) };
  });
}
