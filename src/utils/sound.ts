let audioCtx: AudioContext | null = null;
let audioUnlocked = false;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  return audioCtx;
}

/**
 * Unlocks Web Audio on iOS/iPadOS Safari and sets iOS 17+ audioSession to 'playback'
 * so educational sounds work even when the iPad silent bell is enabled.
 * Call synchronously inside a pointerdown/touchstart/click handler.
 */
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

  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state !== 'running') {
    ctx.resume().catch(() => undefined);
  }

  if (!audioUnlocked) {
    try {
      const buffer = ctx.createBuffer(1, 1, 22050);
      const source = ctx.createBufferSource();
      source.buffer = buffer;
      source.connect(ctx.destination);
      source.start(0);
      audioUnlocked = true;
    } catch {
      // Ignore if context is not ready yet
    }
  }
}

export function getAudioDebugState(): string {
  if (!audioCtx) return 'not-started';
  return audioCtx.state;
}

function scheduleTone(
  ctx: AudioContext,
  freq: number,
  durationSec: number,
  startOffsetSec: number,
  type: OscillatorType,
  gainPeak: number,
): void {
  const now = ctx.currentTime + startOffsetSec;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);

  gain.gain.setValueAtTime(0.001, now);
  gain.gain.exponentialRampToValueAtTime(gainPeak, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.001, now + durationSec);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.onended = () => {
    try {
      osc.disconnect();
      gain.disconnect();
    } catch {
      // Ignore already disconnected nodes
    }
  };

  osc.start(now);
  osc.stop(now + durationSec + 0.02);
}

function playTone(
  freq: number,
  durationSec: number,
  startOffsetSec = 0,
  type: OscillatorType = 'sine',
  gainPeak = 0.2,
): void {
  unlockAudio();
  const ctx = getAudioContext();
  if (!ctx) return;

  if (ctx.state === 'running') {
    scheduleTone(ctx, freq, durationSec, startOffsetSec, type, gainPeak);
  } else {
    ctx
      .resume()
      .then(() => {
        scheduleTone(ctx, freq, durationSec, startOffsetSec, type, gainPeak);
      })
      .catch(() => undefined);
  }
}

export function playTap(enabled: boolean): void {
  if (!enabled) return;
  playTone(540, 0.07, 0, 'triangle', 0.14);
}

/** Synthesizes an authentic 680Hz Marconi telegraph radio beep for the Morse Code SOS Lab! */
export function playMorseBeep(enabled: boolean, isDash: boolean): void {
  if (!enabled) return;
  playTone(680, isDash ? 0.28 : 0.1, 0, 'sine', 0.22);
}

export function playCorrect(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.13, 0, 'sine', 0.2); // C5
  playTone(659.25, 0.15, 0.09, 'sine', 0.2); // E5
  playTone(783.99, 0.24, 0.18, 'sine', 0.22); // G5
}

export function playTryAgain(enabled: boolean): void {
  if (!enabled) return;
  playTone(340, 0.16, 0, 'triangle', 0.16);
  playTone(290, 0.22, 0.12, 'triangle', 0.16);
}

export function playFanfare(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.15, 0, 'triangle', 0.2); // C5
  playTone(659.25, 0.15, 0.11, 'triangle', 0.2); // E5
  playTone(783.99, 0.17, 0.22, 'triangle', 0.2); // G5
  playTone(1046.5, 0.4, 0.34, 'triangle', 0.24); // C6
}
