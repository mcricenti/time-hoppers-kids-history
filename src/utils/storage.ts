import type { AppSettings, AppState, ChildProfile } from '../types/history';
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
      memoryDaysInRow: 0,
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
      memoryDaysInRow: 0,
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
    memoryDaysInRow: 0,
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
    // Saves and backups made before Memory Days don't have this.
    memoryDaysInRow:
      typeof raw.memoryDaysInRow === 'number' && raw.memoryDaysInRow >= 0 ? raw.memoryDaysInRow : 0,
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

/** Cleans up saved data (from this browser or a backup file) into a safe AppState. */
export function normalizeAppState(input: unknown, today: string = getLocalDateString()): AppState | null {
  if (!input || typeof input !== 'object') return null;
  const parsed = input as Partial<AppState>;
  const rawProfiles = Array.isArray(parsed.profiles)
    ? parsed.profiles.filter((p): p is ChildProfile => Boolean(p) && typeof p === 'object')
    : [];
  if (rawProfiles.length === 0) return null;

  const defaults = createDefaultState();
  const profiles = rawProfiles.map((p, idx) =>
    sanitizeAndNormalizeProfile(p, defaults.profiles[idx] ?? defaults.profiles[0], today),
  );
  const activeValid = profiles.some((p) => p.id === parsed.activeProfileId);
  const rawSettings: Partial<AppSettings> =
    parsed.settings && typeof parsed.settings === 'object' ? parsed.settings : {};

  const customVideoUrls: Record<string, string> = {};
  if (rawSettings.customVideoUrls && typeof rawSettings.customVideoUrls === 'object') {
    for (const [missionId, url] of Object.entries(rawSettings.customVideoUrls)) {
      if (typeof url === 'string') customVideoUrls[missionId] = url;
    }
  }

  return {
    activeProfileId: activeValid && parsed.activeProfileId ? parsed.activeProfileId : profiles[0].id,
    profiles,
    settings: {
      soundEnabled:
        typeof rawSettings.soundEnabled === 'boolean' ? rawSettings.soundEnabled : defaults.settings.soundEnabled,
      // Read-aloud now covers both kids. Older saves only had an age-5 switch,
      // so they start with the new shared switch on.
      autoNarrate:
        typeof rawSettings.autoNarrate === 'boolean' ? rawSettings.autoNarrate : defaults.settings.autoNarrate,
      customVideoUrls,
    },
  };
}

export function loadAppState(): AppState {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (!raw) return createDefaultState();
    return normalizeAppState(JSON.parse(raw)) ?? createDefaultState();
  } catch {
    return createDefaultState();
  }
}

const BACKUP_KIND = 'time-hoppers-backup';

/** Makes the text of a backup file a parent can save outside the browser. */
export function createBackupText(state: AppState, now: Date = new Date()): string {
  return JSON.stringify({ kind: BACKUP_KIND, version: 1, savedAt: now.toISOString(), state }, null, 2);
}

export function backupFileName(now: Date = new Date()): string {
  return `time-hoppers-backup-${getLocalDateString(now)}.json`;
}

/** Reads a backup file. Returns null when the file isn't a Time Hoppers backup. */
export function parseBackupText(text: string, today: string = getLocalDateString()): AppState | null {
  try {
    const parsed = JSON.parse(text) as { kind?: string; state?: unknown };
    if (!parsed || parsed.kind !== BACKUP_KIND) return null;
    return normalizeAppState(parsed.state, today);
  } catch {
    return null;
  }
}

/**
 * Asks the browser to keep saved progress instead of clearing it when space is
 * low or the app hasn't been opened for a while (Safari can clear site data
 * after about a week unless the app is on the Home Screen).
 */
export async function requestPersistentStorage(): Promise<boolean> {
  try {
    const storage = typeof navigator !== 'undefined' ? navigator.storage : undefined;
    if (!storage?.persist) return false;
    if (await storage.persisted?.()) return true;
    return await storage.persist();
  } catch {
    return false;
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
  isMemoryDay = false,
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
    memoryDaysInRow: isMemoryDay
      ? profile.memoryDaysInRow + 1
      : completedMissionIds !== profile.completedMissionIds
        ? 0
        : profile.memoryDaysInRow,
  };
}
