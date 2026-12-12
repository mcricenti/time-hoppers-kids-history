let audioCtx: AudioContext | null = null;

function getAudioContext(): AudioContext | null {
  if (typeof window === 'undefined') return null;
  const Ctx =
    window.AudioContext ||
    (window as unknown as { webkitAudioContext?: typeof AudioContext }).webkitAudioContext;
  if (!Ctx) return null;
  if (!audioCtx) {
    audioCtx = new Ctx();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => undefined);
  }
  return audioCtx;
}

function playTone(
  freq: number,
  durationSec: number,
  startOffsetSec = 0,
  type: OscillatorType = 'sine',
  gainPeak = 0.14,
): void {
  const ctx = getAudioContext();
  if (!ctx) return;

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

export function playTap(enabled: boolean): void {
  if (!enabled) return;
  playTone(540, 0.065, 0, 'triangle', 0.08);
}

/** Synthesizes an authentic 680Hz Marconi telegraph radio beep for the Morse Code SOS Lab! */
export function playMorseBeep(enabled: boolean, isDash: boolean): void {
  if (!enabled) return;
  playTone(680, isDash ? 0.26 : 0.09, 0, 'sine', 0.15);
}

export function playCorrect(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.12, 0, 'sine', 0.14); // C5
  playTone(659.25, 0.14, 0.09, 'sine', 0.14); // E5
  playTone(783.99, 0.22, 0.18, 'sine', 0.16); // G5
}

export function playTryAgain(enabled: boolean): void {
  if (!enabled) return;
  playTone(340, 0.15, 0, 'triangle', 0.1);
  playTone(290, 0.2, 0.12, 'triangle', 0.1);
}

export function playFanfare(enabled: boolean): void {
  if (!enabled) return;
  playTone(523.25, 0.14, 0, 'triangle', 0.15); // C5
  playTone(659.25, 0.14, 0.11, 'triangle', 0.15); // E5
  playTone(783.99, 0.16, 0.22, 'triangle', 0.15); // G5
  playTone(1046.5, 0.38, 0.34, 'triangle', 0.18); // C6
}
