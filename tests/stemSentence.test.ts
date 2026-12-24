import test from 'node:test';
import assert from 'node:assert/strict';
import { planArabicMarks, printedSentenceLines } from '../src/services/pipeline/arabicMarks';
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
  const { passageMatches, arabicMatches } = planArabicMarks(SOLUTION, words, [], new Set(), options, root);
  assert.equal(passageMatches.length, 1);
  const line = arabicMatches.find(m => m.region.id === 'arabic-stem-line-1')!;
  assert.ok(line.region.x < .66 && line.region.x + line.region.width > .94, JSON.stringify(line.region));
  // Timed by its place in the solution: read right after "Soruya bakalım".
  assert.equal(line.sourceStart, SOLUTION.indexOf('كَتَبَ'));
});

test('no line when nothing of the sentence is read on the question', () => {
  const other = [word('CE', .90, .335, .05), word('Cla', .828, .335)];
  const { arabicMatches } = planArabicMarks(SOLUTION, other, [], new Set(), options, root);
  assert.ok(!arabicMatches.some(m => m.region.id.startsWith('arabic-stem-')));
});

test('a deleted sentence line stays deleted', () => {
  const { arabicMatches } = planArabicMarks(SOLUTION, words, [], new Set(['arabic-stem-line-1']), options, root);
  assert.ok(!arabicMatches.some(m => m.region.id.startsWith('arabic-stem-')));
});

test('Arabic of the solution panel below the options is not the question\'s sentence', () => {
  const panel = [word('ليت', .60, .64), word('يعود', .53, .64)];
  const wide = { x: .5, y: .3, width: .45, height: .4 };
  const { arabicMatches } = planArabicMarks(SOLUTION.replace('كَتَبَ الطّالِبُ', 'لَيْتَ يَعُودُ'), panel, [], new Set(), options, wide);
  assert.ok(!arabicMatches.some(m => m.region.id.startsWith('arabic-stem-')));
});

test('with the options unread the question\'s text is not looked for', () => {
  const { arabicMatches } = planArabicMarks(SOLUTION, words, [], new Set(), options.slice(4), root);
  assert.ok(!arabicMatches.some(m => m.region.id.startsWith('arabic-stem-')));
});

// The sentence's word read cleanly only in the "ÇÖZÜM" panel beside the options.
const PANEL = `Soruya bakalım
كَتَبَ الطّالِبُ الْواجِبَ وَالرِّسالَةَ.
Analiz: الرِّسالَةَ ma‘tûftur. حَقِيبَةٌ müennestir.
Doğru cevap: E`;
const panelWords = [...words, word('الرسالة', .70, .55), word('حقيبة', .78, .60)];

test('a word of the question\'s sentence is not underlined in the solution panel beside the options', () => {
  const { arabicMatches } = planArabicMarks(PANEL, panelWords, [], new Set(), options, root);
  const inPanel = arabicMatches.filter(m => m.region.y > .45 && m.region.x > .5).map(m => m.phrase);
  // The question's word points at the question; a word only the panel has stays.
  assert.deepEqual(inPanel, ['حَقِيبَةٌ']);
});

// A page we know: the printed lines come from the picture, the words from our own line reader.
const printed = [{ x: .4, y: .3, width: .5, height: .05 }, { x: .5, y: .37, width: .4, height: .05 }, { x: .6, y: .44, width: .3, height: .05 }];
const row = (text: string, line: number) => { let right = .895; return text.split(' ').map(t => { right -= .07; return word(t, right + .005, printed[line].y + .005, .06); }); };

test('printed sentence: every line it is read on is drawn whole, blanks too, in the order it is read', () => {
  const page = [...row('ذهب الولد إلى', 0), ...row('المدرسة مع صديقه', 1)];
  const lines = printedSentenceLines('Soruya bakalım. ذَهَبَ الْوَلَدُ إِلَى ---- الْمَدْرَسَةِ مَعَ صَدِيقِهِ. Çocuk okula gitti.', printed, page);
  assert.deepEqual(lines.map(l => [l.region.x, l.region.width]), [[.4, .5], [.5, .4]]);
  assert.match(lines[0].phrase, /^ذَهَبَ/);
  assert.match(lines[1].phrase, /^الْمَدْرَسَةِ.*صَدِيقِهِ$/);
});

test('printed sentence: a part of the passage starts and ends at its own words', () => {
  const page = [...row('كلام آخر قبل وهو يخفف', 0), ...row('مصادر المياه غير أن', 1), ...row('شيء ثالث', 2)];
  const lines = printedSentenceLines('Soruya bakalım. وَهُوَ يُخَفِّفُ مَصَادِرَ الْمِيَاهِ. Bu su kaynaklarını hafifletir.', printed, page);
  assert.equal(lines.length, 2);
  assert.ok(lines[0].region.x === .4 && lines[0].region.x + lines[0].region.width < .7);
  assert.ok(lines[1].region.x > .7 && Math.abs(lines[1].region.x + lines[1].region.width - .9) < 1e-9);
});

test('printed sentence: none for a Turkish sentence whose Arabic is an option, nor for one word quoted from it', () => {
  assert.deepEqual(printedSentenceLines('Akşam sinemaya gideceğim.\nDoğru cevap: سَأَذْهَبُ إِلَى السِّينِمَا مَسَاءً', printed, [word('Aksam', .5, .305), word('sinemaya', .6, .305)]), []);
  assert.deepEqual(printedSentenceLines('Boşluktan sonraki cümle ثُمَّ (sonra) ile başlar.', printed, [...row('ثم تحول المسجد إلى', 0), ...row('مركز علمي', 1)]), []);
});
