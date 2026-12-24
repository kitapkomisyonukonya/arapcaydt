import test from 'node:test';
import assert from 'node:assert/strict';
import { readQuestionPage } from '../src/services/ocr/questionPage';
import { readReadySlide, slideLabels, placeOnSlide } from '../src/services/ocr/readySlide';
import type { AnnotationRegion } from '../src/types';

type Color = [number, number, number];
const INK: Color = [20, 20, 20], RED: Color = [235, 30, 30], HEADER: Color = [115, 18, 22], PINK: Color = [235, 105, 108];

/** A white page to draw a question on, in pixels. */
function page(width: number, height: number) {
  const data = new Uint8ClampedArray(width * height * 4).fill(255);
  const fill = (x0: number, y0: number, x1: number, y1: number, [r, g, b]: Color = INK) => {
    for (let y = y0; y < y1; y++) for (let x = x0; x < x1; x++) { const i = (y * width + x) * 4; data[i] = r; data[i + 1] = g; data[i + 2] = b; }
  };
  /** Print: letters 9 pixels wide, a pixel or two between them and a wider blank after every fifth. */
  const line = (x0: number, y0: number, x1: number, tall = 24, color = INK) => {
    for (let x = x0, k = 1; x < x1; x += k % 5 ? 11 : 17, k++) fill(x, y0 + (k % 3 ? 4 : 0), Math.min(x + 9, x1), y0 + tall, color);
    fill(x1 - 9, y0, x1, y0 + tall, color);
  };
  /** "A)": the letter and its bracket. */
  const label = (x: number, y: number, color = INK) => { fill(x, y, x + 14, y + 20, color); fill(x + 17, y, x + 21, y + 22, color); };
  const frame = (x0: number, y0: number, x1: number, y1: number, thick = 4) => {
    fill(x0, y0, x1, y0 + thick); fill(x0, y1 - thick, x1, y1); fill(x0, y0, x0 + thick, y1); fill(x1 - thick, y0, x1, y1);
  };
  return { image: { data, width, height }, fill, line, label, frame };
}
const px = (v: number, size: number) => Math.round(v * size);

test('question page: options under each other, a passage beside them, the red answer', () => {
  const p = page(1600, 900);
  p.fill(0, 0, 1600, 50, HEADER);
  p.frame(100, 100, 500, 170); p.line(115, 120, 470);
  p.fill(70, 210, 82, 228); p.fill(85, 210, 97, 228);             // the question's number
  p.line(200, 206, 500, 28); p.line(330, 246, 500, 28);           // its sentence, two lines
  for (let k = 0; k < 5; k++) {
    const y = 310 + k * 90, color = k === 2 ? RED : INK;
    p.label(105, y, color); p.line(250 - k * 20, y - 3, 500, 26, color);
    if (k !== 3) p.line(400, y + 35, 500, 26, color);              // it goes on
  }
  for (let k = 0; k < 12; k++) p.line(700, 110 + k * 45, k === 11 ? 1000 : 1200, 28);
  p.line(1100, 800, 1420, 26);                                    // the exam's year under it all

  const found = readQuestionPage(p.image);
  assert.ok(found);
  assert.equal(found.instruction.length, 1);
  assert.deepEqual(found.stem.map(b => [px(b.x, 1600), px(b.x + b.width, 1600)]), [[200, 500], [330, 500]]);
  assert.deepEqual(found.options.map(o => o.letter + o.lines.length + (o.highlighted ? '!' : '')), ['A2', 'B2', 'C2!', 'D1', 'E2']);
  assert.ok(found.passage && found.passage.length >= 12);
  const e = found.options[4];
  assert.ok(px(e.box.x, 1600) === 105 && px(e.box.x + e.box.width, 1600) === 500, 'the option ends where its text does');
});

