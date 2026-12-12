import { describe, expect, it } from 'vitest';
import { buildWavDataUri } from './sound';

describe('HTML5 WAV Sound Synthesizer', () => {
  it('generates a valid RIFF WAVE PCM base64 data URI', () => {
    const uri = buildWavDataUri([
      { freq: 523.25, startSec: 0, durationSec: 0.1, gain: 0.5, wave: 'sine' },
    ]);

    expect(uri.startsWith('data:audio/wav;base64,')).toBe(true);

    const b64 = uri.slice('data:audio/wav;base64,'.length);
    const bytes = Buffer.from(b64, 'base64');

    // Verify RIFF....WAVEfmt ....data headers
    expect(bytes.subarray(0, 4).toString('ascii')).toBe('RIFF');
    expect(bytes.subarray(8, 12).toString('ascii')).toBe('WAVE');
    expect(bytes.subarray(12, 16).toString('ascii')).toBe('fmt ');
    expect(bytes.subarray(36, 40).toString('ascii')).toBe('data');
    expect(bytes.length).toBeGreaterThan(44);
  });
});
