export function isSpeechSupported(): boolean {
  return typeof window !== 'undefined' && 'speechSynthesis' in window;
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
  if (!isSpeechSupported()) return null;
  const voices = window.speechSynthesis.getVoices();
  if (!voices.length) return null;

  const preferred = voices.find(
    (v) =>
      v.lang.startsWith('en') &&
      /samantha|ava|allison|karen|daniel|google us english|natural/i.test(v.name),
  );
  if (preferred) return preferred;

  return voices.find((v) => v.lang.startsWith('en')) ?? voices[0];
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

  stopSpeaking();

  try {
    const utterance = new SpeechSynthesisUtterance(text);
    const voice = pickFriendlyEnglishVoice();
    if (voice) utterance.voice = voice;
    utterance.rate = options?.rate ?? 0.94;
    utterance.pitch = 1.05;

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
