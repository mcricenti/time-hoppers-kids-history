import { afterEach, beforeEach, describe, expect, it, vi } from 'vitest';

type Deferred = { resolve: (v: unknown) => void; promise: Promise<unknown> };
function deferred(): Deferred {
  let resolve!: (v: unknown) => void;
  const promise = new Promise((r) => (resolve = r));
  return { resolve, promise };
}

describe('parent-voice narration', () => {
  const played: string[] = [];

  beforeEach(() => {
    played.length = 0;
    const store = new Map<string, string>();
    const localStorage = {
      getItem: (k: string) => store.get(k) ?? null,
      setItem: (k: string, v: string) => void store.set(k, v),
      removeItem: (k: string) => void store.delete(k),
    };
    vi.stubGlobal('window', { localStorage });
    vi.stubGlobal(
      'Audio',
      class {
        src: string;
        playbackRate = 1;
        onplay: (() => void) | null = null;
        onended: (() => void) | null = null;
        onerror: (() => void) | null = null;
        constructor(src: string) {
          this.src = src;
        }
        play() {
          played.push(this.src);
          return Promise.resolve();
        }
        pause() {}
        currentTime = 0;
      },
    );
    store.set(
      'family_selected_voice_v1',
      JSON.stringify({ id: 'mom', displayName: 'Mom', provider: 'gemini-replicated', voiceId: 'v1', styleHint: '' }),
    );
  });

  afterEach(() => {
    vi.unstubAllGlobals();
    vi.resetModules();
  });

  it('does not play a clip that finishes loading after narration was stopped', async () => {
    const pending = deferred();
    const fetchMock = vi.fn((_url: string, init?: { signal?: AbortSignal }) => {
      init?.signal?.addEventListener('abort', () => pending.resolve('aborted'));
      return pending.promise.then(() => ({
        ok: true,
        json: async () => ({ audioBase64: 'AAAA', mimeType: 'audio/wav' }),
      }));
    });
    vi.stubGlobal('fetch', fetchMock);
    const { playWithFamilyVoice, stopFamilyVoiceAudio } = await import('./familyVoice');

    const onFallback = vi.fn();
    const result = playWithFamilyVoice('Slide one text', { onFallback });
    stopFamilyVoiceAudio();
    pending.resolve('late');

    await expect(result).resolves.toBe(false);
    expect(played).toHaveLength(0);
    expect(onFallback).not.toHaveBeenCalled();
  });

  it('plays the newest clip when the child taps ahead', async () => {
    const first = deferred();
    const fetchMock = vi
      .fn()
      .mockImplementationOnce(() =>
        first.promise.then(() => ({ ok: true, json: async () => ({ audioBase64: 'OLD' }) })),
      )
      .mockImplementationOnce(async () => ({ ok: true, json: async () => ({ audioBase64: 'NEW' }) }));
    vi.stubGlobal('fetch', fetchMock);
    const { playWithFamilyVoice } = await import('./familyVoice');

    const oldClip = playWithFamilyVoice('Slide one');
    const newClip = playWithFamilyVoice('Slide two');
    first.resolve('late');

    await expect(newClip).resolves.toBe(true);
    await expect(oldClip).resolves.toBe(false);
    expect(played).toEqual(['data:audio/wav;base64,NEW']);
  });
});
