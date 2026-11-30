import { signatureFromGray, type TemplateProfile } from './templateProfile';
import type { GrayImage } from './optionInk';

const KEY = 'arapcaydt.templateProfiles.v1';

/** The picture as luminance at the given size (height follows the picture when left out); null outside the browser or on CORS/decode errors. */
export async function imageGray(imageUrl: string, width: number, fixedHeight?: number): Promise<GrayImage | null> {
  if (typeof document === 'undefined' || typeof Image === 'undefined') return null;
  try {
    const img = new Image();
    img.crossOrigin = 'anonymous';
    await new Promise<void>((resolve, reject) => { img.onload = () => resolve(); img.onerror = () => reject(); img.src = imageUrl; });
    const height = fixedHeight ?? Math.max(1, Math.round(width * img.naturalHeight / Math.max(1, img.naturalWidth)));
    const canvas = document.createElement('canvas');
    canvas.width = width; canvas.height = height;
    const ctx = canvas.getContext('2d', { willReadFrequently: true });
    if (!ctx) return null;
    ctx.drawImage(img, 0, 0, width, height);
    const { data } = ctx.getImageData(0, 0, width, height);
    const gray = new Uint8ClampedArray(width * height);
    for (let i = 0; i < gray.length; i++) gray[i] = (data[i * 4] * 299 + data[i * 4 + 1] * 587 + data[i * 4 + 2] * 114) / 1000;
    return { data: gray, width, height };
  } catch {
    return null;
  }
}

/** Luminance signature of the slide's fixed strips; null outside the browser or on CORS/decode errors. */
export async function imageSignature(imageUrl: string): Promise<number[] | null> {
  const image = await imageGray(imageUrl, 192, 108);
  return image && signatureFromGray(image.data, image.width, image.height);
}

export function loadTemplateProfiles(): TemplateProfile[] {
  try {
    const raw = typeof localStorage === 'undefined' ? null : localStorage.getItem(KEY);
    const parsed = raw ? JSON.parse(raw) : [];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export function saveTemplateProfiles(profiles: TemplateProfile[]) {
  try { if (typeof localStorage !== 'undefined') localStorage.setItem(KEY, JSON.stringify(profiles)); } catch { /* optional cache */ }
}
