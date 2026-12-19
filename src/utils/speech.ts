import {
  getSelectedFamilyVoice,
  playWithFamilyVoice,
  stopFamilyVoiceAudio,
} from './familyVoice';

let cachedVoices: SpeechSynthesisVoice[] = [];
let voicesListenerAttached = false;
/** Module-level reference prevents Chrome & Safari from garbage-collecting utterances mid-speech. */
let activeUtterance: SpeechSynthesisUtterance | null = null;
let keepAliveTimer: number | null = null;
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

/** Strips markdown/symbol clutter so TTS reads sentences naturally for kids. */
export function cleanTextForSpeech(raw: string): string {
  return raw
    .replace(/[`*_~]/g, '')
    .replace(/•/g, ' dot ')
    .replace(/—/g, ', ')
    .replace(/\s+/g, ' ')
    .trim();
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

  const familyVoice = getSelectedFamilyVoice();
  if (familyVoice && familyVoice.provider !== 'browser') {
    lastSpeechStatus = `family-voice:${familyVoice.displayName}`;
    void playWithFamilyVoice(cleaned, {
      rate: options?.rate ?? 0.95,
      onStart: () => {
        lastSpeechStatus = 'speaking-family-voice';
      },
      onEnd: () => {
        lastSpeechStatus = 'done';
        options?.onEnd?.();
      },
      onFallback: () => {
        lastSpeechStatus = 'fallback-browser';
        try {
          const utt = new SpeechSynthesisUtterance(cleaned);
          utt.lang = 'en-US';
          utt.rate = options?.rate ?? 0.95;
          utt.onend = () => options?.onEnd?.();
          utt.onerror = () => options?.onError?.();
          window.speechSynthesis.speak(utt);
        } catch {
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
    activeUtterance = null;
    lastSpeechStatus = `exception:${err instanceof Error ? err.name : 'err'}`;
    options?.onError?.();
  }
}
