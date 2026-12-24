import { normalizeArabic } from '../ocr/arabicMatcher';
import { wordLikeness } from '../ocr/passageMatcher';

type Letter = 'A' | 'B' | 'C' | 'D' | 'E';
const LETTERS: Letter[] = ['A', 'B', 'C', 'D', 'E'];
const arabicWords = (text: string) => normalizeArabic(text).split(/[^\u0621-\u064A]+/).filter(Boolean);

/** The Arabic of each option the solution writes on its own line ("A) اَلَّذِي – …"), before its explanation. */
function saidOptions(solutionText: string): Array<{ letter: Letter; words: string[] }> {
  return LETTERS.flatMap(letter => {
    const line = new RegExp(`^[\\s\\u200E\\u200F•*-]*${letter}\\s*[).]([^\\n]*)`, 'm').exec(solutionText);
    const words = line ? arabicWords(line[1].split(/[—–:=(“"]/)[0]) : [];
    return words.length ? [{ letter, words }] : [];
  });
}

/**
 * Whether the picture belongs to another question than the solution, or marks another answer: the
 * video would explain one question over the other. Null when they agree or there is too little to
 * compare (at least three options written in both).
 */
export function pictureMismatch(solutionText: string, printed: Array<{ letter: Letter; text: string }>,
  answers: { printed?: Letter; said?: Letter } = {}): string | null {
  const pairs = saidOptions(solutionText).flatMap(({ letter, words }) => {
    const seen = arabicWords(printed.find(o => o.letter === letter)?.text ?? '');
    return seen.length ? [{ words, seen }] : [];
  });
  const alike = pairs.filter(({ words, seen }) =>
    words.filter(w => seen.some(s => s.includes(w) || wordLikeness(w, s) >= .6)).length >= words.length / 2).length;
  if (pairs.length >= 3 && alike <= 1) return 'Görseldeki şıklar çözümdekilerle aynı değil; görsel başka bir soruya ait olabilir.';
  if (answers.printed && answers.said && answers.printed !== answers.said)
    return `Görselde doğru cevap ${answers.printed} olarak işaretli, çözüm metni ${answers.said} diyor.`;
  return null;
}
