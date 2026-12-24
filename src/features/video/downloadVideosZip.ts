import type { QuestionProject } from '../../types';
import { createZip, zipSafeName, type ZipEntry } from '../../services/zip';
import { saveFile } from '../../services/narration/browserMedia';
import { database } from '../../services/supabase';
import { projectRepository } from '../projects/projectRepository';
import { exportProjectVideo } from './exportProjectVideo';
import { videoInfoCsv } from './videoInfo';

/** Voice and marks are there: its video can be drawn. */
export const hasVideo = (p: QuestionProject) => !!(p.imageUrl && (p.narrationSource?.audioUrl || p.audioNarration?.audioUrl) && p.videoConfig.timelineActions?.length);

/** A name used before gets a number, so no file in the ZIP hides another. */
export function uniqueName(name: string, used: Set<string>): string {
  let next = name;
  for (let k = 2; used.has(next); k++) next = name.replace(/(\.[^.]+)?$/, ` (${k})$1`);
  used.add(next);
  return next;
}

/** Draws the chosen questions' MP4s one by one and downloads them as one ZIP, with their list for Excel. */
export async function downloadVideosZip(ids: string[], onProgress: (number: number, percent: number) => void, signal?: AbortSignal) {
  const entries: ZipEntry[] = [], done: QuestionProject[] = [], skipped: string[] = [], used = new Set<string>();
  for (const [k, id] of ids.entries()) {
    if (signal?.aborted) break;
    onProgress(k + 1, 0);
    const project = await projectRepository.getById(id);
    if (!project || !hasVideo(project)) { skipped.push(project?.title || 'Açılamayan soru'); continue; }
    let blob: Blob;
    try { blob = await exportProjectVideo(project, percent => onProgress(k + 1, percent), signal); }
    // Stopped: the videos finished so far are still downloaded.
    catch (e) { if (signal?.aborted) break; throw new Error(`${project.title}: ${e instanceof Error ? e.message : 'video hazırlanamadı.'}`); }
    entries.push({ name: uniqueName(`${zipSafeName([project.examName?.trim(), project.title?.trim()].filter(Boolean).join(' – '))}.mp4`, used), data: new Uint8Array(await blob.arrayBuffer()) });
    done.push(project);
    await projectRepository.save({ ...project, completedAt: new Date().toISOString() }).catch(() => undefined);
    await Promise.resolve(database().rpc('record_video_export', { project_id: id })).catch(() => undefined);
  }
  if (!done.length) throw new Error(signal?.aborted ? 'Durduruldu; hiç video hazırlanmamıştı.' : 'Seçilen soruların hiçbiri videoya hazır değil. Önce seslerini ve işaretlerini hazırlayın.');
  entries.push({ name: 'video-bilgileri.csv', data: new TextEncoder().encode(videoInfoCsv(done)) });
  const names = new Set(done.map(p => p.examName?.trim() || ''));
  saveFile(createZip(entries), `${zipSafeName([...names][0] && names.size === 1 ? [...names][0] : 'Sorularım')} – videolar.zip`);
  return { done: done.length, skipped };
}
