import { describe, expect, it } from 'vitest';
import { SEGMENTS } from '../data/segments';
import { writeAboutItUrl } from './writeAboutIt';

describe('Write about it', () => {
  it('links every chapter to its RootSprout topic', () => {
    for (const mission of SEGMENTS.flatMap((s) => s.missions)) {
      const url = new URL(writeAboutItUrl(mission));
      expect(url.origin).toBe('https://kids-ela.mcricenti.workers.dev');
      // The shape RootSprout accepts
      expect(url.searchParams.get('write')).toMatch(/^th-[a-z0-9-]{1,60}$/);
      expect(url.searchParams.get('topic')).toBe(mission.title);
    }
  });
});
