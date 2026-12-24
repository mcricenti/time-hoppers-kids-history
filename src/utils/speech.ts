import {
  getSelectedFamilyVoice,
  playWithFamilyVoice,
  stopFamilyVoiceAudio,
} from './familyVoice';
import {
  cleanTextForSpeech,
  endReading,
  estimateReadingMs,
  estimateWordIndex,
  getReading,
  setReadingWord,
  startReading,
  wordIndexAtChar,
} from './readAlong';

export { cleanTextForSpeech };

let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerAttached = false;
/** Module-level reference prevents Chrome & Safari from garbage-collecting utterances mid-speech. */
let activeUtterance: SpeechSynthesisUtterance | null = null;
let keepAliveTimer: number | null = null;
let wordTimer: ReturnType<typeof setInterval> | null = null;
let lastSpeechStatus = 'idle';

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function isAppleMobileDevice(): boolean {
  if (typeof navigator === 'undefined') return false;
  const ua = navigator.userAgent || '';
  if (/iPad|iPhone|iPod/i.test(ua)) return true;
  // iPadOS 13+ reports Macintosh in UA with multi-touch support
  return /Macintosh/i.test(ua) && (navigator.maxTouchPoints ?? 0) > 1;
}

function clearKeepAlive(): void {
  if (keepAliveTimer !== null) {
    window.clearInterval(keepAliveTimer);
    keepAliveTimer = null;
  }
}

function clearWordTimer(): void {
  if (wordTimer !== null) {
    clearInterval(wordTimer);
    wordTimer = null;
  }
}

/**
 * Lights up each word as the device's voice says it. Most voices report every word;
 * for one that doesn't, the word is estimated from the time since the voice started.
 */
function followUtterance(utterance: SpeechSynthesisUtterance, cleaned: string, ticket: string[]): void {
  let reported = false;

  const onStart = () => {
    clearWordTimer();
    setReadingWord(ticket, 0);
    const startedAt = Date.now();
    const totalMs = estimateReadingMs(ticket, utterance.rate || 1);
    wordTimer = setInterval(() => {
      const elapsed = Date.now() - startedAt;
      // Give the voice a moment to report its first words before guessing.
      if (reported || elapsed < 700) return;
      setReadingWord(ticket, estimateWordIndex(ticket, elapsed / totalMs));
    }, 90);
  };

  utterance.addEventListener?.('start', onStart);
  utterance.addEventListener?.('boundary', (ev) => {
    if (ev.name && ev.name !== 'word') return;
    // Some voices report only the very start; that alone isn't following along.
    if (ev.charIndex > 0) reported = true;
    setReadingWord(ticket, wordIndexAtChar(cleaned, ev.charIndex));
  });
  const stop = () => {
    // A cancelled voice can finish after the next one starts, so only touch our own reading.
    if (getReading()?.words !== ticket) return;
    clearWordTimer();
    endReading(ticket);
  };
  utterance.addEventListener?.('end', stop);
  utterance.addEventListener?.('error', stop);
}

function ensureVoicesLoaded(): SpeechSynthesisVoice[] {
  if (!isSpeechSupported()) return [];
  try {
    const current = window.speechSynthesis.getVoices();
    if (current.length > 0) {
      cachedVoices = current;
    }
    if (!voicesListenerAttached && typeof window.speechSynthesis.addEventListener === 'function') {
      voicesListenerAttached = true;
      window.speechSynthesis.addEventListener('voiceschanged', () => {
        const updated = window.speechSynthesis.getVoices();
        if (updated.length > 0) cachedVoices = updated;
      });
    }
  } catch {
    // Ignore browser speech initialization quirks
  }
  return cachedVoices;
}

export function getSpeechDebugInfo(): { supported: boolean; voiceCount: number; status: string } {
  if (!isSpeechSupported()) return { supported: false, voiceCount: 0, status: 'unsupported' };
  return {
    supported: true,
    voiceCount: ensureVoicesLoaded().length,
    status: lastSpeechStatus,
  };
}

export function stopSpeaking(): void {
  stopFamilyVoiceAudio();
  clearKeepAlive();
  clearWordTimer();
  endReading();
  activeUtterance = null;
  if (!isSpeechSupported()) return;
  try {
    if (window.speechSynthesis.speaking || window.speechSynthesis.pending) {
      window.speechSynthesis.cancel();
    }
  } catch {
    // Ignore Safari cancel quirks
  }
}

