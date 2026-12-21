import test from 'node:test';
import assert from 'node:assert/strict';
import { planArabicMarks } from '../src/services/pipeline/arabicMarks';
import type { OCRWord } from '../src/services/ocr/ocrTypes';
import type { AnnotationRegion } from '../src/types';

const word = (text: string, x: number, y: number, width = .06, height = .04): OCRWord =>
  ({ text, confidence: 80, x, y, width, height, pixelX: 0, pixelY: 0, pixelWidth: 0, pixelHeight: 0 });

// A "Soru çöz" slide with a voweled sentence: the reader garbles most of it into Latin.
const SOLUTION = `Soruya bakalım
“كَتَبَ الطّالِبُ الْواجِبَ وَالرِّسالَةَ.” cümlesinde ma‘tûf hangisidir?
Türkçesi: Öğrenci ödevi ve mektubu yazdı.
A) كَتَبَ — Olmaz. Fiildir.
E) الرِّسالَةَ — Olabilir.
Doğru cevap: E`;
const words = [word('CE', .90, .335, .05), word('Cla', .828, .335), word('col', .749, .335), word('وَالدسالة.', .657, .337, .08)];
const root = { x: .65, y: .329, width: .3, height: .073 };
const options: AnnotationRegion[] = (['a', 'b', 'c', 'd', 'e'] as const).map((l, k) =>
  ({ id: `option-${l}`, label: l.toUpperCase(), type: `option-${l}` as const, x: .06, y: .46 + k * .09, width: .09, height: .058 }));

test('the question\'s own sentence read first is underlined across its line even when the reader garbled it', () => {
  const { passageMatches, arabicMatches } = planArabicMarks(SOLUTION, words, [], new Set(), options, words, root);
  assert.equal(passageMatches.length, 1);
  const line = arabicMatches.find(m => m.region.id === 'arabic-stem-line-1')!;
  assert.ok(line.region.x < .66 && line.region.x + line.region.width > .94, JSON.stringify(line.region));
  // Timed by its place in the solution: read right after "Soruya bakalım".
  assert.equal(line.sourceStart, SOLUTION.indexOf('كَتَبَ'));
});

test('no line when nothing of the sentence is read on the question', () => {
  const other = [word('CE', .90, .335, .05), word('Cla', .828, .335)];
  const { arabicMatches } = planArabicMarks(SOLUTION, other, [], new Set(), options, other, root);
  assert.ok(!arabicMatches.some(m => m.region.id.startsWith('arabic-stem-')));
});

test('a deleted sentence line stays deleted', () => {
  const { arabicMatches } = planArabicMarks(SOLUTION, words, [], new Set(['arabic-stem-line-1']), options, words, root);
  assert.ok(!arabicMatches.some(m => m.region.id.startsWith('arabic-stem-')));
});

test('Arabic of the solution panel below the options is not the question\'s sentence', () => {
  const panel = [word('ليت', .60, .64), word('يعود', .53, .64)];
  const wide = { x: .5, y: .3, width: .45, height: .4 };
  const { arabicMatches } = planArabicMarks(SOLUTION.replace('كَتَبَ الطّالِبُ', 'لَيْتَ يَعُودُ'), panel, [], new Set(), options, panel, wide);
  assert.ok(!arabicMatches.some(m => m.region.id.startsWith('arabic-stem-')));
});

test('with the options unread the question\'s text is not looked for', () => {
  const { arabicMatches } = planArabicMarks(SOLUTION, words, [], new Set(), options.slice(4), words, root);
  assert.ok(!arabicMatches.some(m => m.region.id.startsWith('arabic-stem-')));
});

// The sentence's word read cleanly only in the "ÇÖZÜM" panel beside the options.
const PANEL = `Soruya bakalım
كَتَبَ الطّالِبُ الْواجِبَ وَالرِّسالَةَ.
Analiz: الرِّسالَةَ ma‘tûftur. حَقِيبَةٌ müennestir.
Doğru cevap: E`;
const panelWords = [...words, word('الرسالة', .70, .55), word('حقيبة', .78, .60)];

test('a word of the question\'s sentence is not underlined in the solution panel beside the options', () => {
  const { arabicMatches } = planArabicMarks(PANEL, panelWords, [], new Set(), options, panelWords, root);
  const inPanel = arabicMatches.filter(m => m.region.y > .45 && m.region.x > .5).map(m => m.phrase);
  // The question's word points at the question; a word only the panel has stays.
  assert.deepEqual(inPanel, ['حَقِيبَةٌ']);
});
