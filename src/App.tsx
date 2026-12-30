import { useEffect, useLayoutEffect, useState } from 'react';
import { SEGMENTS } from './data/segments';
import { FUTURE_SEGMENT_IDEAS } from './data/futureSegments';
import type { AgeMode, AppState } from './types/history';
import {
  applySessionCompletionToProfile,
  createDefaultState,
  loadAppState,
  requestPersistentStorage,
  resetSingleProfileProgress,
  saveAppState,
} from './utils/storage';
import { recordCardAnswer } from './utils/srs';
import { getMixedReview, planToday, REVIEW_LIMITS } from './utils/dailyPlan';
import { pickVersion, timesAnswered } from './utils/freshQuestions';
import { playCorrect, unlockAudio } from './utils/sound';
import { TopBar } from './components/TopBar';
import { HomeView } from './components/HomeView';
import { SegmentView } from './components/SegmentView';
import { SessionPlayer } from './components/SessionPlayer';
import { ParentModal } from './components/ParentModal';

type RouteView =
  | { type: 'home' }
  | { type: 'segment'; segmentId: string }
  | { type: 'session'; segmentId?: string; missionId?: string; reviewOnly?: boolean; memoryDay?: boolean };

export function App() {
  const [state, setState] = useState<AppState>(() => loadAppState());
  const [route, setRoute] = useState<RouteView>({ type: 'home' });
  const [showParent, setShowParent] = useState(false);

  useEffect(() => {
    saveAppState(state);
  }, [state]);

  // Every screen shares one page, so a new screen would open wherever the last one was scrolled to.
  useLayoutEffect(() => {
    window.scrollTo(0, 0);
  }, [route]);

  // Ask the browser not to clear saved progress (helps Safari keep it).
  useEffect(() => {
    void requestPersistentStorage();
  }, []);

  // Configure iOS/iPadOS audioSession on the first touch
  useEffect(() => {
    const handleFirstGesture = () => {
      unlockAudio();
    };
    window.addEventListener('pointerdown', handleFirstGesture, { passive: true, once: true });
    return () => {
      window.removeEventListener('pointerdown', handleFirstGesture);
    };
  }, []);

  const activeProfile =
    state.profiles.find((p) => p.id === state.activeProfileId) ?? state.profiles[0];

  const handleSelectProfile = (profileId: string) => {
    setState((prev) => ({ ...prev, activeProfileId: profileId }));
    setRoute({ type: 'home' });
  };

  const handleRecordAnswer = (
    cardId: string,
    segmentId: string,
    isCorrect: boolean,
    isRetry = false,
  ) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === prev.activeProfileId
          ? {
              ...p,
              reviews: recordCardAnswer(
                p.reviews,
                cardId,
                segmentId,
                isCorrect,
                undefined,
                undefined,
                isRetry,
              ),
            }
          : p,
      ),
    }));
  };

  const handleCompleteSession = (
    minutesEarned: number,
    missionId?: string,
    badgeLabel?: string,
    isMemoryDay = false,
  ) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) =>
        p.id === prev.activeProfileId
          ? applySessionCompletionToProfile(
              p,
              minutesEarned,
              missionId,
              badgeLabel,
              undefined,
              isMemoryDay,
            )
          : p,
      ),
    }));
  };

  const handleUpdateProfile = (
    profileId: string,
    patch: { name?: string; avatar?: string; ageMode?: AgeMode },
  ) => {
    setState((prev) => ({
      ...prev,
      profiles: prev.profiles.map((p) => (p.id === profileId ? { ...p, ...patch } : p)),
    }));
  };

  const handleSetVideoUrl = (missionId: string, url: string) => {
    setState((prev) => ({
      ...prev,
      settings: {
        ...prev.settings,
        customVideoUrls: {
          ...prev.settings.customVideoUrls,
          [missionId]: url.trim(),
        },
      },
    }));
  };

  const selectedSegment =
    route.type === 'segment' || route.type === 'session'
      ? SEGMENTS.find((s) => s.id === route.segmentId)
      : undefined;

  const selectedMission =
    route.type === 'session' && selectedSegment && route.missionId
      ? selectedSegment.missions.find((m) => m.id === route.missionId)
      : undefined;

  const todaysPlan = planToday(SEGMENTS, activeProfile);
  const reviewLimits = REVIEW_LIMITS[activeProfile.ageMode];

  // A chapter warms up on due facts from every world. A world's own review stays in that world.
  const dueItemsForSession =
    route.type === 'session'
      ? getMixedReview(
          SEGMENTS,
          activeProfile.reviews,
          route.reviewOnly ? route.segmentId : undefined,
        )
          .slice(
            0,
            route.memoryDay || (route.reviewOnly && route.segmentId)
              ? reviewLimits.memoryDay
              : reviewLimits.warmUp,
          )
          .map((item) => ({
            ...item,
            // Ask each fact a different way at every review.
            question: pickVersion(
              item.question,
              timesAnswered(activeProfile.reviews[item.question.cardId]),
            ),
          }))
      : [];

  return (
    <div className="app-shell">
      <TopBar
        profiles={state.profiles}
        activeProfile={activeProfile}
        soundEnabled={state.settings.soundEnabled}
        onSelectProfile={handleSelectProfile}
        onToggleSound={() => {
          const nextEnabled = !state.settings.soundEnabled;
          setState((prev) => ({
            ...prev,
            settings: { ...prev.settings, soundEnabled: nextEnabled },
          }));
          if (nextEnabled) {
            unlockAudio();
            playCorrect(true);
          }
        }}
        onOpenParent={() => setShowParent(true)}
        onGoHome={() => setRoute({ type: 'home' })}
      />

      {route.type === 'home' && (
        <HomeView
          profile={activeProfile}
          segments={SEGMENTS}
          plan={todaysPlan}
          futureSegments={FUTURE_SEGMENT_IDEAS}
          onOpenSegment={(segmentId) => setRoute({ type: 'segment', segmentId })}
          onStartMission={(segmentId, missionId) =>
            setRoute({ type: 'session', segmentId, missionId })
          }
          onStartMemoryDay={() => setRoute({ type: 'session', reviewOnly: true, memoryDay: true })}
          onStartDueReview={() => setRoute({ type: 'session', reviewOnly: true })}
        />
      )}

      {route.type === 'segment' && selectedSegment && (
        <SegmentView
          segment={selectedSegment}
          profile={activeProfile}
          soundEnabled={state.settings.soundEnabled}
          autoNarrate={state.settings.autoNarrate}
          onBack={() => setRoute({ type: 'home' })}
          onStartMission={(missionId) =>
            setRoute({ type: 'session', segmentId: selectedSegment.id, missionId })
          }
          onStartSegmentReview={() =>
            setRoute({ type: 'session', segmentId: selectedSegment.id, reviewOnly: true })
          }
        />
      )}

      {route.type === 'session' && (
        <SessionPlayer
          key={`${activeProfile.id}-${route.segmentId ?? 'all'}-${route.missionId ?? 'review'}-${route.reviewOnly ? 'r' : 'm'}`}
          profile={activeProfile}
          segment={selectedSegment}
          mission={selectedMission}
          dueItems={dueItemsForSession}
          reviewOnly={route.reviewOnly}
          memoryDay={route.memoryDay}
          nextPlan={todaysPlan}
          customVideoUrl={
            selectedMission ? state.settings.customVideoUrls[selectedMission.id] : undefined
          }
          soundEnabled={state.settings.soundEnabled}
          autoNarrate={state.settings.autoNarrate}
          onRecordAnswer={handleRecordAnswer}
          onCompleteSession={handleCompleteSession}
          onExit={() =>
            selectedSegment
              ? setRoute({ type: 'segment', segmentId: selectedSegment.id })
              : setRoute({ type: 'home' })
          }
        />
      )}

      {showParent && (
        <ParentModal
          state={state}
          segments={SEGMENTS}
          onClose={() => setShowParent(false)}
          onUpdateProfile={handleUpdateProfile}
          onToggleAutoNarrate={() =>
            setState((prev) => ({
              ...prev,
              settings: { ...prev.settings, autoNarrate: !prev.settings.autoNarrate },
            }))
          }
          onSetVideoUrl={handleSetVideoUrl}
          onResetProfile={(profileId) =>
            setState((prev) => ({
              ...prev,
              profiles: prev.profiles.map((p) =>
                p.id === profileId ? resetSingleProfileProgress(p) : p,
              ),
            }))
          }
          onResetAll={() => {
            setState(createDefaultState());
            setRoute({ type: 'home' });
          }}
          onRestoreBackup={(restored) => {
            setState(restored);
            setRoute({ type: 'home' });
          }}
        />
      )}
    </div>
  );
}

export default App;
