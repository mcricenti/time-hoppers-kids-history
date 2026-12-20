import type { AppState, ChildProfile } from '../types/history';
import { addDays, getLocalDateString } from './srs';

const STORAGE_KEY = 'time_hoppers_state_v1';

export function createDefaultProfiles(today: string = getLocalDateString()): ChildProfile[] {
  return [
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
}

export function createDefaultState(): AppState {
  const today = getLocalDateString();
  return {
    activeProfileId: 'kid-8',
    profiles: createDefaultProfiles(today),
    settings: {
      soundEnabled: true,
      autoNarrate: true,
      customVideoUrls: {},
    },
  };
}

/** Resets a single child's learning progress while keeping their customized name, avatar, and age mode. */
export function resetSingleProfileProgress(
  profile: ChildProfile,
  today: string = getLocalDateString(),
): ChildProfile {
  return {
    ...profile,
    streakDays: 0,
    lastActiveDate: null,
    minutesToday: 0,
    todayDate: today,
    completedMissionIds: [],
    earnedBadges: [],
    reviews: {},
  };
}

function sanitizeAndNormalizeProfile(raw: Partial<ChildProfile>, fallback: ChildProfile, today: string): ChildProfile {
  const safe: ChildProfile = {
    id: typeof raw.id === 'string' && raw.id ? raw.id : fallback.id,
    name: typeof raw.name === 'string' && raw.name.trim() ? raw.name : fallback.name,
    avatar: typeof raw.avatar === 'string' && raw.avatar ? raw.avatar : fallback.avatar,
    ageMode: raw.ageMode === 'age5' || raw.ageMode === 'age8' ? raw.ageMode : fallback.ageMode,
    streakDays: typeof raw.streakDays === 'number' && raw.streakDays >= 0 ? raw.streakDays : 0,
    lastActiveDate: typeof raw.lastActiveDate === 'string' ? raw.lastActiveDate : null,
    minutesToday: typeof raw.minutesToday === 'number' && raw.minutesToday >= 0 ? raw.minutesToday : 0,
    todayDate: typeof raw.todayDate === 'string' ? raw.todayDate : today,
    completedMissionIds: Array.isArray(raw.completedMissionIds) ? raw.completedMissionIds : [],
    earnedBadges: Array.isArray(raw.earnedBadges) ? raw.earnedBadges : [],
    reviews: raw.reviews && typeof raw.reviews === 'object' ? raw.reviews : {},
  };

  if (safe.todayDate === today) {
    return safe;
  }

  // New calendar day: reset daily minutes counter; check if streak continues
  const yesterday = addDays(today, -1);
  const streakContinues =
    safe.lastActiveDate === today || safe.lastActiveDate === yesterday;

  return {
    ...safe,
    minutesToday: 0,
    todayDate: today,
    streakDays: streakContinues ? safe.streakDays : 0,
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
    const profiles = parsed.profiles.map((p, idx) =>
      sanitizeAndNormalizeProfile(p, defaults.profiles[idx] ?? defaults.profiles[0], today),
    );
    const activeValid = profiles.some((p) => p.id === parsed.activeProfileId);

    return {
      activeProfileId: activeValid && parsed.activeProfileId ? parsed.activeProfileId : profiles[0].id,
      profiles,
      settings: {
        ...defaults.settings,
        ...(parsed.settings ?? {}),
        // Read-aloud now covers both kids. Older saves only had an age-5 switch,
        // so they start with the new shared switch on.
        autoNarrate:
          typeof parsed.settings?.autoNarrate === 'boolean'
            ? parsed.settings.autoNarrate
            : defaults.settings.autoNarrate,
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
