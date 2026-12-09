import test from 'node:test';
import assert from 'node:assert/strict';
import { isEmptyDraft, restoredRows } from '../src/features/batch/batchDraft';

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
