let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerAttached = false;

export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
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

export function stopSpeaking(): void {
  if (!isSpeechSupported()) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // Ignore Safari cancel quirks
  }
}

function pickFriendlyEnglishVoice(): SpeechSynthesisVoice | null {
  const voices = ensureVoicesLoaded();
  if (!voices.length) return null;

  const preferred = voices.find(
    (v) =>
      v.lang.startsWith('en') &&
      /samantha|ava|allison|karen|daniel|aria|jenny|google us english|natural/i.test(v.name),
  );
  if (preferred) return preferred;

  return voices.find((v) => v.lang.startsWith('en')) ?? voices[0];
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

  stopSpeaking();

  try {
    if (window.speechSynthesis.paused) {
      window.speechSynthesis.resume();
    }

    const utterance = new SpeechSynthesisUtterance(cleaned);
    const voice = pickFriendlyEnglishVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = options?.rate ?? 0.94;
    utterance.pitch = 1.04;

    let finished = false;
    const finish = () => {
      if (finished) return;
      finished = true;
      options?.onEnd?.();
    };

    utterance.onend = finish;
    utterance.onerror = () => {
      if (finished) return;
      finished = true;
      options?.onError?.();
    };

    window.speechSynthesis.speak(utterance);
  } catch {
    options?.onError?.();
  }
}
