import test from 'node:test';
import assert from 'node:assert/strict';
import { detectYdtQuestionRegions } from '../src/services/ocr/ydtQuestionDetector';
import { emptyOptionCrops } from '../src/services/ocr/markerRecovery';
import type { OCRWord } from '../src/services/ocr/ocrTypes';

const word = (text: string, x: number, y: number, width = .05, height = .04): OCRWord =>
  ({ text, confidence: 92, x, y, width, height, pixelX: x * 2400, pixelY: y * 1350, pixelWidth: width * 2400, pixelHeight: height * 1350 });

// 2019 YDT question 8 as read: an instruction box and a two-line stem above, options in a grid
// (A B / C D / E). The right-hand options reach past the left ones' edge by design.
const page = [
  word('sorularda,', .30, .10, .1), word('yerlere', .55, .10, .08), word('uygun', .25, .17, .07), word('ifadeyi', .56, .17, .08),
  word('الماء', .24, .22), word('لكي', .35, .22, .04), word('التفرع', .40, .22, .1), word('جذور', .72, .22, .06),
  word('التربة.', .54, .29, .06), word('القليل', .73, .29),
  word('A)', .24, .415, .02), word('إلى', .27, .418, .03), word('تفتقر', .31, .42, .045),
  word('B)', .525, .415, .02), word('ب', .551, .435, .015, .028), word('تحيط', .572, .417, .051),
  word('C)', .24, .52, .02), word('على', .27, .523, .039), word('تزيد', .32, .529, .039),
  word('D)', .525, .52, .02), word('ب', .545, .528, .02), word('ترتحل', .575, .523, .062),
  word('E)', .397, .628, .02), word('على', .423, .631, .039), word('تحصل', .473, .631, .066),
];

test('Grid options: the right-hand column keeps its words', () => {
  const regions = detectYdtQuestionRegions({ words: page, lines: [], text: '', imageWidth: 2400, imageHeight: 1350 }).regions;
  for (const [id, text] of [['option-b', 'تحيط'], ['option-d', 'ترتحل']]) {
    const box = regions.find(r => r.id === id)!;
    assert.ok(box.content?.includes(text), `${id}: ${box.content}`);
    assert.ok(box.x + box.width > .62, `${id} reaches its last word`);
  }
  assert.deepEqual(emptyOptionCrops(regions, 2400, 1350), [], 'nothing to read again');
});

test('Grid options the page reading skipped are read again beside their label', () => {
  const unread = page.filter(w => !['تحيط', 'ب'].includes(w.text) || w.x < .5);
  const regions = detectYdtQuestionRegions({ words: unread, lines: [], text: '', imageWidth: 2400, imageHeight: 1350 }).regions;
  const crops = emptyOptionCrops(regions, 2400, 1350);
  assert.deepEqual(crops.map(c => c.id), ['option-b']);
  const r = crops[0].rectangle;
  // From the label to one column step on (B is the last in its row), on B's row only.
  assert.ok(r.left < .55 * 2400 && r.left > .52 * 2400 && r.left + r.width > .62 * 2400, JSON.stringify(r));
  assert.ok(r.top < .415 * 1350 && r.top + r.height > .455 * 1350 && r.top + r.height < .52 * 1350, JSON.stringify(r));
});

test('Options in one column are read again only up to where the read Arabic options end', () => {
  const column = [word('A)', .1, .3, .02), word('B)', .1, .4, .02), word('C)', .1, .5, .02)];
  const regions = detectYdtQuestionRegions({ words: column, lines: [], text: '', imageWidth: 2400, imageHeight: 1350 }).regions;
  // Soru çöz slides: no short option in the column was read at all. Each is read again within the
  // option half of the page, stopping before a solution panel read on its row.
  const panel = [{ x: .56, y: .41, width: .06, height: .03 }];
  const all = emptyOptionCrops(regions, 2400, 1350, panel);
  assert.deepEqual(all.map(c => c.id).slice(0, 3), ['option-a', 'option-b', 'option-c']);
  const end = (id: string) => { const r = all.find(c => c.id === id)!.rectangle; return (r.left + r.width) / 2400; };
  assert.ok(end('option-a') > .5 && end('option-a') < .55, `A reaches the option half (${end('option-a')})`);
  assert.ok(end('option-b') < .56, `B stops before the panel (${end('option-b')})`);
  // Deneme 3: the last line "E) المتشائمة" was not read at all; A-D were.
  const options = ['A', 'B', 'C', 'D', 'E'].map((l, i) => ({ id: `option-${l.toLowerCase()}`, x: .32, y: .54 + i * .09, width: l === 'E' ? .03 : .11, height: .05,
    content: l === 'E' ? '\u200eE)\u200f E)' : `${l}) المرنة` }));
  const crops = emptyOptionCrops(options, 2400, 1350);
  assert.deepEqual(crops.map(c => c.id), ['option-e']);
  const r = crops[0].rectangle;
  assert.ok(r.left < .35 * 2400 && r.left + r.width >= .43 * 2400 && r.left + r.width < .46 * 2400, JSON.stringify(r));
  assert.ok(r.top < .9 * 1350 && r.top + r.height > .95 * 1350, JSON.stringify(r));
  const turkish = options.map(o => ({ ...o, content: o.id === 'option-e' ? 'E)' : 'Bazı araştırmacılar' }));
  assert.deepEqual(emptyOptionCrops(turkish, 2400, 1350), [], 'Turkish options are read by the page reading');
});

