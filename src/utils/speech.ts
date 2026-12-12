let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerAttached = false;
let speechUnlocked = false;
/** Module-level reference prevents Chrome & Safari from garbage-collecting utterances mid-speech. */
let activeUtterance: SpeechSynthesisUtterance | null = null;
let keepAliveTimer: number | null = null;
let pendingSpeakTimer: number | null = null;
let speechGeneration = 0;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
}

function clearTimers(): void {
  if (keepAliveTimer !== null) {
    window.clearInterval(keepAliveTimer);
    keepAliveTimer = null;
  }
  if (pendingSpeakTimer !== null) {
    window.clearTimeout(pendingSpeakTimer);
    pendingSpeakTimer = null;
  }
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

/**
 * Unlocks Web Speech API inside the user's first tap on iOS/iPadOS Safari
 * so subsequent auto-narration and Mini-Movie scene transitions are permitted.
 */
export function unlockSpeech(): void {
  if (!isSpeechSupported() || speechUnlocked) return;
  speechUnlocked = true;
  ensureVoicesLoaded();
  try {
    const nav = navigator as unknown as { audioSession?: { type: string } };
    if (nav.audioSession && nav.audioSession.type !== 'playback') {
      nav.audioSession.type = 'playback';
    }
    if (!window.speechSynthesis.speaking && !window.speechSynthesis.pending) {
      const primer = new SpeechSynthesisUtterance('');
      primer.volume = 0;
      primer.lang = 'en-US';
      window.speechSynthesis.speak(primer);
    }
  } catch {
    // Ignore Safari priming quirks
  }
}

export function getSpeechDebugInfo(): { supported: boolean; voiceCount: number } {
  if (!isSpeechSupported()) return { supported: false, voiceCount: 0 };
  return { supported: true, voiceCount: ensureVoicesLoaded().length };
}

export function stopSpeaking(): void {
  speechGeneration += 1;
  clearTimers();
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

function pickFriendlyEnglishVoice(): SpeechSynthesisVoice | null {
  const voices = ensureVoicesLoaded();
  if (!voices.length) return null;

  // Prefer on-device local English voices (remote voices often stay silent on iPadOS)
  const localEnglish = voices.filter((v) => v.localService && v.lang.toLowerCase().startsWith('en'));
  const pool = localEnglish.length > 0 ? localEnglish : voices.filter((v) => v.lang.toLowerCase().startsWith('en'));
  if (!pool.length) return null;

  const preferred = pool.find((v) =>
    /samantha|ava|allison|karen|nicky|daniel|aria|jenny|google us english|natural/i.test(v.name),
  );
  if (preferred) return preferred;

  const usDefault = pool.find((v) => v.default && v.lang.toLowerCase().startsWith('en-us'));
  if (usDefault) return usDefault;

  return pool.find((v) => v.lang.toLowerCase().startsWith('en-us')) ?? pool[0];
}

/** Strips markdown/symbol clutter so TTS reads sentences naturally for kids. */
export function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/[`*_~]/g, '')
    .replace(/•/g, ' dot ')
    .replace(/—/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
}

export function speak(
  text: string,
  options?: {
    rate?: number;
    onEnd?: () => void;
    onError?: () => void;
  },
): void {
  if (!isSpeechSupported()) {
    options?.onEnd?.();
    return;
  }

  const cleaned = cleanTextForSpeech(text);
  if (!cleaned) {
    options?.onEnd?.();
    return;
  }

  const wasBusy = window.speechSynthesis.speaking || window.speechSynthesis.pending;
  stopSpeaking();
  const gen = speechGeneration;

  const startUtterance = () => {
    if (gen !== speechGeneration) return;
    try {
      if (window.speechSynthesis.paused) {
        window.speechSynthesis.resume();
      }

      const utterance = new SpeechSynthesisUtterance(cleaned);
      utterance.lang = 'en-US';
      const voice = pickFriendlyEnglishVoice();
      if (voice) utterance.voice = voice;
      utterance.rate = options?.rate ?? 0.95;
      utterance.pitch = 1.03;
      utterance.volume = 1;

      activeUtterance = utterance;

      let finished = false;
      const finish = (isError: boolean) => {
        if (finished) return;
        finished = true;
        clearTimers();
        if (activeUtterance === utterance) {
          activeUtterance = null;
        }
        if (isError) {
          options?.onError?.();
        } else {
          options?.onEnd?.();
        }
      };

      utterance.onend = () => finish(false);
      utterance.onerror = () => finish(true);

      // Keep-alive prevents the Chrome/Safari 15-second silent pause bug on longer passages
      keepAliveTimer = window.setInterval(() => {
        if (window.speechSynthesis.speaking && !window.speechSynthesis.paused) {
          window.speechSynthesis.resume();
        }
      }, 9000);

      window.speechSynthesis.speak(utterance);
    } catch {
      clearTimers();
      activeUtterance = null;
      options?.onError?.();
    }
  };

  // Avoid Safari/Chrome bug where cancel() synchronously followed by speak() drops the new utterance
  if (wasBusy) {
    pendingSpeakTimer = window.setTimeout(startUtterance, 60);
  } else {
    startUtterance();
  }
}
