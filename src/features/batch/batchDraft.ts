import type { BatchRowState } from './batchRunner';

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
  exportVideo: boolean;
  asZip: boolean;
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

/**
 * Finished MP4s of this visit stay in memory while the teacher edits a question and comes back
 * (they are already downloaded; they are not written to the browser's storage).
 */
export const batchVideoCache = new Map<string, Record<number, { name: string; blob: Blob }>>();
