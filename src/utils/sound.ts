/**
 * Generates tiny, crisp PCM WAV data URIs in memory and plays them via HTML5 <audio>.
 * Why HTML5 <audio> instead of AudioContext alone?
 * On iPadOS / iOS Safari, HTML5 <audio> plays reliably on first tap, never gets stuck
 * in 'suspended'/'interrupted' state, and plays even when the iPad Silent Mode bell is on!
 */

const SAMPLE_RATE = 22050;

interface ToneNote {
  freq: number;
  startSec: number;
  durationSec: number;
  gain: number;
  wave?: 'sine' | 'triangle';
}

function encodeBase64(bytes: Uint8Array): string {
  let binary = '';
  const chunkSize = 0x8000;
  for (let i = 0; i < bytes.length; i += chunkSize) {
    binary += String.fromCharCode(...bytes.subarray(i, i + chunkSize));
  }
  return btoa(binary);
}

/** Synthesizes a 16-bit mono PCM WAV data URI from one or more musical notes. */
export function buildWavDataUri(notes: ToneNote[]): string {
  const totalSec =
    notes.reduce((max, n) => Math.max(max, n.startSec + n.durationSec), 0) + 0.04;
  const numSamples = Math.max(1, Math.ceil(totalSec * SAMPLE_RATE));
  const dataBytes = numSamples * 2;
  const buffer = new ArrayBuffer(44 + dataBytes);
  const view = new DataView(buffer);

  const writeStr = (offset: number, s: string) => {
    for (let i = 0; i < s.length; i += 1) {
      view.setUint8(offset + i, s.charCodeAt(i));
    }
  };

  // Standard RIFF WAVE header
  writeStr(0, 'RIFF');
  view.setUint32(4, 36 + dataBytes, true);
  writeStr(8, 'WAVE');
  writeStr(12, 'fmt ');
  view.setUint32(16, 16, true); // PCM chunk size
  view.setUint16(20, 1, true); // PCM format
  view.setUint16(22, 1, true); // Mono
  view.setUint32(24, SAMPLE_RATE, true);
  view.setUint32(28, SAMPLE_RATE * 2, true); // Byte rate
  view.setUint16(32, 2, true); // Block align
  view.setUint16(34, 16, true); // Bits per sample
  writeStr(36, 'data');
  view.setUint32(40, dataBytes, true);

  for (let i = 0; i < numSamples; i += 1) {
    const t = i / SAMPLE_RATE;
    let sample = 0;

    for (const note of notes) {
      const localT = t - note.startSec;
      if (localT < 0 || localT > note.durationSec) continue;

      // Smooth fade-in and fade-out envelope so there are zero clicks/pops
      const attack = Math.min(1, localT / 0.012);
      const release = Math.min(1, (note.durationSec - localT) / 0.035);
      const env = attack * release;

      const phase = 2 * Math.PI * note.freq * localT;
      const raw =
        note.wave === 'triangle'
          ? (2 / Math.PI) * Math.asin(Math.sin(phase))
          : Math.sin(phase);

      sample += raw * note.gain * env;
    }

    const clamped = Math.max(-1, Math.min(1, sample));
    view.setInt16(44 + i * 2, Math.round(clamped * 32767), true);
  }

  return `data:audio/wav;base64,${encodeBase64(new Uint8Array(buffer))}`;
}

type SoundKey = 'tap' | 'correct' | 'tryAgain' | 'fanfare' | 'morseDot' | 'morseDash';

const SOUND_RECIPES: Record<SoundKey, ToneNote[]> = {
  tap: [{ freq: 560, startSec: 0, durationSec: 0.07, gain: 0.35, wave: 'triangle' }],
  morseDot: [{ freq: 680, startSec: 0, durationSec: 0.1, gain: 0.5, wave: 'sine' }],
  morseDash: [{ freq: 680, startSec: 0, durationSec: 0.28, gain: 0.5, wave: 'sine' }],
  correct: [
    { freq: 523.25, startSec: 0, durationSec: 0.14, gain: 0.45, wave: 'sine' }, // C5
    { freq: 659.25, startSec: 0.09, durationSec: 0.16, gain: 0.45, wave: 'sine' }, // E5
    { freq: 783.99, startSec: 0.18, durationSec: 0.28, gain: 0.5, wave: 'sine' }, // G5
  ],
  tryAgain: [
    { freq: 340, startSec: 0, durationSec: 0.16, gain: 0.4, wave: 'triangle' },
    { freq: 280, startSec: 0.12, durationSec: 0.24, gain: 0.4, wave: 'triangle' },
  ],
  fanfare: [
    { freq: 523.25, startSec: 0, durationSec: 0.15, gain: 0.45, wave: 'triangle' },
    { freq: 659.25, startSec: 0.11, durationSec: 0.15, gain: 0.45, wave: 'triangle' },
    { freq: 783.99, startSec: 0.22, durationSec: 0.18, gain: 0.48, wave: 'triangle' },
    { freq: 1046.5, startSec: 0.34, durationSec: 0.42, gain: 0.52, wave: 'triangle' },
  ],
};

const cachedDataUris: Partial<Record<SoundKey, string>> = {};
let lastAudioStatus = 'ready (HTML5 WAV)';

function getSoundUri(key: SoundKey): string {
  if (!cachedDataUris[key]) {
    cachedDataUris[key] = buildWavDataUri(SOUND_RECIPES[key]);
  }
  return cachedDataUris[key]!;
}

export function unlockAudio(): void {
  if (typeof window === 'undefined') return;
  try {
    const nav = navigator as unknown as { audioSession?: { type: string } };
    if (nav.audioSession && nav.audioSession.type !== 'playback') {
      nav.audioSession.type = 'playback';
    }
  } catch {
    // Ignore browsers without Navigator.audioSession
  }
}

export function getAudioDebugState(): string {
  return lastAudioStatus;
}

function playSoundKey(key: SoundKey, enabled: boolean): void {
  if (!enabled || typeof window === 'undefined' || typeof Audio === 'undefined') return;
  unlockAudio();
  try {
    const audio = new Audio(getSoundUri(key));
    audio.volume = 0.9;
    const playPromise = audio.play();
    if (playPromise && typeof playPromise.then === 'function') {
      playPromise
        .then(() => {
          lastAudioStatus = 'played OK';
        })
        .catch((err: unknown) => {
          lastAudioStatus = `blocked (${err instanceof Error ? err.name : 'err'})`;
        });
    } else {
      lastAudioStatus = 'played OK';
    }
  } catch (err) {
    lastAudioStatus = `error (${err instanceof Error ? err.name : 'err'})`;
  }
}

export function playTap(enabled: boolean): void {
  playSoundKey('tap', enabled);
}

/** Synthesizes an authentic 680Hz Marconi telegraph radio beep for the Morse Code SOS Lab! */
export function playMorseBeep(enabled: boolean, isDash: boolean): void {
  playSoundKey(isDash ? 'morseDash' : 'morseDot', enabled);
}

export function playCorrect(enabled: boolean): void {
  playSoundKey('correct', enabled);
}

export function playTryAgain(enabled: boolean): void {
  playSoundKey('tryAgain', enabled);
}

export function playFanfare(enabled: boolean): void {
  playSoundKey('fanfare', enabled);
}