// Çıkmış soru 55 (Rabia Hoca): short Arabic options sit at the right of their line, far from "A)".
import shortArabic from './fixtures/kisa-arapca-sik-ocr.json';

test('a short Arabic option in one column takes its text from the right, not just its label', () => {
  const options = detectYdtQuestionRegions(shortArabic as any).regions.filter(r => /^option-[a-e]$/.test(r.id));
  assert.equal(options.length, 5);
  for (const option of options) assert.ok(option.width > .45, `${option.id} covers its text (${option.content})`);
  assert.match(options[0].content!, /والكلاب/);
  assert.match(options[2].content!, /إفريقيا/);
  assert.ok(!/الشوارع/.test(options[0].content!) && !/المنزل/.test(options[3].content!), 'each keeps to its own row');
});

// Çıkmış soru 40: the page reading has its own copy of each label ("‎D)‏") beside the marker.
import labelCopy from './fixtures/kisa-arapca-sik-etiket-ocr.json';

test('the page reading\'s own copy of a label does not stand in for a short Arabic option\'s text', () => {
  const options = detectYdtQuestionRegions(labelCopy as any).regions.filter(r => /^option-[a-e]$/.test(r.id));
  assert.equal(options.length, 5);
  for (const option of options) assert.ok(option.width > .4, `${option.id} covers its text (${option.content})`);
  assert.match(options[0].content!, /بغداد/);
  assert.match(options[4].content!, /المكتوبة/);
});

test('a page footer under the last Arabic option is not its second line', () => {
  // Çıkmış soru 61: "2021 – YDT / ARAPÇA" printed right under option E.
  const rows = ['A', 'B', 'C', 'D', 'E'].flatMap((l, i) => [word(`${l})`, .15, .3 + i * .09, .02, .035),
    word('البلدان.', .2, .3 + i * .09, .06), word('بعض', .27, .3 + i * .09, .04), word('في', .32, .3 + i * .09, .02), word('رياضة', .35, .3 + i * .09, .05)]);
  const footer = [word('2021', .25, .705, .04, .035), word('–', .3, .705, .01, .035), word('YDT', .32, .705, .04, .035), word('ARAPÇA', .37, .705, .07, .035)];
  const e = detectYdtQuestionRegions({ words: [...rows, ...footer], lines: [], text: '', imageWidth: 2400, imageHeight: 1350 }).regions.find(r => r.id === 'option-e')!;
  assert.ok(!/ARAPÇA|2021/.test(e.content!), e.content);
});

test('a lone misread word on an Arabic option\'s second line still makes it two lines', () => {
  // Çıkmış soru 38: the second line of A was read only as "PRY".
  const rows = ['A', 'B', 'C', 'D', 'E'].flatMap((l, i) => [word(`${l})`, .15, .3 + i * .12, .02, .035),
    word('البلدان.', .2, .3 + i * .12, .06), word('بعض', .27, .3 + i * .12, .04), word('في', .32, .3 + i * .12, .02), word('رياضة', .35, .3 + i * .12, .05)]);
  const a = detectYdtQuestionRegions({ words: [...rows, word('‎PRY‏', .3, .345, .04, .045)], lines: [], text: '', imageWidth: 2400, imageHeight: 1350 }).regions.find(r => r.id === 'option-a')!;
  assert.ok(a.y + a.height > .38, `${a.y + a.height}`);
});

// Çıkmış soru 34: the passage is printed beside the options, starting level with the stem, and the
// gap between B's text and the passage is narrower than the gutter.
import passageBeside from './fixtures/sik-yaninda-parca-ocr.json';

test('an option box stops at the option column when a passage starts level with the stem beside it', () => {
  const options = detectYdtQuestionRegions(passageBeside as any).regions.filter(r => /^option-[a-e]$/.test(r.id));
  assert.equal(options.length, 5);
  for (const option of options) assert.ok(option.x + option.width < .48, `${option.id} stays in the column (${option.content})`);
  const b = options[1];
  assert.match(b.content!, /وحقائق/);
  assert.ok(!/القصص|العادات/.test(b.content!), b.content);
});