function pickDesktopEnglishVoice(): SpeechSynthesisVoice | null {
  const voices = ensureVoicesLoaded();
  if (!voices.length) return null;

  const localEnglish = voices.filter(
    (v) => v.localService && v.lang.toLowerCase().startsWith('en'),
  );
  const pool =
    localEnglish.length > 0
      ? localEnglish
      : voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (!pool.length) return null;

  const preferred = pool.find((v) =>
    /samantha|ava|allison|karen|aria|jenny|google us english|natural/i.test(v.name),
  );
  if (preferred) return preferred;

  return pool.find((v) => v.lang.toLowerCase().startsWith('en-us')) ?? pool[0];
}

/**
 * Speaks text synchronously inside the caller's event stack (critical for iPadOS/iOS Safari!).
 * Never uses a setTimeout delay or empty-string primer that breaks Safari user-gesture activation.
 */
export function speak(
  text: string,
  options?: {
    rate?: number;
    onEnd?: () => void;
    onError?: () => void;
  },
): void {
  if (!isSpeechSupported()) {
    lastSpeechStatus = 'unsupported';
    options?.onEnd?.();
    return;
  }

  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) {
    options?.onEnd?.();
    return;
  }

  try {
    const nav = navigator as unknown as { audioSession?: { type: string } };
    if (nav.audioSession && nav.audioSession.type !== 'playback') {
      nav.audioSession.type = 'playback';
    }
  } catch {
    // Ignore
  }

  stopSpeaking();
  const ticket = startReading(cleaned);

  const familyVoice = getSelectedFamilyVoice();
  if (familyVoice && familyVoice.provider !== 'browser') {
    lastSpeechStatus = `family-voice:${familyVoice.displayName}`;
    void playWithFamilyVoice(cleaned, {
      rate: options?.rate ?? 0.95,
      onStart: () => {
        lastSpeechStatus = 'speaking-family-voice';
      },
      onProgress: (fraction) => setReadingWord(ticket, estimateWordIndex(ticket, fraction)),
      onEnd: () => {
        lastSpeechStatus = 'done';
        endReading(ticket);
        options?.onEnd?.();
      },
      onFallback: () => {
        lastSpeechStatus = 'fallback-browser';
        try {
          const utt = new SpeechSynthesisUtterance(cleaned);
          utt.lang = 'en-US';
          utt.rate = options?.rate ?? 0.95;
          followUtterance(utt, cleaned, ticket);
          utt.onend = () => options?.onEnd?.();
          utt.onerror = () => options?.onError?.();
          window.speechSynthesis.speak(utt);
        } catch {
          endReading(ticket);
          options?.onError?.();
        }
      },
    });
    return;
  }

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    const utterance = new SpeechSynthesisUtterance(cleaned);
    utterance.lang = 'en-US';
    utterance.rate = options?.rate ?? 0.95;
    utterance.pitch = 1.02;
    utterance.volume = 1;

    // On iPadOS/iOS, leaving `voice` unset and setting `lang = 'en-US'` lets iOS pick its
    // guaranteed on-device system voice instead of a potentially unloaded voice entry.
    if (!isAppleMobileDevice()) {
      const voice = pickDesktopEnglishVoice();
      if (voice) utterance.voice = voice;
    }

    activeUtterance = utterance;
    lastSpeechStatus = 'queued';
    followUtterance(utterance, cleaned, ticket);

    let finished = false;
    const finish = (isError: boolean, reason: string) => {
      if (finished) return;
      finished = true;
      clearKeepAlive();
      lastSpeechStatus = reason;
      if (activeUtterance === utterance) {
        activeUtterance = null;
      }
      if (isError) {
        options?.onError?.();
      } else {
        options?.onEnd?.();
      }
    };

    utterance.onstart = () => {
      lastSpeechStatus = 'speaking';
    };
    utterance.onend = () => finish(false, 'done');
    utterance.onerror = (ev) => finish(true, `error:${ev.error || 'unknown'}`);

    // Keep-alive prevents the Chrome/Safari 15-second silent pause bug on longer passages
    keepAliveTimer = window.setInterval(() => {
      if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }
    }, 9000);

    window.speechSynthesis.speak(utterance);
  } catch (err) {
    clearKeepAlive();
    endReading(ticket);
    activeUtterance = null;
    lastSpeechStatus = `exception:${err instanceof Error ? err.name : 'err'}`;
    options?.onError?.();
  }
}
