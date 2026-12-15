import test from 'node:test';
import assert from 'node:assert/strict';
import { isEmptyDraft, refreshEditedVideos, restoredRows, videoSource } from '../src/features/batch/batchDraft';
import type { QuestionProject } from '../src/types';

test('a batch left mid-run comes back stopped, keeping created questions so they continue instead of doubling', () => {
  const rows = restoredRows({
    1: { stage: 'done', projectId: 'p1', readiness: 'ready' },
    2: { stage: 'voice', projectId: 'p2' },
    3: { stage: 'waiting' },
    4: { stage: 'failed', projectId: 'p4', message: 'Ses üretilemedi.' },
  });
  assert.deepEqual(rows[1], { stage: 'done', projectId: 'p1', readiness: 'ready' });
  assert.equal(rows[2].stage, 'stopped');
  assert.equal(rows[2].projectId, 'p2');
  assert.equal(rows[3].stage, 'stopped');
  assert.equal(rows[3].projectId, undefined);
  assert.deepEqual(rows[4], { stage: 'failed', projectId: 'p4', message: 'Ses üretilemedi.' });
});

test('an untouched batch page is not kept', () => {
  assert.ok(isEmptyDraft({ images: [], audios: [], solutions: '  ', rows: {} }));
  assert.ok(!isEmptyDraft({ images: [], audios: [], solutions: 'Soru 1', rows: {} }));
  assert.ok(!isEmptyDraft({ images: [], audios: [], solutions: '', rows: { 1: { stage: 'done' } } }));
});

test('a batch video is drawn again before download only when its question was edited after the batch', async () => {
  const base = {
    id: 'p1', imageUrl: 'https://x.supabase.co/storage/v1/object/sign/assets/11111111-1111-1111-1111-111111111111/22222222-2222-2222-2222-222222222222/' + 'a'.repeat(64) + '.png?token=one',
    narrationSource: { audioUrl: 'blob:voice', duration: 20 },
    videoConfig: { aspectRatio: '16:9', timelineActions: [{ id: 'u1', type: 'underline', start: 1 }] },
  } as unknown as QuestionProject;
  const old = new Blob(['old']);
  const list = {
    1: { name: 'Soru 01.mp4', blob: old, projectId: 'p1', source: videoSource(base) },
    2: { name: 'Soru 02.mp4', blob: old, projectId: 'p2', source: videoSource({ ...base, id: 'p2' }) },
  };
  // Same question read back: new signed link, keys in another order.
  const reloaded = { ...base, imageUrl: base.imageUrl.replace('token=one', 'token=two'), videoConfig: { timelineActions: [{ start: 1, type: 'underline', id: 'u1' }], aspectRatio: '16:9' } } as unknown as QuestionProject;
  // The teacher removed the batch's underline on question 2.
  const edited = { ...base, id: 'p2', videoConfig: { aspectRatio: '16:9', timelineActions: [] } } as unknown as QuestionProject;
  const rendered: string[] = [];
  const { videos, redrawn } = await refreshEditedVideos(list, {
    load: async id => (id === 'p1' ? reloaded : edited),
    render: async p => { rendered.push(p.id); return new Blob(['new']); },
  });
  assert.deepEqual(redrawn, [2]);
  assert.deepEqual(rendered, ['p2']);
  assert.equal(videos[1].blob, old);
  assert.equal(await videos[2].blob.text(), 'new');
  assert.equal(videos[2].source, videoSource(edited));
});
