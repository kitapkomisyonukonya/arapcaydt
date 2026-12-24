import { SLIDE_WIDTH, readReadySlide, type ColorImage, type ReadySlide, type SlideBox, type SlideOption } from './readySlide';
import { imagePixels } from './templateStore';

/**
 * The commission's other question pages (a test question with its number and its instruction in a
 * black frame, on the red "ARAPÇA – YDT" slide or on the "YKS DENEMESİ" page): the options stand
 * under each other or two by two, a passage may stand in its own column. Sizes and places differ
 * from question to question, so the printed lines are found first and the question in them after.
 */

/** The picture is looked at in this size. */
export const PAGE_WIDTH = 1600;

type Rect = [x0: number, y0: number, x1: number, y1: number];
/** `head` is where an option letter printed close to its text ends, and where the text starts; `number` where the text starts after a question number ("49."). */
interface PageLine extends SlideBox { red: boolean; head?: [number, number]; number?: number }

/**
 * Where text is printed, line by line: the page's coloured bands and frames, the "DOĞRU CEVAP" badge
 * and the "ÇÖZÜM" box are left out, columns are told apart by the blank between them, and each line
 * is cut where a wide blank parts it (an option letter and its text, two options side by side).
 */
export function pageLines({ data, width: W, height: H }: ColorImage): { lines: PageLine[]; frame?: SlideBox } {
  const light = new Uint8Array(W * H);
  for (let i = 0; i < light.length; i++) light[i] = (data[i * 4] * 299 + data[i * 4 + 1] * 587 + data[i * 4 + 2] * 114) / 1000;
  const isPink = (x: number, y: number) => { const i = (y * W + x) * 4; return data[i] > 215 && data[i + 1] > 80 && data[i + 1] < 130 && data[i + 2] > 80 && data[i + 2] < 135; };
  const ink = new Uint8Array(W * H);
  for (let i = 0; i < ink.length; i++) ink[i] = light[i] < 150 ? 1 : 0;
  const clear = (x0: number, y0: number, x1: number, y1: number) => { for (let y = Math.max(0, y0); y < Math.min(H, y1); y++) ink.fill(0, y * W + Math.max(0, x0), y * W + Math.min(W, x1)); };

  // Header and footer: rows mostly filled with colour, and everything printed between two of them at the edge.
  const filled = (y: number) => { let n = 0; for (let x = 0; x < W; x++) n += ink[y * W + x]; return n > W * .55; };
  let headEnd = 0, footStart = H;
  for (let y = 0; y < H * .2; y++) if (filled(y)) headEnd = y + 1;
  for (let y = H - 1; y > H * .85; y--) if (filled(y)) footStart = y;
  clear(0, 0, W, headEnd + 2); clear(0, footStart - 2, W, H);

  // The "ÇÖZÜM" box: a pink band as wide as the box, closed by its thin pink frame.
  const isFrame = (x: number, y: number) => { const i = (y * W + x) * 4; return data[i] > 205 && data[i + 1] > 90 && data[i + 1] < 225 && data[i] - data[i + 1] > 18; };
  const share = (x0: number, x1: number, on: (x: number) => boolean) => { let n = 0; for (let x = x0; x < x1; x++) if (on(x)) n++; return n / Math.max(1, x1 - x0); };
  for (let y = headEnd + 2; y < footStart - 20; y++) {
    const band = runs(W, x => isPink(x, y), W * .008).filter(([a, b]) => b - a > W * .15).find(([a, b]) =>
      share(a, b, x => isPink(x, y + 4)) > .7 && share(a, b, x => isPink(x, Math.min(H - 1, y + 2))) > .7 && share(a, b, x => isPink(x, y)) > .9 && a > W * .015 && b < W * .985);
    if (!band) continue;
    // Its corners are round: its full width shows a little lower.
    const [x0, x1] = runs(W, x => isPink(x, y + 10), W * .008).find(([a, b]) => a <= band[0] && b >= band[1]) ?? band;
    let end = y + Math.round(H * .04);
    while (end < footStart - 2 && share(x0 + 14, x1 - 14, x => isFrame(x, end)) < .85) end++;
    clear(x0 - 6, y - 6, x1 + 6, end + 6);
    y = end;
  }

  // Frames, bands, drawings and the badge are prints far bigger than letters.
  let frame: SlideBox | undefined;
  const seen = new Uint8Array(W * H), stack: number[] = [];
  for (let start = 0; start < ink.length; start++) {
    if (!ink[start] || seen[start]) continue;
    const members = [start]; seen[start] = 1; stack.push(start);
    let x0 = W, x1 = 0, y0 = H, y1 = 0;
    while (stack.length) {
      const i = stack.pop()!, x = i % W, y = (i - x) / W;
      if (x < x0) x0 = x; if (x > x1) x1 = x; if (y < y0) y0 = y; if (y > y1) y1 = y;
      for (let dy = -1; dy <= 1; dy++) for (let dx = -1; dx <= 1; dx++) {
        const nx = x + dx, ny = y + dy, n = ny * W + nx;
        if (nx < 0 || ny < 0 || nx >= W || ny >= H || !ink[n] || seen[n]) continue;
        seen[n] = 1; members.push(n); stack.push(n);
      }
    }
    const big = x1 - x0 > W * .11 || y1 - y0 > H * .09, solid = members.length > (x1 - x0 + 1) * (y1 - y0 + 1) * .45;
    // A filled shape (the badge) goes with what is printed in it; of a frame only its lines go.
    if (solid && (big || (x1 - x0 > W * .03 && y1 - y0 > H * .025))) clear(x0 - 2, y0 - 2, x1 + 3, y1 + 3);
    else if (big) {
      for (const i of members) ink[i] = 0;
      if (!frame && x1 - x0 > W * .11 && y1 - y0 > H * .03 && y1 < H * .5) frame = { x: x0 / W, y: y0 / H, width: (x1 - x0) / W, height: (y1 - y0) / H };
    }
  }

  const colInk = ([, y0, , y1]: Rect, x: number) => { for (let y = y0; y < y1; y++) if (ink[y * W + x]) return true; return false; };
  const rowInk = ([x0, , x1]: Rect, y: number) => { for (let x = x0; x < x1; x++) if (ink[y * W + x]) return true; return false; };
  const trim = (r: Rect): Rect | null => {
    let [x0, y0, x1, y1] = r;
    while (y0 < y1 && !rowInk(r, y0)) y0++;
    while (y1 > y0 && !rowInk(r, y1 - 1)) y1--;
    while (x0 < x1 && !colInk(r, x0)) x0++;
    while (x1 > x0 && !colInk(r, x1 - 1)) x1--;
    return y1 > y0 && x1 > x0 ? [x0, y0, x1, y1] : null;
  };
  /** Printed lines of a block: rows of print; dots and tails printed apart join the nearest line. */
  const bands = (r: Rect): [number, number][] => {
    const all = runs(r[3] - r[1], k => rowInk(r, r[1] + k)).map(([a, b]) => [r[1] + a, r[1] + b] as [number, number]);
    const tallest = [...all].map(([a, b]) => b - a).sort((a, b) => a - b), usual = tallest[Math.floor(tallest.length * .75)] || 0;
    const lines = all.filter(([a, b]) => b - a >= usual * .45), low: [number, number][] = [];
    for (const [a, b] of all) {
      if (b - a >= usual * .45) continue;
      const distance = (l: [number, number]) => Math.max(0, l[0] - b, a - l[1]);
      const near = [...lines, ...low].sort((l, m) => distance(l) - distance(m))[0];
      if (near && distance(near) < usual * .4) { near[0] = Math.min(near[0], a); near[1] = Math.max(near[1], b); } else low.push([a, b]);
    }
    // A line of low letters only, with its dots ("بسبب").
    lines.push(...low.filter(([a, b]) => b - a >= usual * .45));
    lines.sort((a, b) => a[0] - b[0]);
    return lines;
  };
  const lines: Rect[] = [];
  const cut = (region: Rect, depth = 0) => {
    const r = trim(region);
    if (!r || r[2] - r[0] < 3 || r[3] - r[1] < 5) return;
    const rows = bands(r);
    // Columns first: a blank from the block's top to its bottom, beside at least three lines.
    const blanks = runs(r[2] - r[0], k => !colInk(r, r[0] + k)).map(([a, b]) => [r[0] + a, r[0] + b]);
    if (rows.length >= 3 && depth < 8) {
      const gutter = blanks.filter(([a, b]) => b - a >= W * .0125).sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]))[0];
      if (gutter) { cut([r[0], r[1], gutter[0], r[3]], depth + 1); cut([gutter[1], r[1], r[2], r[3]], depth + 1); return; }
      // A block over another one (the sentence over the options): cut at a clearly wider blank row first.
      const gaps = rows.slice(1).map((l, k) => ({ at: k, gap: l[0] - rows[k][1] })).sort((a, b) => b.gap - a.gap);
      const cutAt = gaps[0];
      if (cutAt && cutAt.gap > 0) {
        const y = Math.round((rows[cutAt.at][1] + rows[cutAt.at + 1][0]) / 2);
        cut([r[0], r[1], r[2], y], depth + 1); cut([r[0], y, r[2], r[3]], depth + 1); return;
      }
    }
    for (const [y0, y1] of rows) {
      const line: Rect = [r[0], y0, r[2], y1], apart = Math.max(W * .016, (y1 - y0) * 1.1);
      for (const [a, b] of runs(r[2] - r[0], k => colInk(line, r[0] + k), apart)) {
        const box = trim([r[0] + a, y0, r[0] + b, y1]);
        if (box && box[3] - box[1] >= 5) lines.push(box);
      }
    }
  };
  cut([0, headEnd + 2, W, footStart - 2]);
  const pageLine = (r: Rect): PageLine => {
    const [x0, y0, x1, y1] = r;
    let red = 0, all = 0;
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) if (ink[y * W + x]) { const i = (y * W + x) * 4; all++; if (data[i] - data[i + 1] > 90) red++; }
    const tall = y1 - y0, blanks = runs(Math.min(x1 - x0, tall * 3), k => !colInk(r, x0 + k)).filter(([a, b]) => b < x1 - x0 && b - a >= W * .002).sort((a, b) => (b[1] - b[0]) - (a[1] - a[0]));
    // An option letter with its ")" is about as wide as it is high.
    const head = x1 - x0 > tall * 1.25 ? blanks.find(([a]) => a > tall * .3 && a < tall * 1.1) : undefined, number = blanks.find(([a, b]) => a > tall * .3 && a < tall * 2.2 && b - a > tall * .2);
    return { x: x0 / W, y: y0 / H, width: (x1 - x0) / W, height: tall / H, red: red > all * .5,
      ...(head ? { head: [(x0 + head[0]) / W, (x0 + head[1]) / W] } : {}), ...(number ? { number: (x0 + number[1]) / W } : {}) };
  };
  return { lines: lines.sort((a, b) => a[1] - b[1] || a[0] - b[0]).map(pageLine), ...(frame ? { frame } : {}) };
}

