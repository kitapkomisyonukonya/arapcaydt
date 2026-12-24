import test from 'node:test';
import assert from 'node:assert/strict';
import { adviceFor, assessReadiness, CURRENT_PIPELINE_VERSION } from '../src/features/question-editor/readiness';
import type { QuestionProject, VideoAction } from '../src/types';

const option = (l: string) => ({ id: `option-${l}`, type: `option-${l}`, label: l, x: 0, y: 0, width: .1, height: .1 }) as any;
const project = (over: Partial<QuestionProject['videoConfig']> = {}, extra: Partial<QuestionProject> = {}) => ({
  id: 'p', title: 't', examYear: '', questionNumber: 1, category: 'soru-coz', correctAnswer: 'C', status: 'video_ready',
  createdAt: '', updatedAt: '', imageUrl: 'x', solutionText: 'A şıkkı olmaz. Doğru cevap C.',
  videoConfig: { aspectRatio: '16:9', fps: 30, backgroundColor: '#fff', showWatermark: false, annotations: [],
    regions: 'abcde'.split('').map(option), pipelineVersion: CURRENT_PIPELINE_VERSION, timingQuality: 'word-aligned',
    timelineActions: [{ id: 'c', type: 'correct', targetRegionId: 'option-c', start: 3, duration: 2 }] as VideoAction[], warnings: [], ...over },
  ...extra,
}) as QuestionProject;

test('complete, word-aligned question with the check on the selected answer is ready', () => {
  const r = assessReadiness(project());
  assert.equal(r.level, 'ready');
  assert.ok(r.items.every(i => i.status === 'ok'));
});

test('check on the wrong option, missing check, or text/answer mismatch blocks publishing', () => {
  const wrong = assessReadiness(project({ timelineActions: [{ id: 'c', type: 'correct', targetRegionId: 'option-b', start: 1, duration: 1 }] }));
  assert.equal(wrong.level, 'blocked');
  assert.equal(wrong.items.find(i => i.id === 'answer')!.action, 'timing');
  assert.equal(assessReadiness(project({ timelineActions: [] })).level, 'blocked');
  const mismatch = assessReadiness(project({}, { solutionText: 'Doğru cevap D.' }));
  assert.equal(mismatch.items.find(i => i.id === 'script')!.action, 'text');
  assert.equal(assessReadiness(project({ pipelineVersion: 4 })).items.find(i => i.id === 'plan')!.action, 'regenerate');
});

test('missing options and unread Arabic are warnings; four-option questions are complete', () => {
  const missing = assessReadiness(project({ regions: 'abce'.split('').map(option) }));
  assert.equal(missing.level, 'check');
  assert.match(missing.items[0].label, /Eksik şık: D/);
  const lgs = assessReadiness(project({ regions: 'abcd'.split('').map(option) }));
  assert.equal(lgs.items[0].status, 'ok');
  const saysE = assessReadiness(project({ regions: 'abcd'.split('').map(option) }, { solutionText: 'E şıkkı olmaz. Doğru cevap C.' }));
  assert.equal(saysE.items[0].status, 'warn');
  const arabic = assessReadiness(project({ warnings: ['Görselde eşleştirilemeyen Arapça kelimeler: فِي، مِنْ. Görselde bulunanları …'] }));
  assert.match(arabic.items.find(i => i.id === 'arabic')!.label, /2 Arapça/);
  assert.equal(assessReadiness(project({ timingQuality: 'anchored' })).level, 'check');
  assert.equal(assessReadiness(project({ timingQuality: 'approximate' })).level, 'blocked');
});

test('ticks on premises (I, II, III) do not count as a second answer', () => {
  const premise = (n: number) => ({ id: `manual-box-${n}`, type: 'keyword', label: 'I', x: 0, y: .1 * n, width: .1, height: .05 }) as any;
  const r = assessReadiness(project({
    regions: [...'abcde'.split('').map(option), premise(1), premise(2)],
    timelineActions: [
      { id: 'p1', type: 'correct', targetRegionId: 'manual-box-1', start: 1, duration: 9 },
      { id: 'p2', type: 'correct', targetRegionId: 'manual-box-2', start: 2, duration: 8 },
      { id: 'c', type: 'correct', targetRegionId: 'option-c', start: 3, duration: 2 },
    ] as VideoAction[],
  }));
  assert.equal(r.items.find(i => i.id === 'answer')!.status, 'ok');
  assert.equal(r.level, 'ready');
});

test('notes from "İşaretleri hazırla" become one plain line with a button, never twice', () => {
  const paragraph = 'Çözümdeki Arapça paragraf (“مُنْذُ سِنٍّ مُبَكِّرَةٍ…”, 42 kelime) görselde bulunamadı; görselde 12 Arapça kelime okundu (Google Vision). Altını ▁ aracıyla satır satır çizebilirsiniz.';
  const r = assessReadiness(project({ warnings: [paragraph, 'Şu şıklar bulunamadı: E. Önizlemede…', 'Bazı ifadelerin süreleri komşu ses kelimelerinden hesaplandı.'] }));
  const notes = r.items.filter(i => i.id === 'paragraph' || i.id === 'note');
  assert.equal(notes.length, 1, 'options and timing are already said by their own checks');
  assert.equal(notes[0].label, 'Arapça paragrafın (“مُنْذُ سِنٍّ مُبَكِّرَةٍ…”) altı çizilemedi. Görselde satır satır çizebilirsiniz.');
  assert.equal(notes[0].action, 'regions');
  assert.equal(r.level, 'check');
  assert.equal(adviceFor('Çözüm metni D diyor; seçili cevap C idi. Video sesle uyumlu olması için D şıkkını işaretler.')!.label,
    'Seçili cevap C idi; çözüm metni D dediği için D işaretlendi.');
  const wrongPicture = assessReadiness(project({ warnings: ['Görseldeki şıklar çözümdekilerle aynı değil; görsel başka bir soruya ait olabilir.'] }));
  assert.equal(wrongPicture.level, 'blocked', 'a picture of another question must be fixed before publishing');
  assert.equal(adviceFor('Görselde doğru cevap C olarak işaretli, çözüm metni D diyor.')!.status, 'fail');
  assert.equal(adviceFor('Yeni bir not.')!.label, 'Yeni bir not.', 'an unknown note is still shown');
});
