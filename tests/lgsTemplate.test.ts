import test from 'node:test';
import assert from 'node:assert/strict';
import { denemeNumber, hasLgsFrame, inkBox, lgsQuestionRect, LGS_QUESTION_BOX } from '../src/features/video/lgsTemplate';

function page(width: number, height: number, paint: (x: number, y: number) => [number, number, number] | null) {
  const data = new Uint8ClampedArray(width * height * 4).fill(255);
  for (let y = 0; y < height; y++) for (let x = 0; x < width; x++) {
    const c = paint(x, y); if (c) data.set([...c, 255], (y * width + x) * 4);
  }
  return { data, width, height };
}

test('deneme number comes from the collection name', () => {
  assert.equal(denemeNumber('LGS 3. Deneme'), '3');
  assert.equal(denemeNumber('Eylül Denemesi 12'), '12');
  assert.equal(denemeNumber('Ara deneme'), '');
  assert.equal(denemeNumber(undefined), '');
});

test('a picture that already has the green LGS tab is left alone', () => {
  const framed = page(320, 180, (x, y) => (y >= 3 && y <= 10 && x < 40 ? [46, 120, 77] : null));
  assert.equal(hasLgsFrame(framed), true);
  assert.equal(hasLgsFrame(page(320, 180, () => null)), false);
  // A tall booklet crop is never a framed page, whatever its colours.
  assert.equal(hasLgsFrame(page(100, 300, () => [46, 120, 77])), false);
});

test('white page margins are cut off around the question', () => {
  const box = inkBox(page(200, 100, (x, y) => (x >= 50 && x < 150 && y >= 20 && y < 60 ? [0, 0, 0] : null)), 0);
  assert.deepEqual(box, { x: 50, y: 20, width: 100, height: 40 });
});

test('question sits top-left in the frame, filling it without growing past twice its size', () => {
  const tall = lgsQuestionRect(450, 1840);
  assert.equal(tall.x, LGS_QUESTION_BOX.x); assert.equal(tall.y, LGS_QUESTION_BOX.y);
  assert.equal(tall.height, LGS_QUESTION_BOX.height);
  const small = lgsQuestionRect(100, 50);
  assert.deepEqual([small.width, small.height], [200, 100]);
  const wide = lgsQuestionRect(1800, 400);
  assert.equal(wide.width, LGS_QUESTION_BOX.width);
});
