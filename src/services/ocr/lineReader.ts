/// <reference types="vite/client" />
import type { InferenceSession } from 'onnxruntime-web/wasm';
import { LINE_HEIGHT, LINE_STRETCH, lineWords } from './lineDecoder';
import type { OCRResult, OCRWord } from './ocrTypes';
import { slideLabels, type ReadySlide, type SlideBox } from './readySlide';

/**
 * Our own reader for printed lines: PaddleOCR's small Arabic reader (Apache-2.0) trained further on
 * the teachers' slides (see egitim-seti/README in the project files). It is served with the site
 * (2 MB, and 3 MB of engine) and runs in the browser; a slide's lines take about a second.
 */
type Engine = { session: InferenceSession; Tensor: typeof import('onnxruntime-web/wasm').Tensor };
let engine: Promise<Engine> | undefined;
/** Loads the reader once; a failed load is tried again the next time. */
export function loadLineReader(): Promise<Engine> {
  return engine ??= (async () => {
    const [{ env, InferenceSession, Tensor }, { default: model }, { default: wasm }] = await Promise.all([
      import('onnxruntime-web/wasm'), import('./model/satir-okuyucu.onnx?url'), import('onnxruntime-web/ort-wasm-simd-threaded.wasm?url')]);
    env.wasm.numThreads = 1;
    env.wasm.wasmPaths = { wasm };
    return { session: await InferenceSession.create(model, { executionProviders: ['wasm'] }), Tensor };
  })().catch(error => { engine = undefined; throw error; });
}

/** The words printed in one line of the picture, in parts of the picture (0–1), each as high as the line's print. */
async function readLine({ session, Tensor }: Engine, image: HTMLImageElement, line: SlideBox, print: SlideBox): Promise<OCRWord[]> {
  const W = image.naturalWidth, H = image.naturalHeight;
  const x = line.x * W, y = line.y * H, w = Math.max(1, line.width * W), h = Math.max(1, line.height * H);
  const width = Math.max(16, Math.round(w * LINE_HEIGHT / h * LINE_STRETCH));
  const canvas = document.createElement('canvas');
  canvas.width = width; canvas.height = LINE_HEIGHT;
  const ctx = canvas.getContext('2d', { willReadFrequently: true });
  if (!ctx) throw new Error('Görsel okunamadı.');
  ctx.imageSmoothingQuality = 'high';
  ctx.fillStyle = '#fff'; ctx.fillRect(0, 0, width, LINE_HEIGHT);
  ctx.drawImage(image, x, y, w, h, 0, 0, width, LINE_HEIGHT);
  const { data } = ctx.getImageData(0, 0, width, LINE_HEIGHT);
  const gray = new Uint8ClampedArray(width * LINE_HEIGHT);
  for (let i = 0; i < gray.length; i++) gray[i] = (data[i * 4] * 299 + data[i * 4 + 1] * 587 + data[i * 4 + 2] * 114) / 1000;
  const { letters } = await session.run({ line: new Tensor('float32', Float32Array.from(gray), [1, 1, LINE_HEIGHT, width]) });
  return lineWords(letters.data as Float32Array, gray, width).map(word => {
    const left = line.x + word.left / width * line.width, wide = (word.right - word.left) / width * line.width;
    return { text: word.text, confidence: word.confidence, x: left, y: print.y, width: wide, height: print.height,
      pixelX: left * W, pixelY: print.y * H, pixelWidth: wide * W, pixelHeight: print.height * H };
  });
}

/** A ready slide's own text (instruction, sentence, options), line by line. */
export async function readSlide(imageUrl: string, slide: ReadySlide, onLine?: (done: number, all: number) => void): Promise<OCRResult> {
  const image = new Image();
  image.crossOrigin = 'anonymous';
  const [reader] = await Promise.all([loadLineReader(), new Promise<void>((resolve, reject) => {
    image.onload = () => resolve(); image.onerror = () => reject(new Error('Soru görseli yüklenemedi.')); image.src = imageUrl;
  })]);
  const lines = slideLines(slide), words: OCRWord[] = [];
  for (const [k, line] of lines.entries()) {
    onLine?.(k, lines.length);
    words.push(...await readLine(reader, image, line.around, line.print));
  }
  const size = { imageWidth: image.naturalWidth, imageHeight: image.naturalHeight };
  return { engine: 'line', text: words.map(w => w.text).join(' '), ...size, words: [...slideLabels(slide, size), ...words], lines: [] };
}

/** The lines as the reader was trained on them. */
function slideLines(slide: ReadySlide): { print: SlideBox; around: SlideBox }[] {
  const crop = (print: SlideBox, top: number, bottom: number) =>
    ({ print, around: { x: print.x - .004, y: top, width: print.width + .008, height: bottom - top } });
  const pad = (dy: number) => (b: SlideBox) => crop(b, b.y - dy, b.y + b.height + dy);
  // Lines of one size are cut as tall as they usually are, also a line of low letters.
  const even = (lines: SlideBox[]) => {
    const usual = lines.map(b => b.height).sort((a, b) => a - b)[Math.floor(lines.length / 2)];
    return lines.map(b => crop(b, Math.min(b.y, b.y + b.height / 2 - usual / 2) - usual * .12, Math.max(b.y + b.height, b.y + b.height / 2 + usual / 2) + usual * .12));
  };
  if (slide.page) return [slide.instruction, slide.stem, slide.passage || [], slide.options.flatMap(o => o.lines)].flatMap(even);
  return [...slide.instruction.map(pad(.004)), ...slide.stem.map(pad(.006)),
    // An option's row is always as tall, so its letters are always as big.
    ...slide.options.flatMap(o => o.lines.map(b => {
      const middle = o.lines.length === 1 ? o.label.y + o.label.height / 2 : b.y + b.height / 2;
      return crop(b, Math.min(b.y - .003, middle - .036), Math.max(b.y + b.height + .003, middle + .036));
    }))];
}