test('question page: two by two with the letter beside its text, the solution box left out', () => {
  const p = page(1600, 900);
  p.fill(0, 0, 1600, 130, HEADER); p.fill(0, 850, 1600, 900, HEADER);
  p.frame(100, 200, 1000, 300); p.line(130, 235, 800);
  p.line(300, 360, 1000, 40);
  const at: [number, number][] = [[170, 540], [640, 540], [170, 620], [640, 620], [500, 700]];
  at.forEach(([x, y], k) => { p.label(x, y + 10, k === 3 ? RED : INK); p.line(x + 32, y, x + 110 + k * 5, 38, k === 3 ? RED : INK); });
  p.fill(1160, 330, 1550, 360, PINK); p.fill(1160, 360, 1163, 800, PINK); p.fill(1547, 360, 1550, 800, PINK); p.fill(1160, 797, 1550, 800, PINK);
  for (let k = 0; k < 10; k++) p.line(1180, 380 + k * 40, 1520, 22);

  const found = readQuestionPage(p.image);
  assert.ok(found);
  assert.equal(found.stem.length, 1);
  assert.deepEqual(found.options.map(o => [px(o.box.x, 1600), Math.round((o.box.y + o.box.height / 2) * 90) * 10]),
    at.map(([x, y]) => [x, Math.round((y + 19) / 10) * 10]));
  assert.deepEqual(found.options.filter(o => o.highlighted).map(o => o.letter), ['D']);
  assert.equal(found.passage, undefined);
});

test('question page: anything without five options in a known place is left to the page reader', () => {
  const p = page(1600, 900);
  p.fill(0, 0, 1600, 50, HEADER);
  p.frame(100, 100, 500, 170); p.line(115, 120, 470);
  for (let k = 0; k < 4; k++) { p.label(105, 310 + k * 90); p.line(200, 307 + k * 90, 500, 26); }
  assert.equal(readQuestionPage(p.image), null);
  assert.equal(readQuestionPage(page(1600, 900).image), null);
});

/** The commission's ready slide, drawn as its template is: 1200 × 675. */
function readySlide(answer = 2) {
  const p = page(1200, 675);
  p.fill(0, 0, 1200, 100, HEADER); p.fill(0, 630, 1200, 675, HEADER);
  p.fill(69, 120, 700, 123); p.fill(69, 180, 700, 183); p.fill(69, 120, 71, 183); p.fill(698, 120, 700, 183);
  p.line(90, 142, 600, 20);
  p.line(500, 228, 1000, 26);
  const middles = [300, 360, 420, 505, 590];                       // D has two lines
  middles.forEach((m, k) => {
    p.fill(81, m - 13, 97, m + 13); p.fill(100, m - 13, 103, m + 13);
    if (k === 3) { p.line(125, m - 39, 480, 28); p.line(125, m + 11, 300, 28); } else p.line(125, m - 14, 260 + k * 30, 28);
  });
  p.fill(69, middles[answer] - 35, 75, middles[answer] + 30, HEADER); // the answer's dark bar
  return p.image;
}

test('ready slide: options with their lines, the marked answer, option boxes over the whole text', () => {
  const slide = readReadySlide(readySlide());
  assert.ok(slide);
  assert.deepEqual(slide.options.map(o => o.letter + o.lines.length + (o.highlighted ? '!' : '')), ['A1', 'B1', 'C1!', 'D2', 'E1']);
  assert.equal(slide.stem.length, 1);
  assert.equal(slideLabels(slide, { imageWidth: 2400, imageHeight: 1350 }).map(w => w.text).join(' '), 'A) B) C) D) E)');
  const regions: AnnotationRegion[] = [];
  placeOnSlide(regions, slide, []);
  const d = regions.find(r => r.id === 'option-d')!;
  assert.ok(d.x < 81 / 1200 && d.x + d.width > 480 / 1200 && d.y < 466 / 675 && d.y + d.height > 544 / 675);
  assert.equal(readReadySlide(page(1200, 675).image), null);
  // A's dark bar begins close under the question's sentence and is not a part of it.
  const [sentence] = readReadySlide(readySlide(0))!.stem;
  assert.ok(sentence.x > 490 / 1200 && sentence.y + sentence.height < 258 / 675);
});
