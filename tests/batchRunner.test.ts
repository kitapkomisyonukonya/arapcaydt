import test from 'node:test';
import assert from 'node:assert/strict';
import { runBatch, withOpening, VOICE_SPACING_MS, type BatchDeps, type BatchRowState } from '../src/features/batch/batchRunner';
import type { BatchItem } from '../src/features/batch/batchPlan';
import type { QuestionProject } from '../src/types';

type F = { name: string };
const item = (number: number, extra: Partial<BatchItem<F>> = {}): BatchItem<F> =>
  ({ number, image: { name: `soru${number}.png` }, solution: `Soru ${number}\nDoğru cevap B.`, answer: 'B', problems: [], notes: [], ...extra });

function fakeDeps(overrides: Partial<BatchDeps<F>> = {}) {
  let clock = 0, ids = 0;
  const calls: string[] = [];
  const voiceTimes: number[] = [];
  const deps: BatchDeps<F> = {
    readDataUrl: async f => `data:image/png;base64,${f.name}`,
    createProject: async p => { calls.push(`create ${p.questionNumber}`); return { ...p, id: `p${++ids}`, createdAt: '', updatedAt: '' } as QuestionProject; },
    saveProject: async p => p,
    generateVoice: async p => { voiceTimes.push(clock); calls.push(`voice ${p.questionNumber}`); return { audioBase64: 'AA', mimeType: 'audio/mpeg', mode: 'live', durationSeconds: 10, words: [] }; },
    prepareUpload: async (p, f) => { voiceTimes.push(clock); calls.push(`upload ${f.name}`); return { source: { type: 'uploaded', audioUrl: 'x', duration: 9, words: [] }, compat: {} as any }; },
    runPipeline: async (p, declared) => { calls.push(`markers ${p.questionNumber} ${declared}`); clock += 3000;
      return { success: true, regions: ['a', 'b', 'c', 'd', 'e'].map(l => ({ id: `option-${l}`, type: `option-${l}`, label: l, x: 0, y: 0, width: .1, height: .1 })) as any,
        actions: [{ id: 'c', type: 'correct', targetRegionId: 'option-b', start: 1, duration: 1 }], stats: {} as any, duration: 10,
        captions: [], timingQuality: 'word-aligned', warnings: [], deducedCorrectAnswer: 'B' }; },
    exportVideo: async p => { calls.push(`export ${p.questionNumber}`); return new Blob(['mp4']); },
    download: (_b, p) => { calls.push(`download ${p.questionNumber}`); },
    recordExport: async () => {},
    wait: async ms => { clock += ms; },
    now: () => clock,
    ...overrides,
  };
  return { deps, calls, voiceTimes };
}
const collect = () => { const rows = new Map<number, BatchRowState>(); return { rows, update: (n: number, s: BatchRowState) => rows.set(n, s) }; };
const options = { category: 'soru-coz', examName: 'Deneme 3', examYear: '2026', generateVoice: true, exportVideo: true };

test('each question goes project → voice → markers → MP4 in order, with paid voice requests spaced', async () => {
  const { deps, calls, voiceTimes } = fakeDeps();
  const { rows, update } = collect();
  await runBatch([item(1), item(2, { audio: { name: 'soru2.mp3' } })], options, deps, update);
  assert.deepEqual(calls, ['create 1', 'voice 1', 'markers 1 B', 'export 1', 'download 1', 'create 2', 'upload soru2.mp3', 'markers 2 B', 'export 2', 'download 2']);
  assert.ok(voiceTimes[1] - voiceTimes[0] >= VOICE_SPACING_MS);
  assert.equal(rows.get(1)!.stage, 'done');
  assert.equal(rows.get(1)!.readiness, 'ready');
});

test('a failing question does not stop the batch; incomplete items are skipped', async () => {
  const { deps, calls } = fakeDeps({ runPipeline: async p => { if (p.questionNumber === 1) throw new Error('OCR hatası'); return fakeDeps().deps.runPipeline(p); } });
  const { rows, update } = collect();
  await runBatch([item(1), item(2, { problems: ['Görsel yok'] }), item(3)], options, deps, update);
  assert.equal(rows.get(1)!.stage, 'failed');
  assert.equal(rows.get(1)!.message, 'OCR hatası');
  assert.ok(rows.get(1)!.projectId, 'the created project stays available for the editor');
  assert.equal(rows.get(2)!.stage, 'skipped');
  assert.equal(rows.get(3)!.stage, 'done');
  assert.ok(!calls.includes('create 2'));
});

test('without paid narration, questions without MP3 are created and wait for audio; nothing paid is called', async () => {
  const { deps, calls } = fakeDeps({ generateVoice: async () => { throw new Error('must not be called'); } });
  const { rows, update } = collect();
  await runBatch([item(1)], { ...options, generateVoice: false }, deps, update);
  assert.deepEqual(calls, ['create 1']);
  assert.equal(rows.get(1)!.stage, 'done');
  assert.match(rows.get(1)!.message!, /ses bekleniyor/);
});

test('stop leaves remaining questions untouched', async () => {
  const controller = new AbortController();
  const { deps, calls } = fakeDeps({ exportVideo: async () => { controller.abort(); throw new DOMException('iptal', 'AbortError'); } });
  const { rows, update } = collect();
  await runBatch([item(1), item(2)], options, deps, update, controller.signal);
  assert.equal(rows.get(1)!.stage, 'stopped');
  assert.equal(rows.get(2)!.stage, 'stopped');
  assert.ok(!calls.includes('create 2'));
});

