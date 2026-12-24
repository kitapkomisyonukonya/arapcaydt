import test from 'node:test';
import assert from 'node:assert/strict';
import { addFiles, readDocx, readSolutionFiles, sortBatchFiles } from '../src/features/batch/batchFiles';
import { buildBatchPlan } from '../src/features/batch/batchPlan';
import { createZip } from '../src/services/zip';
import { uniqueName } from '../src/features/video/downloadVideosZip';

const bytes = (s: string) => new TextEncoder().encode(s);
const paragraph = (text: string, list = '') => `<w:p w:rsidR="1"><w:pPr>${list}</w:pPr>${text.split('|').map(t => `<w:r><w:t xml:space="preserve">${t}</w:t></w:r>`).join('')}</w:p>`;
const item = (id: number) => `<w:numPr><w:ilvl w:val="0"/><w:numId w:val="${id}"/></w:numPr>`;
const NUMBERING = `<w:numbering><w:abstractNum w:abstractNumId="4" x="1"><w:lvl w:ilvl="0"><w:start w:val="1"/><w:numFmt w:val="upperLetter"/><w:lvlText w:val="%1)"/></w:lvl></w:abstractNum>
<w:num w:numId="1" w:rsid="2"><w:abstractNumId w:val="4"/></w:num><w:num w:numId="2"><w:abstractNumId w:val="4"/></w:num></w:numbering>`;
async function docx(body: string) {
  return new File([createZip([{ name: 'word/document.xml', data: bytes(`<w:document><w:body>${body}</w:body></w:document>`) }, { name: 'word/numbering.xml', data: bytes(NUMBERING) }])], 'çözümler.docx');
}

test('a Word document is read line by line, and the letters Word turned into a list come back', async () => {
  const file = await docx(paragraph('Soru 1') + paragraph('Şıkları |inceleyelim &amp; bakalım:') + paragraph('ثُمَّ — Olmaz.', item(1)) + paragraph('وَ — Olabilir.', item(1))
    + '<w:p/>' + paragraph('Soru 2') + paragraph('بَلْ — Olmaz.', item(2)) + '<w:p><w:r><w:t>Doğru cevap:</w:t><w:tab/><w:t>A</w:t><w:br/><w:t>Bitti.</w:t></w:r></w:p>');
  assert.equal(await readDocx(await file.arrayBuffer()), 'Soru 1\nŞıkları inceleyelim & bakalım:\nA) ثُمَّ — Olmaz.\nB) وَ — Olabilir.\n\nSoru 2\nA) بَلْ — Olmaz.\nDoğru cevap:\tA\nBitti.');
  await assert.rejects(readDocx(bytes('eski word').buffer as ArrayBuffer), /Word dosyası okunamadı/);
});

test('a mixed folder or ZIP is sorted by kind, whichever box it is dropped on', async () => {
  const zip = new File([createZip([{ name: 'deneme/soru_2.png', data: bytes('x') }, { name: '__MACOSX/deneme/._soru_2.png', data: bytes('x') }, { name: 'deneme/soru_2.mp3', data: bytes('x') }])], 'deneme.zip');
  const sorted = await sortBatchFiles([new File(['x'], 'soru_1.JPG'), zip, new File(['Soru 1\n…'], 'çözüm.txt'), new File(['x'], 'plan.pdf'), new File(['x'], '.DS_Store'), new File(['x'], '~$çözüm.docx')]);
  assert.deepEqual([sorted.images.map(f => f.name), sorted.audios.map(f => f.name), sorted.texts.map(f => f.name), sorted.left],
    [['soru_1.JPG', 'soru_2.png'], ['soru_2.mp3'], ['çözüm.txt'], ['plan.pdf']]);
  assert.equal(sorted.images[1].type, 'image/png');
});

test('files added later join the ones chosen; the same name replaces the old file', () => {
  const a = new File(['1'], 'soru_1.png'), b = new File(['2'], 'soru_2.png'), again = new File(['yeni'], 'soru_1.png');
  assert.deepEqual(addFiles([a, b], [again]), [b, again]);
});

test('one solution file per question gets its heading from the file name; a single file stays as it is', async () => {
  assert.equal(await readSolutionFiles([new File(['Birinci.'], 'soru 1.txt'), new File(['Soru 2\nİkinci.'], 'soru 2.txt')]), 'Soru 1\nBirinci.\n\nSoru 2\nİkinci.');
  assert.equal(await readSolutionFiles([new File(['Metin'], 'soru 1.txt')]), 'Metin');
});

test('files without a number are matched in the order of their names only when asked', () => {
  const text = 'Soru 1\nDoğru cevap A.\nSoru 2\nDoğru cevap B.\nSoru 3\nDoğru cevap C.';
  const files = [{ name: 'Ekran görüntüsü 2026-12-24 213010.png' }, { name: 'soru_2.png' }, { name: 'Ekran görüntüsü 2026-12-24 212955.png' }];
  const plain = buildBatchPlan(files, text);
  assert.deepEqual([plain.unmatched.length, plain.orderable, plain.items.map(i => i.image?.name)], [2, true, [undefined, 'soru_2.png', undefined]]);
  const ordered = buildBatchPlan(files, text, [], true);
  assert.deepEqual([ordered.unmatched, ordered.items.map(i => i.image?.name)], [[], [files[2].name, 'soru_2.png', files[0].name]]);
  assert.equal(buildBatchPlan([files[1]], text).orderable, false);
});

test('two videos of the same name both stay in the ZIP', () => {
  const used = new Set<string>();
  assert.deepEqual(['Soru 1.mp4', 'Soru 1.mp4', 'Soru 1.mp4'].map(n => uniqueName(n, used)), ['Soru 1.mp4', 'Soru 1 (2).mp4', 'Soru 1 (3).mp4']);
});
