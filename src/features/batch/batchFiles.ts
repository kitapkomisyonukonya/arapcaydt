import { readZip, type ZipEntry } from '../../services/zip';
import { splitSolutions, questionNumberFromFileName } from './batchPlan';

/** What the batch page can take, whichever box it is dropped on. */
export const BATCH_FILES = '.png,.jpg,.jpeg,.webp,.mp3,.txt,.md,.docx,.zip';
const IMAGE = /\.(png|jpe?g|webp)$/i, AUDIO = /\.mp3$/i, TEXT = /\.(txt|md|docx)$/i;
const TYPES: Record<string, string> = { png: 'image/png', jpg: 'image/jpeg', jpeg: 'image/jpeg', webp: 'image/webp', mp3: 'audio/mpeg' };

export interface SortedFiles { images: File[]; audios: File[]; texts: File[]; left: string[] }

/** A mixed heap of files (a folder's, a ZIP's) sorted by kind; `left` are names nothing can be done with. */
export async function sortBatchFiles(files: File[]): Promise<SortedFiles> {
  const sorted: SortedFiles = { images: [], audios: [], texts: [], left: [] };
  for (const file of files) {
    // Hidden files the computer leaves in folders (.DS_Store, Thumbs.db, an open Word file's "~$…") are not worth a word.
    if (/^(\.|~\$)|^(thumbs\.db|desktop\.ini)$/i.test(file.name)) continue;
    if (IMAGE.test(file.name)) sorted.images.push(file);
    else if (AUDIO.test(file.name)) sorted.audios.push(file);
    else if (TEXT.test(file.name)) sorted.texts.push(file);
    else if (/\.zip$/i.test(file.name)) {
      const inside = await sortBatchFiles(filesOf(await readZip(await file.arrayBuffer())));
      for (const kind of ['images', 'audios', 'texts', 'left'] as const) (sorted[kind] as unknown[]).push(...inside[kind]);
    }
    else sorted.left.push(file.name);
  }
  return sorted;
}

/** The files packed in a ZIP, without their folders. */
const filesOf = (entries: ZipEntry[]) => entries.filter(e => !/(^|\/)(__MACOSX\/|\.)/.test(e.name)).map(e => {
  const name = e.name.split('/').pop()!;
  return new File([e.data as Uint8Array<ArrayBuffer>], name, { type: TYPES[name.split('.').pop()!.toLowerCase()] || '' });
});

/** Files added to the ones already chosen; a file of the same name takes the old one's place. */
export const addFiles = (chosen: File[], added: File[]) => {
  const names = new Set(added.map(f => f.name));
  return [...chosen.filter(f => !names.has(f.name)), ...added];
};

/**
 * The solution text of the chosen files (Word or plain text). Several files are one question each when
 * they have no "Soru 3" heading of their own: the number in the file's name becomes the heading.
 */
export async function readSolutionFiles(files: File[]): Promise<string> {
  const texts = await Promise.all(files.map(async file => {
    const text = /\.docx$/i.test(file.name) ? await readDocx(await file.arrayBuffer()) : await file.text();
    const number = files.length > 1 && !splitSolutions(text).length ? questionNumberFromFileName(file.name) : null;
    return number === null ? text : `Soru ${number}\n${text}`;
  }));
  return texts.join('\n\n');
}

const decodeXml = (s: string) => s.replace(/&(?:#x([0-9a-f]+)|#(\d+)|(lt|gt|quot|apos|amp));/gi, (_, hex, dec, name) =>
  hex ? String.fromCodePoint(parseInt(hex, 16)) : dec ? String.fromCodePoint(Number(dec)) : ({ lt: '<', gt: '>', quot: '"', apos: "'", amp: '&' } as Record<string, string>)[name.toLowerCase()]);
const val = (xml: string, tag: string) => xml.match(new RegExp(`<w:${tag}\\b[^>]*?w:val="([^"]*)"`))?.[1];

/** A number as the list prints it (1, A, a, I, i). */
function listNumber(n: number, format = 'decimal'): string {
  const letter = String.fromCharCode(64 + ((n - 1) % 26 + 1));
  const roman = () => { let left = n, out = ''; for (const [v, s] of [[10, 'X'], [9, 'IX'], [5, 'V'], [4, 'IV'], [1, 'I']] as const) while (left >= v) { out += s; left -= v; } return out; };
  switch (format) {
    case 'upperLetter': return letter;
    case 'lowerLetter': return letter.toLowerCase();
    case 'upperRoman': return roman();
    case 'lowerRoman': return roman().toLowerCase();
    default: return String(n);
  }
}

/**
 * The text of a Word document, one line per paragraph. Word turns a typed "A) …" into a list and keeps
 * the letter out of the text; the list's own numbering is written back, so options keep their letters.
 */
export async function readDocx(buffer: ArrayBuffer): Promise<string> {
  const files = new Map((await readZip(buffer).catch(() => [])).map(e => [e.name, e.data]));
  const read = (name: string) => { const data = files.get(name); return data ? new TextDecoder().decode(data) : ''; };
  const body = read('word/document.xml');
  if (!body) throw new Error('Bu Word dosyası okunamadı. Dosyayı Word’de açıp .docx olarak yeniden kaydedin.');
  const numbering = read('word/numbering.xml');
  const lists = new Map([...numbering.matchAll(/<w:abstractNum\b[^>]*w:abstractNumId="(\d+)"[\s\S]*?<\/w:abstractNum>/g)].map(m => [m[1],
    new Map([...m[0].matchAll(/<w:lvl\b[^>]*w:ilvl="(\d+)"[\s\S]*?<\/w:lvl>/g)].map(l => [Number(l[1]),
      { start: Number(val(l[0], 'start') ?? 1), format: val(l[0], 'numFmt'), text: decodeXml(val(l[0], 'lvlText') ?? '') }]))]));
  const nums = new Map([...numbering.matchAll(/<w:num\b[^>]*w:numId="(\d+)"[\s\S]*?<\/w:num>/g)].map(m => [m[1], val(m[0], 'abstractNumId') ?? '']));
  const counts = new Map<string, number[]>();
  const label = (paragraph: string) => {
    const props = paragraph.match(/<w:numPr>[\s\S]*?<\/w:numPr>/)?.[0];
    const id = props && val(props, 'numId'), level = Number((props && val(props, 'ilvl')) || 0);
    const list = id ? lists.get(nums.get(id) ?? '') : undefined, style = list?.get(level);
    if (!id || !list || !style || style.format === 'bullet' || style.format === 'none') return '';
    const count = counts.get(id) ?? [];
    count[level] = (count[level] ?? style.start - 1) + 1;
    count.length = level + 1;
    counts.set(id, count);
    return `${style.text.replace(/%(\d)/g, (_, k) => listNumber(count[Number(k) - 1] ?? 1, list.get(Number(k) - 1)?.format))} `;
  };
  return [...body.matchAll(/<w:p\b(?:[^>]*\/>|[^>]*>([\s\S]*?)<\/w:p>)/g)].map(([, p = '']) => label(p)
    + [...p.matchAll(/<w:t\b[^>]*>([\s\S]*?)<\/w:t>|<w:(tab|br|cr)\b[^>]*\/>/g)].map(m => m[2] ? (m[2] === 'tab' ? '\t' : '\n') : decodeXml(m[1])).join('')).join('\n').trim();
}
