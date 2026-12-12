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
