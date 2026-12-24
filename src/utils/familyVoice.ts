export interface FamilyVoiceProfile {
  id: string;
  displayName: string;
  provider: 'gemini-replicated' | 'gemini-preset' | 'browser';
  voiceId: string;
  styleHint: string;
}

const VOICE_HUB_URL = 'https://kids-reading.mcricenti.workers.dev';
const STORAGE_KEY_SELECTED = 'family_selected_voice_v1';
const STORAGE_KEY_LIST = 'family_voice_list_v1';

const audioCache = new Map<string, string>();
let activeAudio: HTMLAudioElement | null = null;
// Bumped every time narration stops, so a parent-voice clip that is still
// downloading can tell it is out of date and stay quiet instead of playing
// over the next screen.
let playbackGeneration = 0;
let pendingRequest: AbortController | null = null;
let progressTimer: ReturnType<typeof setInterval> | null = null;

export function getSelectedFamilyVoice(): FamilyVoiceProfile | null {
  if (typeof window === 'undefined') return null;
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_SELECTED);
    if (!raw) return null;
    const parsed = JSON.parse(raw) as FamilyVoiceProfile;
    return parsed?.voiceId ? parsed : null;
  } catch {
    return null;
  }
}

export function setSelectedFamilyVoice(voice: FamilyVoiceProfile | null): void {
  if (typeof window === 'undefined') return;
  try {
    if (!voice || voice.provider === 'browser') {
      window.localStorage.removeItem(STORAGE_KEY_SELECTED);
    } else {
      window.localStorage.setItem(STORAGE_KEY_SELECTED, JSON.stringify(voice));
    }
  } catch {
    // Ignore storage errors
  }
}

export function getCachedFamilyVoices(): FamilyVoiceProfile[] {
  if (typeof window === 'undefined') return [];
  try {
    const raw = window.localStorage.getItem(STORAGE_KEY_LIST);
    if (!raw) return [];
    const parsed = JSON.parse(raw) as FamilyVoiceProfile[];
    return Array.isArray(parsed) ? parsed : [];
  } catch {
    return [];
  }
}

export async function fetchFamilyVoices(): Promise<FamilyVoiceProfile[]> {
  const res = await fetch(`${VOICE_HUB_URL}/api/voices`);
  const data = (await res.json()) as { voices?: FamilyVoiceProfile[]; error?: string };
  if (!res.ok) throw new Error(data.error || 'Could not load family voices');
  const list = data.voices ?? [];
  try {
    window.localStorage.setItem(STORAGE_KEY_LIST, JSON.stringify(list));
  } catch {
    // Ignore
  }
  return list;
}

export async function syncFamilyVoicesFromGoogle(): Promise<{
  importedCount: number;
  totalRemote: number;
  voices: FamilyVoiceProfile[];
}> {
  const res = await fetch(`${VOICE_HUB_URL}/api/voices/sync`, { method: 'POST' });
  const data = (await res.json()) as {
    importedCount?: number;
    totalRemote?: number;
    voices?: FamilyVoiceProfile[];
    error?: string;
  };
  if (!res.ok) throw new Error(data.error || 'Could not sync voices from Google');
  const voices = data.voices ?? [];
  try {
    window.localStorage.setItem(STORAGE_KEY_LIST, JSON.stringify(voices));
    const firstParent = voices.find((v) => v.provider === 'gemini-replicated');
    if (firstParent && !getSelectedFamilyVoice()) {
      setSelectedFamilyVoice(firstParent);
    }
  } catch {
    // Ignore
  }
  return {
    importedCount: data.importedCount ?? 0,
    totalRemote: data.totalRemote ?? 0,
    voices,
  };
}

function clearProgressTimer(): void {
  if (progressTimer !== null) {
    clearInterval(progressTimer);
    progressTimer = null;
  }
}

export function stopFamilyVoiceAudio(): void {
  playbackGeneration += 1;
  clearProgressTimer();
  if (pendingRequest) {
    pendingRequest.abort();
    pendingRequest = null;
  }
  if (activeAudio) {
    try {
      activeAudio.pause();
      activeAudio.currentTime = 0;
    } catch {
      // Ignore
    }
    activeAudio = null;
  }
}

export async function playWithFamilyVoice(
  text: string,
  options?: {
    rate?: number;
    onStart?: () => void;
    /** How far through the clip we are, from 0 to 1. */
    onProgress?: (fraction: number) => void;
    onEnd?: () => void;
    onFallback?: () => void;
  },
): Promise<boolean> {
  const voice = getSelectedFamilyVoice();
  if (!voice || voice.provider === 'browser') return false;

  const cleanText = text.trim();
  if (!cleanText) return false;

  stopFamilyVoiceAudio();
  const myGeneration = playbackGeneration;
  const isStale = () => myGeneration !== playbackGeneration;
  const cacheKey = `${voice.voiceId}::${cleanText}`;

  try {
    let audioSrc = audioCache.get(cacheKey);
    if (!audioSrc) {
      const controller = typeof AbortController !== 'undefined' ? new AbortController() : null;
      pendingRequest = controller;
      const res = await fetch(`${VOICE_HUB_URL}/api/tts/narrate`, {
        method: 'POST',
        signal: controller?.signal,
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({
          text: cleanText,
          voiceId: voice.voiceId,
          styleHint: voice.styleHint,
          skipTimestamps: true,
        }),
      });
      const data = (await res.json()) as {
        audioBase64?: string;
        mimeType?: string;
        fallback?: string;
      };
      if (pendingRequest === controller) pendingRequest = null;
      // Narration was stopped or moved on while this clip downloaded.
      if (isStale()) return false;
      if (!res.ok || data.fallback || !data.audioBase64) {
        options?.onFallback?.();
        return false;
      }
      audioSrc = `data:${data.mimeType || 'audio/wav'};base64,${data.audioBase64}`;
      if (audioCache.size > 40) {
        const firstKey = audioCache.keys().next().value;
        if (firstKey) audioCache.delete(firstKey);
      }
      audioCache.set(cacheKey, audioSrc);
    }

    if (isStale()) return false;
    const audio = new Audio(audioSrc);
    audio.playbackRate = options?.rate ? Math.min(1.3, Math.max(0.7, options.rate)) : 1;
    activeAudio = audio;
    audio.onplay = () => {
      options?.onStart?.();
      if (!options?.onProgress) return;
      clearProgressTimer();
      progressTimer = setInterval(() => {
        if (activeAudio !== audio || !(audio.duration > 0)) return;
        options.onProgress?.(audio.currentTime / audio.duration);
      }, 90);
    };
    audio.onended = () => {
      clearProgressTimer();
      if (activeAudio === audio) activeAudio = null;
      options?.onEnd?.();
    };
    audio.onerror = () => {
      clearProgressTimer();
      if (activeAudio === audio) activeAudio = null;
      options?.onFallback?.();
    };
    await audio.play();
    return true;
  } catch {
    // A stopped or replaced request is not a failure, so don't fall back to
    // reading the old text with the browser voice.
    if (!isStale()) options?.onFallback?.();
    return false;
  }
}
