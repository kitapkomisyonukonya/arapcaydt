import test from 'node:test';
import assert from 'node:assert/strict';
import { fitOptionsToInk } from '../src/services/ocr/optionInk';
import type { AnnotationRegion } from '../src/types';

const W = 1200, H = 675;
/** A white slide with dark print in the given boxes (fractions of the picture). */
function slide(prints: [number, number, number, number][]) {
  const data = new Uint8ClampedArray(W * H).fill(255);
  for (const [x0, y0, x1, y1] of prints)
    for (let y = Math.floor(y0 * H); y < y1 * H; y++) for (let x = Math.floor(x0 * W); x < x1 * W; x++) data[y * W + x] = 20;
  return { data, width: W, height: H };
}
const option = (letter: string, x: number, y: number, width: number, height: number): AnnotationRegion =>
  ({ id: `option-${letter}`, label: letter, type: `option-${letter}` as AnnotationRegion['type'], x, y, width, height,
    markerAnchor: { x: (.061 - x) / width, y: (y + .025 - y) / height } });

test('option boxes in one column reach where their print ends, not where their reading ends', () => {
  const rows = [.48, .57, .66, .75, .84];
  const prints: [number, number, number, number][] = rows.map(y => [.062, y + .005, .09, y + .045]);  // labels
  prints.push(
    [.11, .485, .17, .525],                     // A: read in full
    [.11, .575, .14, .615], [.15, .575, .19, .615], // B: unread, two words
    [.11, .665, .18, .705], [.2, .66, .23, .71], // C: answer tick beside it, a gap away
    [.55, .655, .9, .715],                      // solution panel on C's row
    [.11, .755, .13, .795],                     // D: one short word
    [.11, .845, .16, .885]);                    // E
  const regions = [
    option('a', .055, .478, .12, .055),
    option('b', .055, .567, .035, .05),         // only "B)"
    option('c', .055, .65, .85, .07),           // the panel was read into it
    option('d', .055, .745, .035, .05),
    option('e', .055, .834, .11, .055),
  ];
  fitOptionsToInk(regions, slide(prints));
  const right = (id: string) => { const r = regions.find(o => o.id === id)!; return r.x + r.width; };
  assert.ok(Math.abs(right('option-a') - .177) < .01, `A ${right('option-a')}`);
  assert.ok(Math.abs(right('option-b') - .197) < .01, `B covers both words: ${right('option-b')}`);
  assert.ok(Math.abs(right('option-c') - .187) < .01, `C stops before the tick and the panel: ${right('option-c')}`);
  assert.ok(Math.abs(right('option-d') - .137) < .01, `D ${right('option-d')}`);
  for (const r of regions) {
    const label = r.x + r.markerAnchor!.x * r.width;
    assert.ok(Math.abs(label - .061) < .002, `${r.id} keeps its label point`);
  }
  const c = regions.find(o => o.id === 'option-c')!;
  assert.ok(c.y > .65 && c.y + c.height < .72, `C keeps to its own line: ${c.y} ${c.height}`);
});

test('options in a grid are left as read', () => {
  const regions = [option('a', .055, .48, .2, .05), { ...option('b', .5, .48, .2, .05), markerAnchor: { x: .02, y: .5 } }, option('c', .055, .57, .2, .05)];
  const before = JSON.stringify(regions);
  fitOptionsToInk(regions, slide([[.11, .49, .4, .52]]));
  assert.equal(JSON.stringify(regions), before);
});