const plain = ({ x, y, width, height }: SlideBox): SlideBox => ({ x, y, width, height });

/** The question on the page, or nothing when its five options are not plainly there. */
export function readQuestionPage(image: ColorImage): ReadySlide | null {
  const { lines, frame } = pageLines(image);
  if (!frame) return null;
  const ratio = image.height / image.width, right = (b: SlideBox) => b.x + b.width, bottom = (b: SlideBox) => b.y + b.height, middle = (b: SlideBox) => b.y + b.height / 2;
  const inFrame = (b: SlideBox) => middle(b) > frame.y && middle(b) < bottom(frame) && b.x >= frame.x && right(b) <= right(frame) + .002;
  const instruction = lines.filter(inFrame), rest = lines.filter(b => !inFrame(b) && middle(b) > frame.y);
  const narrow = (b: SlideBox) => b.width < Math.min(.035, b.height * ratio * 2.4);
  const below = rest.filter(b => b.y > bottom(frame));

  // Option letters stand alone or, in small print, close to their text.
  interface Start { label: PageLine; text?: PageLine; of: PageLine }
  const starts: Start[] = below.map((b): Start => b.head === undefined ? { label: b, of: b }
    : { label: { ...b, width: b.head[0] - b.x }, text: { ...b, x: b.head[1], width: right(b) - b.head[1] }, of: b }).filter(s => narrow(s.label));
  const near = (a: number, b: number) => Math.abs(a - b) < .006;
  let options: { label: SlideBox; first: PageLine[]; red: boolean }[] = [];
  const used = new Set<SlideBox>();
  // Under each other: the lowest five letters starting at the same place, in the leftmost such column.
  for (const start of [...starts].sort((a, b) => a.label.x - b.label.x)) {
    const column = starts.filter(s => near(s.label.x, start.label.x)).slice(-5);
    if (column.length !== 5) continue;
    options = column.map(({ label, text, of }) => {
      const first = text ? [text] : below.filter(b => b.x > right(label) && middle(b) > label.y - label.height * .5 && middle(b) < bottom(label) + label.height * .5);
      [of, ...first].forEach(b => used.add(b));
      return { label, red: label.red, first };
    });
    break;
  }
  // All in one row ("A) I  B) II  C) III …").
  const rowOf = (b: SlideBox) => below.filter(o => Math.abs(middle(o) - middle(b)) < .01).sort((a, b) => a.x - b.x);
  const row = options.length ? [] : below.map(rowOf).find(r => r.length === 10) ?? [];
  if (row.length) options = [0, 2, 4, 6, 8].map(k => ({ label: row[k], red: row[k].red, first: [row[k + 1]] }));
  row.forEach(b => used.add(b));
  if (!options.length) {
    // Two by two and the last one alone under them, each letter with its text.
    const sameRow = (a: Start, b: Start) => Math.abs(middle(a.of) - middle(b.of)) < .02;
    const texts = starts.filter(s => s.text && s.of.width < .25);
    for (const a of texts) {
      const c = texts.find(s => s.of.y > bottom(a.of) && near(s.of.x, a.of.x));
      const b = texts.find(s => s.of.x > right(a.of) && sameRow(s, a) && c && texts.some(d => sameRow(d, c) && near(d.of.x, s.of.x)));
      const d = b && texts.find(s => sameRow(s, c!) && near(s.of.x, b.of.x));
      const e = d && texts.find(s => s.of.y > bottom(c!.of) && s.of.x > a.of.x && s.of.x < b!.of.x);
      if (!e) continue;
      options = [a, b!, c!, d!, e].map(s => { used.add(s.of); return { label: s.label, red: s.of.red, first: [s.text!] }; });
      break;
    }
    // Three over two, or all five in one row.
    if (!options.length) {
      const rows = texts.map(t => texts.filter(s => sameRow(s, t)).sort((a, b) => a.of.x - b.of.x)).filter((r, k) => r[0] === texts[k]);
      const at = rows.findIndex((r, k) => r.length === 5 || r.length === 3 && rows[k + 1]?.length === 2);
      if (at < 0) return null;
      options = rows.slice(at, at + 2).flat().slice(0, 5).map(s => { used.add(s.of); return { label: s.label, red: s.of.red, first: [s.text!] }; });
    }
  }
  const top = Math.min(...options.flatMap(o => [o.label, ...o.first]).map(b => b.y));

  const column = options.every((o, k) => !k || o.label.y > bottom(options[k - 1].label));
  // A passage stands at the right of the question, beside its options (an option's text the search missed leaves the passage in its row).
  const edge = options.map(o => Math.min(...(o.first.length ? o.first : [o.label]).map(right))).sort((a, b) => b - a)[column ? 1 : 0];
  let passage = rest.filter(b => bottom(b) > top && b.x > edge);
  if (passage.length) {
    const from = Math.min(...passage.map(b => b.x)), to = Math.max(...passage.map(right));
    passage = rest.filter(b => Math.min(to, right(b)) - Math.max(from, b.x) > b.width * .5);
    if (passage.length < 3) passage = [];
  }
  const beside = new Set<SlideBox>(passage);
  const own = rest.filter(b => !beside.has(b));

  const found = options.map((o, k): SlideOption => {
    const next = options[k + 1]?.label;
    // The lines a long option goes on with start or end where its first one does (the exam's year does not).
    const goesOn = (b: SlideBox) => o.first.some(f => Math.abs(b.x - f.x) < .015 || Math.abs(right(b) - right(f)) < .015);
    const under = column ? own.filter(b => !used.has(b) && b.x > right(o.label) && b.y > o.label.y && (next ? middle(b) < next.y : goesOn(b))) : [];
    const text = [...o.first.filter(b => !beside.has(b)), ...under].sort((a, b) => a.y - b.y).map(plain);
    under.forEach(b => used.add(b));
    const label = plain(o.label), all = [label, ...text];
    const box = { x: Math.min(...all.map(b => b.x)), y: Math.min(...all.map(b => b.y)), width: 0, height: 0 };
    box.width = Math.max(...all.map(right)) - box.x; box.height = Math.max(...all.map(bottom)) - box.y;
    return { letter: 'ABCDE'[k] as SlideOption['letter'], label, lines: text, box, highlighted: o.red };
  });
  if (found.filter(o => o.highlighted).length > 1) for (const o of found) o.highlighted = false;

  // The question's sentence is between the frame and the options, its number at the left of it.
  const above = own.filter(b => !used.has(b) && bottom(b) <= top + .02);
  const number = above.filter(narrow).sort((a, b) => a.x - b.x).find(b => above.every(o => o === b || o.x > right(b)));
  const stem = above.filter(b => b !== number).map(({ x, y, width, height, number: cut }, k) =>
    // Printed close to its number.
    !number && !k && cut !== undefined ? { x: cut, y, width: x + width - cut, height } : { x, y, width, height });
  // A wide blank in a line does not make it two.
  const whole = (parts: SlideBox[]) => parts.reduce<SlideBox[]>((all, b) => {
    const at = all.findIndex(l => Math.abs(middle(l) - middle(b)) < Math.min(l.height, b.height) * .4);
    if (at < 0) return [...all, plain(b)];
    const l = all[at], x = Math.min(l.x, b.x), y = Math.min(l.y, b.y);
    all[at] = { x, y, width: Math.max(right(l), right(b)) - x, height: Math.max(bottom(l), bottom(b)) - y };
    return all;
  }, []);
  // Print that is none of these: the page is another one.
  if (own.filter(b => !used.has(b) && !above.includes(b)).length > 1) return null;
  return { page: true, instruction: instruction.map(plain), frame, stem: whole(stem), options: found, ...(passage.length ? { passage: whole(passage) } : {}) };
}

/** Where the question is on the picture, on the pages we know. */
export async function findQuestion(imageUrl: string): Promise<ReadySlide | null> {
  const small = await imagePixels(imageUrl, SLIDE_WIDTH), slide = small && readReadySlide(small);
  if (slide || !small) return slide;
  const pixels = await imagePixels(imageUrl, PAGE_WIDTH);
  return pixels && readQuestionPage(pixels);
}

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
