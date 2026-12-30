import { describe, expect, it } from 'vitest';
import {
  applySessionCompletionToProfile,
  createDefaultState,
  resetSingleProfileProgress,
} from './storage';

describe('applySessionCompletionToProfile', () => {
  it('starts a 1-day streak on the first session and adds minutes & badge', () => {
    const base = createDefaultState().profiles[0];
    const updated = applySessionCompletionToProfile(
      base,
      8,
      'titanic-day-1',
      '⚓ Shipyard Builder',
      '2026-12-11',
    );

    expect(updated.streakDays).toBe(1);
    expect(updated.minutesToday).toBe(8);
    expect(updated.completedMissionIds).toContain('titanic-day-1');
    expect(updated.earnedBadges).toContain('⚓ Shipyard Builder');
  });

  it('increments streak on consecutive days and deduplicates badges', () => {
    const base = createDefaultState().profiles[0];
    const day1 = applySessionCompletionToProfile(
      base,
      8,
      'titanic-day-1',
      '⚓ Shipyard Builder',
      '2026-12-11',
    );
    const day2 = applySessionCompletionToProfile(
      day1,
      9,
      'titanic-day-1',
      '⚓ Shipyard Builder',
      '2026-12-12',
    );

    expect(day2.streakDays).toBe(2);
    expect(day2.minutesToday).toBe(9);
    expect(day2.completedMissionIds).toHaveLength(1);
    expect(day2.earnedBadges).toHaveLength(1);
  });

  it('keeps streak steady on multiple sessions the same day and resets after a gap', () => {
    const base = createDefaultState().profiles[0];
    const first = applySessionCompletionToProfile(base, 5, 'm1', undefined, '2026-12-11');
    const secondSameDay = applySessionCompletionToProfile(first, 5, 'm2', undefined, '2026-12-11');
    expect(secondSameDay.streakDays).toBe(1);
    expect(secondSameDay.minutesToday).toBe(10);

    const afterGap = applySessionCompletionToProfile(secondSameDay, 8, 'm3', undefined, '2026-12-15');
    expect(afterGap.streakDays).toBe(1);
    expect(afterGap.minutesToday).toBe(8);
  });

  it('resets a single profile progress while preserving custom name, avatar, and ageMode', () => {
    const base = {
      ...createDefaultState().profiles[1],
      name: 'Maya',
      avatar: '🦕',
      streakDays: 5,
      completedMissionIds: ['titanic-day-1'],
      earnedBadges: ['⚓ Shipyard Builder'],
    };

    const reset = resetSingleProfileProgress(base, '2026-12-11');
    expect(reset.name).toBe('Maya');
    expect(reset.avatar).toBe('🦕');
    expect(reset.ageMode).toBe('age5');
    expect(reset.streakDays).toBe(0);
    expect(reset.completedMissionIds).toEqual([]);
    expect(reset.earnedBadges).toEqual([]);
  });
});

describe('saved progress and backups', () => {
  it('turns on read-aloud for old saves that only had the age 5 switch', async () => {
    const { normalizeAppState } = await import('./storage');
    const old = createDefaultState() as unknown as { settings: Record<string, unknown> };
    old.settings = { soundEnabled: false, autoNarrateAge5: false, customVideoUrls: {} };
    const state = normalizeAppState(old, '2026-12-20');
    expect(state?.settings.autoNarrate).toBe(true);
    expect(state?.settings.soundEnabled).toBe(false);
  });

  it('round-trips progress through a backup file', async () => {
    const { createBackupText, parseBackupText } = await import('./storage');
    const state = createDefaultState();
    state.profiles[0] = applySessionCompletionToProfile(state.profiles[0], 9, 'titanic-day-1', 'Badge', '2026-12-20');
    const restored = parseBackupText(createBackupText(state), '2026-12-20');
    expect(restored?.profiles[0].completedMissionIds).toEqual(['titanic-day-1']);
    expect(restored?.profiles[0].streakDays).toBe(1);
  });

  it('keeps progress from saves and backups made before Memory Days', async () => {
    const { normalizeAppState } = await import('./storage');
    const old = createDefaultState();
    old.profiles[0].completedMissionIds = ['titanic-day-1'];
    delete (old.profiles[0] as Partial<(typeof old.profiles)[0]>).memoryDaysInRow;
    const state = normalizeAppState(JSON.parse(JSON.stringify(old)));
    expect(state?.profiles[0].memoryDaysInRow).toBe(0);
    expect(state?.profiles[0].completedMissionIds).toEqual(['titanic-day-1']);
  });

  it('counts Memory Days until the next new chapter', () => {
    let kid = createDefaultState().profiles[0];
    const finish = (missionId?: string, memoryDay = false) => {
      kid = applySessionCompletionToProfile(kid, 8, missionId, undefined, '2026-12-30', memoryDay);
      return kid.memoryDaysInRow;
    };
    expect(finish('m1')).toBe(0);
    expect(finish(undefined, true)).toBe(1);
    expect(finish()).toBe(1); // a Quick Review
    expect(finish(undefined, true)).toBe(2);
    expect(finish('m1')).toBe(2); // replaying an old chapter
    expect(finish('m2')).toBe(0);
  });

  it('rejects files that are not Time Hoppers backups', async () => {
    const { parseBackupText } = await import('./storage');
    expect(parseBackupText('not json')).toBeNull();
    expect(parseBackupText(JSON.stringify({ profiles: [] }))).toBeNull();
    expect(parseBackupText(JSON.stringify({ kind: 'time-hoppers-backup', state: { profiles: [null] } }))).toBeNull();
  });

  it('drops bad settings values from a backup', async () => {
    const { normalizeAppState } = await import('./storage');
    const state = normalizeAppState({
      profiles: createDefaultState().profiles,
      settings: { soundEnabled: 'yes', customVideoUrls: { a: 'https://youtu.be/abc123', b: 5 } },
    });
    expect(state?.settings.soundEnabled).toBe(true);
    expect(state?.settings.customVideoUrls).toEqual({ a: 'https://youtu.be/abc123' });
  });
});
