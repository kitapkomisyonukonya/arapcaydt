import test from 'node:test';
import assert from 'node:assert/strict';
import { pictureMismatch } from '../src/services/pipeline/pictureCheck';

const printed = (...texts: string[]) => texts.map((text, i) => ({ letter: 'ABCDE'[i] as 'A', text: `${'ABCDE'[i]}) ${text}` }));
const solution = [
  'Soruya bakalım.', 'A) الَّذِي – tekil erkek için kullanılır.', 'B) الَّتِي: tekil dişi için.', 'C) اللَّذَانِ (ikil) olmaz.',
  'D) الَّذِينَ – çoğul, cümleye uyar.', 'E) اللَّاتِي – çoğul dişi.', 'Doğru cevap D şıkkı.',
].join('\n');
const own = printed('الذى', 'التي', 'اللذان', 'الذين', 'اللاتي');

test('the solution’s own picture is accepted, also when harakat or a letter are read differently', () => {
  assert.equal(pictureMismatch(solution, own, { printed: 'D', said: 'D' }), null);
});

test('a picture from another set is caught by its options, even when the answer letter is the same', () => {
  const other = printed('أبوك', 'أخيك', 'حماها', 'ذو', 'فاك');
  assert.match(pictureMismatch(solution, other, { printed: 'D', said: 'D' })!, /^Görseldeki şıklar çözümdekilerle aynı değil/);
});

test('the same question whose picture marks another answer than the text is caught', () => {
  assert.equal(pictureMismatch(solution, own, { printed: 'C', said: 'D' }), 'Görselde doğru cevap C olarak işaretli, çözüm metni D diyor.');
  assert.equal(pictureMismatch(solution, own, { said: 'D' }), null, 'a picture that marks no answer says nothing');
});

test('too little to compare says nothing: options not written out, or explained in Turkish', () => {
  const other = printed('أبوك', 'أخيك', 'حماها', 'ذو', 'فاك');
  assert.equal(pictureMismatch('A şıkkı olmaz. B şıkkı الَّتِي olmaz. Doğru cevap D şıkkı.', other), null);
  assert.equal(pictureMismatch('A) Bu kelime uymaz.\nB) الَّتِي olmaz.\nC) Uymaz.\nD) الَّذِينَ uyar.\nE) Uymaz.', other), null);
});
