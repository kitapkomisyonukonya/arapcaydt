import test from 'node:test';
import assert from 'node:assert/strict';
import { LETTERS, LINE_HEIGHT, lineWords } from '../src/services/ocr/lineDecoder';

/** A line as the network sees it: what it reads at each 8-pixel step, and print between the given blanks. */
function line(seen: string[], blanks: [number, number][]) {
  const kinds = LETTERS.length + 1, width = seen.length * 8;
  const chances = new Float32Array(seen.length * kinds), gray = new Uint8ClampedArray(width * LINE_HEIGHT).fill(255);
  seen.forEach((letter, t) => { chances[t * kinds + (letter === '·' ? 0 : LETTERS.indexOf(letter) + 1)] = .9; });
  for (let x = 0; x < width; x++) if (!blanks.some(([a, b]) => x >= a && x < b)) for (let y = 10; y < 30; y++) gray[y * width + x] = 0;
  return lineWords(chances, gray, width);
}

test('the network reads left to right; Arabic words come out as they are written, numbers and Latin stay', () => {
  // On the picture, from the left: "12 باب" printed as ب ا ب, and "Ali".
  const words = line([...'·12·· ·با·ب· ·Ali·'], [[0, 8], [26, 52], [98, 112], [138, 144]]);
  assert.deepEqual(words.map(w => w.text), ['12', 'باب', 'Ali']);
  assert.equal(line([...'·هذ·ا·'], [[0, 6], [44, 48]])[0].text, 'اذه');
});

test('a word is as wide as its print, up to the blanks beside it; a letter seen twice in a row is one', () => {
  const [first, second] = line([...'·ببب·ت· ·س··ن·'], [[0, 7], [49, 66], [106, 112]]);
  assert.deepEqual([first.text, first.left, first.right], ['تب', 7, 49]);
  assert.deepEqual([second.text, second.left, second.right], ['نس', 66, 106]);
  assert.equal(first.confidence, 90);
});

test('nothing read gives no words', () => assert.deepEqual(line(['·', '·', ' '], [[0, 24]]), []));