test('generated speech gets exact timings, falls back to Whisper, and survives both failing', async () => {
  const gemini = { provider: 'gemini' as const, audioBase64: 'AA', mimeType: 'audio/wav', mode: 'live' as const, durationSeconds: 10, words: [] };
  const words = [{ text: 'Doğru', start: 1, end: 1.4 }];
  const run = async (overrides: Partial<BatchDeps<F>>) => {
    const saved: QuestionProject[] = [];
    const { deps } = fakeDeps({ generateVoice: async () => gemini, saveProject: async p => { saved.push(p); return p; }, ...overrides });
    await runBatch([item(1)], { ...options, exportVideo: false }, deps, collect().update);
    return saved.map(p => p.narrationSource?.timingSource);
  };
  const exact = await run({ alignGeneratedVoice: async () => ({ words, timingSource: 'gemini-transcribe' }) });
  assert.ok(exact.includes('gemini-transcribe'));
  const local = await run({ alignGeneratedVoice: async () => { throw new Error('429'); }, alignGeneratedVoiceLocal: async () => words });
  assert.ok(local.includes('whisper'));
  const none = await run({ alignGeneratedVoice: async () => { throw new Error('429'); }, alignGeneratedVoiceLocal: async () => { throw new Error('no model'); } });
  assert.ok(!none.includes('whisper') && !none.includes('gemini-transcribe'), 'approximate timing; the batch still finishes');
});

test('word timings land on both the narration and its legacy copy', async () => {
  const { withWordTimings } = await import('../src/features/question-editor/projectUpdates');
  const words = [{ text: 'ذَهَبَ', start: 0.5, end: 0.9 }];
  const project = { narrationSource: { type: 'gemini', audioUrl: 'u', duration: 3, words: [] }, audioNarration: { audioUrl: 'u', words: [] } } as any;
  const next = withWordTimings(project, words, 'forced-alignment');
  assert.equal(next.narrationSource?.timingSource, 'forced-alignment');
  assert.deepEqual(next.audioNarration?.wordAlignments, [{ word: 'ذَهَبَ', start: 0.5, end: 0.9 }]);
  assert.deepEqual(withWordTimings({} as any, words, 'whisper'), { narrationSource: undefined, audioNarration: undefined });
});

test('continuing a stopped batch reuses its questions and keeps their approved voice', async () => {
  const saved: Record<string, QuestionProject> = {
    p7: { id: 'p7', questionNumber: 1, solutionText: 'x', imageUrl: 'img', audioApproved: true, narrationSource: { type: 'gemini', audioUrl: 'a', duration: 9, isApproved: true } } as any,
  };
  const { deps, calls } = fakeDeps({ loadProject: async id => saved[id] ?? null });
  const { rows, update } = collect();
  await runBatch([item(1), item(2)], options, deps, update, undefined, { 1: 'p7', 2: 'gone' });
  assert.deepEqual(calls, ['markers 1 B', 'export 1', 'download 1', 'create 2', 'voice 2', 'markers 2 B', 'export 2', 'download 2'],
    'question 1 continues without a new project or voice request; a deleted one is created again');
  assert.equal(rows.get(1)!.projectId, 'p7');
});

test('"Soruya bakalım." starts each solution that will be voiced, once; an MP3 question keeps its own text', async () => {
  assert.equal(withOpening('Cümlede boşluğa ne gelir?'), 'Soruya bakalım. Cümlede boşluğa ne gelir?');
  assert.equal(withOpening('  Soruya bakalım. Cümlede'), '  Soruya bakalım. Cümlede');
  const texts: string[] = [];
  const { deps } = fakeDeps({ createProject: async p => { texts.push(p.solutionText); return { ...p, id: `p${texts.length}`, createdAt: '', updatedAt: '' } as QuestionProject; } });
  await runBatch([item(1), item(2, { audio: { name: 'soru2.mp3' } })], { ...options, opening: true }, deps, collect().update);
  assert.deepEqual(texts, ['Soruya bakalım. Soru 1\nDoğru cevap B.', 'Soru 2\nDoğru cevap B.']);
});

test('a picture of another question is held back before a voice is made; continuing goes on with it', async () => {
  const projects = new Map<string, QuestionProject>();
  const { deps, calls } = fakeDeps({ checkPicture: async p => p.questionNumber === 1 ? 'Görseldeki şıklar çözümdekilerle aynı değil.' : null,
    loadProject: async id => projects.get(id) ?? null });
  const create = deps.createProject;
  deps.createProject = async p => { const made = await create(p); projects.set(made.id, made); return made; };
  const { rows, update } = collect();
  await runBatch([item(1), item(2)], options, deps, update);
  assert.equal(rows.get(1)!.stage, 'stopped');
  assert.match(rows.get(1)!.message!, /Ses hakkı harcanmadı/);
  assert.equal(rows.get(2)!.stage, 'done');
  assert.ok(!calls.includes('voice 1') && calls.includes('voice 2'));
  await runBatch([item(1)], options, deps, update, undefined, { 1: rows.get(1)!.projectId! });
  assert.equal(rows.get(1)!.stage, 'done');
  assert.equal(calls.filter(c => c === 'voice 1').length, 1);
});
