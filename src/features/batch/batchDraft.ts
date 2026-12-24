import type { BatchRowState } from './batchRunner';
import type { QuestionProject } from '../../types';
import { signedLinkPath } from '../projects/projectSummary';

/**
 * The batch page's work (chosen files, solution text, settings and each row's state) is kept in the
 * browser, so leaving the page (Sorularım, a question's editor) or reloading does not lose it.
 * Files are stored as they are; IndexedDB keeps File objects.
 */
export interface BatchDraft {
  images: File[];
  audios: File[];
  solutions: string;
  solutionFile: File[];
  category: string;
  examName: string;
  examYear: string;
  generateVoice: boolean;
  /** Older drafts have none: off. */
  opening?: boolean;
  exportVideo: boolean;
  asZip: boolean;
  /** Files without a number are matched in the order of their names. */
  inOrder?: boolean;
  rows: Record<number, BatchRowState>;
}

const ACTIVE: BatchRowState['stage'][] = ['waiting', 'creating', 'voice', 'markers', 'video'];

/** A row that was still running when the page was left is shown stopped, so it can be continued. */
export function restoredRows(rows: Record<number, BatchRowState> = {}): Record<number, BatchRowState> {
  return Object.fromEntries(Object.entries(rows).map(([number, row]) => [number, ACTIVE.includes(row.stage)
    ? { stage: 'stopped' as const, projectId: row.projectId, message: 'Sayfadan çıkıldığı için durdu. “Yarım kalanları tamamla” ile devam edebilirsiniz.' }
    : row]));
}

/** Nothing worth keeping: no files, no text, no started rows. */
export function isEmptyDraft(draft: Pick<BatchDraft, 'images' | 'audios' | 'solutions' | 'rows'>) {
  return !draft.images.length && !draft.audios.length && !draft.solutions.trim() && !Object.keys(draft.rows).length;
}

let connection: Promise<IDBDatabase> | undefined;
function db() {
  return connection ??= new Promise<IDBDatabase>((resolve, reject) => {
    const request = indexedDB.open('arapca-studio-batch', 1);
    request.onupgradeneeded = () => request.result.createObjectStore('drafts');
    request.onsuccess = () => resolve(request.result);
    request.onerror = () => { connection = undefined; reject(request.error); };
  });
}
async function transaction<T>(mode: IDBTransactionMode, run: (store: IDBObjectStore) => IDBRequest<T>) {
  const database = await db();
  return new Promise<T>((resolve, reject) => {
    const tx = database.transaction('drafts', mode), request = run(tx.objectStore('drafts'));
    tx.oncomplete = () => resolve(request.result);
    tx.onerror = () => reject(tx.error); tx.onabort = () => reject(tx.error);
  });
}

export const batchDraftStore = {
  get: (owner: string) => transaction<BatchDraft | undefined>('readonly', s => s.get(owner)),
  put: (owner: string, draft: BatchDraft) => transaction('readwrite', s => s.put(draft, owner)),
  remove: (owner: string) => transaction('readwrite', s => s.delete(owner)),
};

/** A finished MP4 of the batch, with the question it shows and what it was drawn from. */
export interface BatchVideo { name: string; blob: Blob; projectId?: string; source?: string }

/**
 * Finished MP4s of this visit stay in memory while the teacher edits a question and comes back
 * (they are not written to the browser's storage).
 */
export const batchVideoCache = new Map<string, Record<number, BatchVideo>>();

/** Everything an MP4 is drawn from: picture, voice and the marks/settings. Any edit changes it. */
export function videoSource(project: QuestionProject): string {
  const narration = project.narrationSource || project.audioNarration;
  // Stored files are compared by their path: their signed links change on every load.
  const file = (url = '') => signedLinkPath(url) ?? url;
  return stableJson([file(project.imageUrl), file(narration?.audioUrl), narration?.duration || 0, project.videoConfig]);
}

/** JSON with object keys sorted, so the same settings read back from the database give the same text. */
function stableJson(value: unknown): string {
  return JSON.stringify(value, (_key, v) => v && typeof v === 'object' && !Array.isArray(v)
    ? Object.fromEntries(Object.keys(v).sort().map(k => [k, (v as Record<string, unknown>)[k]]))
    : v);
}

/**
 * Before a download, each waiting MP4 is checked against its question as saved now. A question the
 * teacher edited after the batch (marks, voice, picture) is drawn again, so the file never shows the old marks.
 */
export async function refreshEditedVideos(
  list: Record<number, BatchVideo>,
  deps: { load(id: string): Promise<QuestionProject | null>; render(project: QuestionProject, number: number): Promise<Blob> },
): Promise<{ videos: Record<number, BatchVideo>; redrawn: number[]; projects: QuestionProject[] }> {
  const videos = { ...list };
  const redrawn: number[] = [], projects: QuestionProject[] = [];
  for (const [key, video] of Object.entries(list).sort((a, b) => Number(a[0]) - Number(b[0]))) {
    if (!video.projectId) continue;
    const project = await deps.load(video.projectId);
    if (!project) continue;
    projects.push(project);
    const source = videoSource(project);
    if (source === video.source) continue;
    const number = Number(key);
    videos[number] = { ...video, blob: await deps.render(project, number), source };
    redrawn.push(number);
  }
  return { videos, redrawn, projects };
}
