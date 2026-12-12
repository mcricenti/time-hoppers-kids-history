import type { AppState, ChildProfile } from '../types/history';
import { addDays, getLocalDateString } from './srs';

const STORAGE_KEY = 'time_hoppers_state_v1';

export function createDefaultState(): AppState {
  const today = getLocalDateString();
  const profiles: ChildProfile[] = [
    {
      id: 'kid-8',
      name: 'Explorer (Age 8)',
      avatar: '🧭',
      ageMode: 'age8',
      streakDays: 0,
      lastActiveDate: null,
      minutesToday: 0,
      todayDate: today,
      completedMissionIds: [],
      earnedBadges: [],
      reviews: {},
    },
    {
      id: 'kid-5',
      name: 'Little Hopper (Age 5)',
      avatar: '🦁',
      ageMode: 'age5',
      streakDays: 0,
      lastActiveDate: null,
      minutesToday: 0,
      todayDate: today,
      completedMissionIds: [],
      earnedBadges: [],
      reviews: {},
    },
  ];

  return {
    activeProfileId: 'kid-8',
    profiles,
    settings: {
      soundEnabled: true,
      autoNarrateAge5: true,
      customVideoUrls: {},
    },
  };
}

function normalizeProfileDates(profile: ChildProfile, today: string): ChildProfile {
  if (profile.todayDate === today) {
    return profile;
  }

  // New calendar day: reset daily minutes counter; check if streak broke
  const yesterday = addDays(today, -1);
  const streakContinues =
    profile.lastActiveDate === today || profile.lastActiveDate === yesterday;

  return {
    ...profile,
    minutesToday: 0,
    todayDate: today,
    streakDays: streakContinues ? profile.streakDays : 0,
  };
}

export function loadAppState(): AppState {
  const today = getLocalDateString();
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    const parsed = JSON.parse(raw) as Partial<AppState>;
    if (!parsed.profiles || !Array.isArray(parsed.profiles) || parsed.profiles.length === 0) {
      return createDefaultState();
    }

    const defaults = createDefaultState();
    const profiles = parsed.profiles.map((p) => normalizeProfileDates(p, today));
    const activeValid = profiles.some((p) => p.id === parsed.activeProfileId);

    return {
      activeProfileId: activeValid && parsed.activeProfileId ? parsed.activeProfileId : profiles[0].id,
      profiles,
      settings: {
        ...defaults.settings,
        ...(parsed.settings ?? {}),
        customVideoUrls: {
          ...defaults.settings.customVideoUrls,
          ...(parsed.settings?.customVideoUrls ?? {}),
        },
      },
    };
  } catch {
    return createDefaultState();
  }
}

export function saveAppState(state: AppState): void {
  try {
    localStorage.setItem(STORAGE_KEY, JSON.stringify(state));
  } catch {
    // Ignore storage quota errors gracefully
  }
}

export function applySessionCompletionToProfile(
  profile: ChildProfile,
  minutesEarned: number,
  missionId?: string,
  badgeLabel?: string,
  todayStr: string = getLocalDateString(),
): ChildProfile {
  const yesterday = addDays(todayStr, -1);
  let nextStreak = profile.streakDays;

  if (profile.lastActiveDate === todayStr) {
    nextStreak = Math.max(1, profile.streakDays);
  } else if (profile.lastActiveDate === yesterday) {
    nextStreak = profile.streakDays + 1;
  } else {
    nextStreak = 1;
  }

  const completedMissionIds =
    missionId && !profile.completedMissionIds.includes(missionId)
      ? [...profile.completedMissionIds, missionId]
      : profile.completedMissionIds;

  const earnedBadges =
    badgeLabel && !profile.earnedBadges.includes(badgeLabel)
      ? [...profile.earnedBadges, badgeLabel]
      : profile.earnedBadges;

  return {
    ...profile,
    streakDays: nextStreak,
    lastActiveDate: todayStr,
    todayDate: todayStr,
    minutesToday:
      (profile.todayDate === todayStr ? profile.minutesToday : 0) + minutesEarned,
    completedMissionIds,
    earnedBadges,
  };
}