test('the last option leaves the passage lines beside and below it out of its box', () => {
  // Çıkmış soru 33 (screenshot): E's box ran across the passage's last two lines.
  const passageLine = (y: number) => [word('من', .55, y, .03), word('عجائب', .59, y, .06), word('الأسفار', .66, y, .07), word('بصدق،', .74, y, .06), word('لذلك', .81, y, .05), word('أطلق', .87, y, .05)];
  const rows = ['A', 'B', 'C', 'D', 'E'].flatMap((l, i) => [word(`${l})`, .07, .3 + i * .08, .02, .035),
    word('كان', .25, .3 + i * .08, .04), word('يشتاق', .3, .3 + i * .08, .06), word('إلى', .37, .3 + i * .08, .03), word('المعرفة', .41, .3 + i * .08, .07),
    ...passageLine(.3 + i * .08)]);
  // E is long enough to start near its label, so the reading runs on across the narrow gap.
  const e1 = [word('لأنه', .11, .62, .05), word('كان', .17, .62, .04), word('دائما', .22, .62, .05)];
  const words = [word('لقد', .3, .2, .04), word('أطلق', .35, .2, .05), ...passageLine(.2), ...passageLine(.25), ...rows, ...e1, word('الأمين).', .85, .675, .1)];
  const e = detectYdtQuestionRegions({ words, lines: [], text: '', imageWidth: 2400, imageHeight: 1350 }).regions.find(r => r.id === 'option-e')!;
  assert.ok(e.x + e.width < .5, `width ${e.x + e.width}`);
  assert.ok(e.y + e.height < .67, `bottom ${e.y + e.height}`);
  assert.match(e.content!, /المعرفة/);
});

test('a long last option keeps all its lines', () => {
  // Deneme 73: Turkish options of four to six lines; E's last three lines were cut off.
  const words = ['A', 'B', 'C', 'D', 'E'].flatMap((l, i) => {
    const top = .2 + i * .15, lines = 5;
    return [word(`${l})`, .41, top, .012, .017),
      ...Array.from({ length: lines }, (_, k) => [word('Bazı', .43, top + k * .025, .03, .017), word('araştırmacılar,', .465, top + k * .025, .08, .017)]).flat()];
  });
  const e = detectYdtQuestionRegions({ words, lines: [], text: '', imageWidth: 1920, imageHeight: 1080 }).regions.find(r => r.id === 'option-e')!;
  assert.ok(e.y + e.height >= .8 + 4 * .025 + .017, `${e.y + e.height}`);
});

// A Soru çöz slide: options in one column, the highlighted answer's label (A) not read, and the
// solution panel on the right naming options by letter ("A ve C fiil, E harftir").
test('A letter in the solution text is not an option label', () => {
  const words = [
    word('بعد', .5, .36, .06), word('المريض', .6, .36, .08),
    word('B)', .061, .567, .03), word('الى', .1, .567, .04),
    word('C)', .061, .656, .03), word('على', .1, .656, .04),
    word('D)', .061, .745, .03), word('ك', .1, .745, .02),
    word('E)', .061, .834, .03), word('حتى', .1, .834, .04),
    word('oturdu."', .56, .62, .07), word('A', .64, .62, .015), word('ve', .66, .62, .02), word('C', .69, .62, .015),
    word('fiil,', .56, .67, .04), word('E', .61, .67, .015), word('harftir.', .63, .67, .07),
  ];
  const regions = detectYdtQuestionRegions({ words, lines: [], text: '', imageWidth: 2400, imageHeight: 1350 }).regions;
  for (const id of ['option-a', 'option-b', 'option-c', 'option-d', 'option-e']) {
    const box = regions.find(r => r.id === id);
    assert.ok(!box || box.x < .2, `${id} stays in the option column: ${JSON.stringify(box)}`);
  }
  assert.ok(regions.find(r => r.id === 'option-e')!.content?.includes('حتى'));
});

test('Only B and D read in one column: A, C and E take their places in it', () => {
  // A "Soru çöz" slide whose short Arabic options and highlighted answer the reading missed.
  const words = [
    word('Aşağıdaki', .08, .26, .1), word('fiillerden', .19, .26, .1),
    word('B)', .065, .54, .03), word('D)', .065, .72, .03),
    word('Yaklaşma', .56, .63, .08), word('fiilleridir.', .7, .63, .09),
  ];
  const options = detectYdtQuestionRegions({ words, lines: [], text: '', imageWidth: 2400, imageHeight: 1350 }).regions
    .filter(r => /^option-[a-e]$/.test(r.id)).sort((a, b) => a.y - b.y);
  assert.deepEqual(options.map(r => r.id), ['option-a', 'option-b', 'option-c', 'option-d', 'option-e']);
  for (const box of options) assert.ok(box.x < .1, `${box.id} stays in the column: ${box.x}`);
  const c = options[2];
  assert.ok(Math.abs(c.y + c.markerAnchor!.y * c.height - .65) < .03, 'C halfway between B and D');
});
