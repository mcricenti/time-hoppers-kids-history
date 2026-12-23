import type { Mission } from '../types/history';

const ROOTSPROUT_URL = 'https://kids-ela.mcricenti.workers.dev/';

/**
 * Opens this chapter's topic in RootSprout, the kids' writing and spelling app. RootSprout keeps
 * the facts and words for each chapter under "th-" + the mission id; the title is sent too, so a
 * chapter newer than its list still opens. Nothing about the child is in the link.
 */
export function writeAboutItUrl(mission: Pick<Mission, 'id' | 'title'>): string {
  const params = new URLSearchParams({ write: `th-${mission.id}`, topic: mission.title });
  return `${ROOTSPROUT_URL}?${params}`;
}
