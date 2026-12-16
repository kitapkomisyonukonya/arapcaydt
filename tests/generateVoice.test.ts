import test from 'node:test';
import assert from 'node:assert/strict';
import { MAX_REQUEST_CHARS, cutShortVoice, missingAudioReason, neededMs } from '../api/gemini/generate';
import { PART_CHARS } from '../src/services/narration/narrationParts';

test('a part always fits the time budget; a 5,000-character text leaves no room for a second model', () => {
  assert.ok(neededMs(PART_CHARS) < 95_000 / 2, 'one part fits the budget with room for a second model');
  assert.ok(neededMs(MAX_REQUEST_CHARS) > 95_000 / 2, 'no second slow try after a long first one');
});

test('a reply without audio says why, for the admin failure list', () => {
  assert.equal(missingAudioReason({ candidates: [{ finishReason: 'OTHER', content: { parts: [{ text: 'x' }] } }] }), 'neden OTHER, yalnız yazı döndü');
  assert.equal(missingAudioReason({ promptFeedback: { blockReason: 'SAFETY' } }), 'engel SAFETY, aday yok');
  assert.equal(missingAudioReason({ candidates: [{}] }), 'ayrıntı yok');
});

test('a used-up best model asks plainly, with today’s count; no answer from Google says so', async () => {
  const { voiceFailure, TopModelUnavailableError, askLowerWith, VOICE_RETRY_MESSAGE } = await import('../src/services/narration/narrationService');
  const daily = voiceFailure(409, { code: 'TOP_MODEL_UNAVAILABLE', reason: 'daily', used: 10, limit: 30, error: 'En üst düzey modelin bugünkü kullanım hakkı bitti.' });
  assert.ok(daily instanceof TopModelUnavailableError);
  let asked: any;
  assert.equal(await askLowerWith(async o => { asked = o; return true; })(daily as InstanceType<typeof TopModelUnavailableError>), true);
  assert.equal(asked.title, 'En üst düzey modelin bugünkü kullanım hakkı bitti');
  assert.match(asked.message, /Bugün 10 \/ 30 ses kullanıldı/);
  assert.doesNotMatch(asked.message, /yedek|olumsuz|telaffuz/i);
  assert.equal(asked.confirmLabel, 'Sonraki modele geç');
  assert.equal(asked.cancelLabel, 'Kapat');

  const quiet = voiceFailure(503, { code: 'GOOGLE_NO_ANSWER', fallbackAllowed: false, error: 'Google’dan cevap gelmedi. Birkaç dakika sonra tekrar deneyin.' });
  assert.ok(!(quiet instanceof TopModelUnavailableError));
  assert.equal(quiet.message, VOICE_RETRY_MESSAGE);
  const refused = voiceFailure(422, { code: 'CONTENT_REFUSED', fallbackAllowed: false, error: 'Google bu metni seslendirmedi.' });
  assert.equal(refused.message, 'Google bu metni seslendirmedi.');
});

test('a blank is never filled in: both prompts tell the voice to keep incomplete sentences', async () => {
  const { STYLE, BLANKS } = await import('../api/gemini/generate');
  assert.ok(STYLE.includes(BLANKS));
  assert.match(BLANKS, /Never fill a blank/);
});

test('a wrong option is read as written: both prompts forbid correcting grammar', async () => {
  const { STYLE, WRONG_ON_PURPOSE } = await import('../api/gemini/generate');
  assert.ok(STYLE.includes(WRONG_ON_PURPOSE));
  assert.match(WRONG_ON_PURPOSE, /wrong on purpose/);
  assert.match(WRONG_ON_PURPOSE, /Never correct/);
});

test('"Sonraki modele geç" is asked once per Google day, then voices go on without asking', async () => {
  const store = new Map<string, string>();
  (globalThis as any).localStorage = { getItem: (k: string) => store.get(k) ?? null, setItem: (k: string, v: string) => void store.set(k, v) };
  try {
    const { voiceFailure, askLowerWith, lowerModelAgreedToday, voiceQuotaDay } = await import('../src/services/narration/narrationService');
    const daily = voiceFailure(409, { code: 'TOP_MODEL_UNAVAILABLE', used: 10, limit: 30 }) as any;
    let asked = 0;
    assert.equal(await askLowerWith(async () => { asked++; return false; })(daily), false);
    assert.equal(lowerModelAgreedToday(), false, 'Kapat is not remembered');
    assert.equal(await askLowerWith(async () => { asked++; return true; })(daily), true);
    assert.equal(await askLowerWith(async () => { asked++; return true; })(daily), true);
    assert.equal(asked, 2, 'not asked again after agreeing');
    assert.equal(lowerModelAgreedToday(), true);
    // The next Google day asks again.
    store.set([...store.keys()][0], voiceQuotaDay(new Date(Date.now() - 86_400_000)));
    assert.equal(lowerModelAgreedToday(), false);
  } finally {
    delete (globalThis as any).localStorage;
  }
});

test('a voice cut off far before the end of its text is not kept; short sentences and slow reading are', () => {
  assert.equal(cutShortVoice(1.04, 380), true, 'a whole solution in one second');
  assert.equal(cutShortVoice(3.84, 560), true);
  assert.equal(cutShortVoice(54.4, 380), false);
  assert.equal(cutShortVoice(0.6, 12), false, 'a re-voiced short sentence');
  assert.equal(cutShortVoice(12, 380), false, 'fast but whole');
});
