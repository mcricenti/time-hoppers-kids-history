import { useEffect, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Film,
  Pause,
  Volume2,
  Video,
  Sparkles,
  BookOpen,
} from 'lucide-react';
import type {
  ChildProfile,
  HistorySegment,
  Mission,
  QuizQuestion,
  StorySlide,
} from '../types/history';
import { SceneIllustration } from './SceneIllustration';
import { InteractiveWidget } from './InteractiveWidget';
import { HistorySim } from '../sims/HistorySim';
import { SIMS } from '../sims';
import { ConfettiBurst } from './ConfettiBurst';
import { QuestionCard } from './QuestionCard';
import { ReadAlong } from './ReadAlong';
import { ReviewStars } from './ReviewStars';
import {
  getSlideSimId,
  getSlideTry,
  getWorldClue,
  pickRetry,
  pickVersion,
  timesAnswered,
  type RetryQuestion,
} from '../utils/freshQuestions';
import { MAX_MEMORY_DAYS_IN_ROW, reviewMinutes, type DailyPlan } from '../utils/dailyPlan';
import { isReadyToCount } from '../utils/srs';
import { speak, stopSpeaking } from '../utils/speech';
import { playFanfare, playTap, unlockAudio } from '../utils/sound';
import { getYouTubeEmbedUrl } from '../utils/video';
import { writeAboutItUrl } from '../utils/writeAboutIt';

/** 'try' is the quick question right after a story scene, before the next one. */
type SessionStage = 'warmup' | 'story' | 'try' | 'quiz' | 'celebrate';

interface SessionPlayerProps {
  profile: ChildProfile;
  segment?: HistorySegment;
  mission?: Mission;
  /** Due spaced-repetition items snapshotted at session start */
  dueItems: Array<{ segment: HistorySegment; question: QuizQuestion }>;
  reviewOnly?: boolean;
  /** This review is today's whole mission, in place of a new chapter. */
  memoryDay?: boolean;
  /** What "Start Today's Mission" will do next, for the last screen of a Memory Day. */
  nextPlan: DailyPlan;
  customVideoUrl?: string;
  soundEnabled: boolean;
  autoNarrate: boolean;
  onRecordAnswer: (cardId: string, segmentId: string, isCorrect: boolean, isRetry?: boolean) => void;
  onCompleteSession: (
    minutesEarned: number,
    missionId?: string,
    badgeLabel?: string,
    isMemoryDay?: boolean,
  ) => void;
  onExit: () => void;
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

/** The story text, then what to do in the Play Lab when the slide has one. */
function getSlideReadAloud(slide: StorySlide, isAge5: boolean): string {
  const story = `${slide.title}. ${isAge5 ? slide.textAge5 : slide.textAge8}`;
  if (!slide.simId) return story;
  const { goal } = SIMS[slide.simId];
  return `${story} Now you try! ${isAge5 ? goal.age5 : goal.age8}`;
}

/** What a finished Memory Day opened, or how close the next chapter is. */
export function getMemoryDayEnding(next: DailyPlan): string {
  if (next.kind === 'chapter') {
    return `You did it! Your next chapter is open: Day ${next.mission.dayNumber} of ${next.segment.title}.`;
  }
  if (next.allChaptersDone) return 'Great remembering! More facts are ready whenever you are.';
  return `Great remembering! Finish Memory Day ${next.dayInRow} of ${MAX_MEMORY_DAYS_IN_ROW} next, and a new chapter opens.`;
}

export function SessionPlayer({
  profile,
  segment,
  mission,
  dueItems,
  reviewOnly = false,
  memoryDay = false,
  nextPlan,
  customVideoUrl,
  soundEnabled,
  autoNarrate,
  onRecordAnswer,
  onCompleteSession,
  onExit,
}: SessionPlayerProps) {
  const isAge5 = profile.ageMode === 'age5';

  // Snapshot warm-up queue at session start so updating SRS state doesn't mutate/skip items mid-review
  const [warmupQueue] = useState(() => dueItems);

  const initialStage: SessionStage =
    reviewOnly
      ? warmupQueue.length > 0
        ? 'warmup'
        : 'celebrate'
      : warmupQueue.length > 0
        ? 'warmup'
        : 'story';

  const [stage, setStage] = useState<SessionStage>(initialStage);
  const [slideIndex, setSlideIndex] = useState(0);
  const [mediaTab, setMediaTab] = useState<'storybook' | 'photo' | 'video'>('storybook');
  const [photoIndex, setPhotoIndex] = useState(0);
  const [factIndex, setFactIndex] = useState(0);
  const [miniMoviePlaying, setMiniMoviePlaying] = useState(false);
  const [isSpeaking, setIsSpeaking] = useState(false);
  const miniMovieRef = useRef(false);
  const fallbackTimerRef = useRef<number | null>(null);
  /** Set when a child starts playing a sim mid-movie, so the slide isn't read over the sim. */
  const skipNextReadRef = useRef(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  // Quiz & Warm-up queue state
  const [warmupIndex, setWarmupIndex] = useState(0);
  const [quizQueue, setQuizQueue] = useState<RetryQuestion[]>(() => {
    if (!mission) return [];
    // A replayed chapter asks each fact a new way, and never the same way as today's warm-up.
    const questions = mission.questions.map((q) => {
      const inWarmup = dueItems.some((item) => item.question.cardId === q.cardId);
      return pickVersion(q, timesAnswered(profile.reviews[q.cardId]) + (inWarmup ? 1 : 0));
    });
    // The first time through follows the lesson. After that the order changes too.
    const ordered = profile.completedMissionIds.includes(mission.id)
      ? shuffleArray(questions)
      : questions;
    return ordered.map((question) => ({ question, together: false }));
  });
  const [quizIndex, setQuizIndex] = useState(0);
  /** How many times each card was missed in this session. */
  const [misses, setMisses] = useState<Record<string, number>>({});
  const [correctTotal, setCorrectTotal] = useState(0);
  const [attemptTotal, setAttemptTotal] = useState(0);
  /** False when the last right answer was extra practice on a card that isn't due yet. */
  const [lastAnswerCounted, setLastAnswerCounted] = useState(true);

  // Small steps: one scene, then a quick "you try" question, then the next scene
  const triedSlidesRef = useRef<Set<string>>(new Set());
  const resumeMovieRef = useRef(false);
  const [movieResumeIndex, setMovieResumeIndex] = useState<number | null>(null);

  const [sessionCompletedFired, setSessionCompletedFired] = useState(false);

  const clearFallbackTimer = () => {
    if (fallbackTimerRef.current !== null) {
      window.clearTimeout(fallbackTimerRef.current);
      fallbackTimerRef.current = null;
    }
  };

  const stopAllNarration = () => {
    clearFallbackTimer();
    miniMovieRef.current = false;
    setMiniMoviePlaying(false);
    setIsSpeaking(false);
    stopSpeaking();
  };

  const activeQuestionObj: ({ segmentId: string; world: string | null } & RetryQuestion) | null = (() => {
    if (stage === 'warmup') {
      const item = warmupQueue[warmupIndex];
      return item
        ? {
            segmentId: item.segment.id,
            // Mixed questions say which world they are from. A world's own review doesn't need to.
            world: reviewOnly && segment ? null : getWorldClue(item.segment, item.question),
            question: item.question,
            together: false,
          }
        : null;
    }
    if (stage === 'quiz' && segment) {
      const turn = quizQueue[quizIndex];
      return turn ? { segmentId: segment.id, world: null, ...turn } : null;
    }
    return null;
  })();

  // Auto-read slides for both kids (when not in continuous mini-movie mode)
  useEffect(() => {
    if (stage !== 'story' || !mission || miniMoviePlaying) return;
    if (skipNextReadRef.current) {
      skipNextReadRef.current = false;
      return;
    }
    if (autoNarrate) {
      const slide = mission.slides[slideIndex];
      if (slide) {
        setIsSpeaking(true);
        speak(getSlideReadAloud(slide, isAge5), {
          onEnd: () => setIsSpeaking(false),
          onError: () => setIsSpeaking(false),
        });
      }
    }
    return () => {
      if (!miniMovieRef.current) {
        stopSpeaking();
        setIsSpeaking(false);
      }
    };
  }, [stage, slideIndex, mission, isAge5, autoNarrate, miniMoviePlaying]);

  // Close video modal on Escape
  useEffect(() => {
    if (!showVideoModal) return;
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setShowVideoModal(false);
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [showVideoModal]);

  // Clean up speech & timers on unmount
  useEffect(() => {
    return () => {
      clearFallbackTimer();
      miniMovieRef.current = false;
      stopSpeaking();
    };
  }, []);

  const currentSlide = mission?.slides[slideIndex];
  const tryQuestion = segment && currentSlide ? getSlideTry(segment, currentSlide) : null;

  const videoUrl = customVideoUrl || mission?.videoUrl;
  const youtubeEmbed = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null;

  const startMiniMovieFrom = (index: number) => {
    if (!mission) return;
    clearFallbackTimer();
    const slide = mission.slides[index];
    if (!slide) {
      stopAllNarration();
      return;
    }

    setSlideIndex(index);
    setIsSpeaking(true);

    const bodyText = isAge5 ? slide.textAge5 : slide.textAge8;
    const vocabText = slide.vocab
      ? ` Word of the day: ${slide.vocab.term}. ${isAge5 ? slide.vocab.meaningAge5 : slide.vocab.meaningAge8}`
      : '';
    const fullText = `${slide.title}. ${bodyText}${vocabText}`;

    let advanced = false;
    const advanceNext = () => {
      if (advanced) return;
      advanced = true;
      clearFallbackTimer();
      if (!miniMovieRef.current) {
        setIsSpeaking(false);
        return;
      }
      if (segment && getSlideTry(segment, slide) && !triedSlidesRef.current.has(slide.id)) {
        // Pause for the child's turn. A scene with a simulation waits there to be played first.
        miniMovieRef.current = false;
        setMiniMoviePlaying(false);
        setIsSpeaking(false);
        if (!getSlideSimId(slide)) {
          resumeMovieRef.current = true;
          setStage('try');
        } else if (slide.simId) {
          // The story was just read, so only say what to do in the simulation.
          skipNextReadRef.current = true;
          const { goal } = SIMS[slide.simId];
          speak(`Now you try! ${isAge5 ? goal.age5 : goal.age8}`);
        }
        return;
      }
      if (index + 1 < mission.slides.length) {
        startMiniMovieFrom(index + 1);
      } else {
        miniMovieRef.current = false;
        setMiniMoviePlaying(false);
        setIsSpeaking(false);
      }
    };

    // Safety timer in case iPad Safari drops speechSynthesis onend
    const estimatedMs = Math.max(6500, Math.min(26000, fullText.split(/\s+/).length * 520 + 2600));
    fallbackTimerRef.current = window.setTimeout(advanceNext, estimatedMs);

    speak(fullText, {
      onEnd: advanceNext,
      onError: () => {
        clearFallbackTimer();
        miniMovieRef.current = false;
        setMiniMoviePlaying(false);
        setIsSpeaking(false);
      },
    });
  };

  const stopStoryForSim = () => {
    unlockAudio();
    if (miniMovieRef.current) skipNextReadRef.current = true;
    if (miniMovieRef.current || isSpeaking) stopAllNarration();
  };

  const toggleMiniMovie = () => {
    unlockAudio();
    if (miniMoviePlaying) {
      stopAllNarration();
    } else {
      setMediaTab('storybook');
      miniMovieRef.current = true;
      setMiniMoviePlaying(true);
      startMiniMovieFrom(slideIndex);
    }
  };

  const sessionMinutes =
    reviewMinutes(warmupQueue.length) + (reviewOnly ? 0 : (mission?.estimatedMinutes ?? 8));

  const finishCelebrate = () => {
    if (sessionCompletedFired) return;
    setSessionCompletedFired(true);
    playFanfare(soundEnabled);
    const badgeLabel = mission ? `${mission.badgeEmoji} ${mission.badgeName}` : undefined;
    onCompleteSession(sessionMinutes, mission?.id, badgeLabel, memoryDay);
  };

  // Carry on with the mini-movie once the "you try" question has left the screen.
  useEffect(() => {
    if (movieResumeIndex === null) return;
    setMovieResumeIndex(null);
    startMiniMovieFrom(movieResumeIndex);
  }, [movieResumeIndex]);

  /** Moves on from a scene: to its "you try" question first, then the next scene or the quiz. */
  const leaveSlide = () => {
    stopAllNarration();
    playTap(soundEnabled);
    if (tryQuestion && currentSlide && !triedSlidesRef.current.has(currentSlide.id)) {
      resumeMovieRef.current = false;
      setStage('try');
      return;
    }
    goToNextSlide();
  };

  const goToNextSlide = () => {
    if (!mission) return;
    const next = slideIndex + 1;
    if (next >= mission.slides.length) {
      setStage('quiz');
      return;
    }
    setMediaTab('storybook');
    setSlideIndex(next);
    setStage('story');
    if (resumeMovieRef.current) {
      miniMovieRef.current = true;
      setMiniMoviePlaying(true);
      setMovieResumeIndex(next);
    }
  };

  const finishTry = () => {
    playTap(soundEnabled);
    if (currentSlide) triedSlidesRef.current.add(currentSlide.id);
    goToNextSlide();
    resumeMovieRef.current = false;
  };

  const lookAtSlideAgain = () => {
    playTap(soundEnabled);
    resumeMovieRef.current = false;
    setMediaTab('storybook');
    setStage('story');
  };

  const handleAnswer = (isCorrect: boolean, hadSlip: boolean) => {
    if (!activeQuestionObj) return;
    const { cardId } = activeQuestionObj.question;
    const review = profile.reviews[cardId];
    // A matching game finished with a wrong tap along the way comes back tomorrow, like a retry.
    const isRetry = Boolean(misses[cardId]) || hadSlip;

    setLastAnswerCounted(!isCorrect || isRetry || isReadyToCount(review));
    setAttemptTotal((n) => n + 1);
    if (isCorrect) setCorrectTotal((n) => n + 1);
    onRecordAnswer(cardId, activeQuestionObj.segmentId, isCorrect, isRetry);

    if (isCorrect) return;
    const missCount = (misses[cardId] ?? 0) + 1;
    setMisses((prev) => ({ ...prev, [cardId]: missCount }));
    const original = mission?.questions.find((q) => q.cardId === cardId);
    if (stage === 'quiz' && original) {
      // A missed fact keeps coming back until it is right, a little easier each time.
      const again = pickRetry(original, timesAnswered(review) + 1, missCount, isAge5);
      setQuizQueue((prev) => [...prev, again]);
    }
  };

  const handleNextQuestion = () => {
    playTap(soundEnabled);
    stopSpeaking();
    setIsSpeaking(false);

    if (stage === 'warmup') {
      if (warmupIndex + 1 < warmupQueue.length) {
        setWarmupIndex((i) => i + 1);
      } else if (reviewOnly || !mission) {
        setStage('celebrate');
        finishCelebrate();
      } else {
        setStage('story');
      }
      return;
    }

    if (stage === 'quiz') {
      if (quizIndex + 1 < quizQueue.length) {
        setQuizIndex((i) => i + 1);
      } else {
        setStage('celebrate');
        finishCelebrate();
      }
    }
  };

  const lessonQuestionCount = mission?.questions.length ?? 0;
  const quizTag = activeQuestionObj?.together
    ? '🤝 Let’s do this one together'
    : quizIndex < lessonQuestionCount
      ? `⭐ Mastery Check ${quizIndex + 1} of ${lessonQuestionCount}`
      : '💪 Another turn at this one';

  const isLastSlide = slideIndex + 1 >= (mission?.slides.length ?? 0);
  const needsTry =
    tryQuestion !== null && currentSlide !== undefined && !triedSlidesRef.current.has(currentSlide.id);
  const nextLabel = needsTry ? 'You Try!' : isLastSlide ? 'Start Quiz Challenge!' : 'Next Scene';
  const historicalPhotos = mission?.historicalPhotos ?? [];
  const activePhoto = historicalPhotos[photoIndex] ?? historicalPhotos[0];
  const deepFacts = mission?.deepFacts ?? [];
  const activeDeepFact = deepFacts[factIndex] ?? deepFacts[0];

  return (
    <main className="player-card">
      <div className="player-top">
        <button
          type="button"
          className="kid-btn soft"
          style={{ minHeight: 44, padding: '8px 14px' }}
          onClick={() => {
            stopAllNarration();
            onExit();
          }}
        >
          <ArrowLeft size={18} />
          <span>Exit</span>
        </button>

        <div className="stage-pills">
          {warmupQueue.length > 0 && (
            <span className={`stage-pill ${stage === 'warmup' ? 'active' : 'done'}`}>
              {reviewOnly ? '🧠 Memory Questions' : '1. Memory Warm-Up'}
            </span>
          )}
          {!reviewOnly && mission && (
            <>
              <span
                className={`stage-pill ${
                  stage === 'story' || stage === 'try'
                    ? 'active'
                    : stage === 'quiz' || stage === 'celebrate'
                      ? 'done'
                      : ''
                }`}
              >
                {warmupQueue.length > 0 ? '2.' : '1.'} Story & Labs
              </span>
              <span
                className={`stage-pill ${
                  stage === 'quiz' ? 'active' : stage === 'celebrate' ? 'done' : ''
                }`}
              >
                {warmupQueue.length > 0 ? '3.' : '2.'} Mastery Quiz
              </span>
            </>
          )}
          <span className={`stage-pill ${stage === 'celebrate' ? 'active' : ''}`}>
            {reviewOnly ? '🎉 Done!' : '🎉 Badge!'}
          </span>
        </div>
      </div>

      {/* STORY STAGE */}
      {stage === 'story' && mission && currentSlide && (
        <section className="story-stage">
          <div>
            {/* Visual Media Switcher: Storybook Art vs Real Historical Photos vs Real Video */}
            {(historicalPhotos.length > 0 || videoUrl) && (
              <div className="media-tab-bar" role="tablist" aria-label="Visual learning mode">
                <button
                  type="button"
                  role="tab"
                  aria-selected={mediaTab === 'storybook'}
                  className={`media-tab-btn ${mediaTab === 'storybook' ? 'active' : ''}`}
                  onClick={() => {
                    playTap(soundEnabled);
                    setMediaTab('storybook');
                  }}
                >
                  🎨 Storybook Art
                </button>
                {historicalPhotos.length > 0 && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mediaTab === 'photo'}
                    className={`media-tab-btn ${mediaTab === 'photo' ? 'active' : ''}`}
                    onClick={() => {
                      playTap(soundEnabled);
                      stopAllNarration();
                      setMediaTab('photo');
                    }}
                  >
                    📸 Real Photo{historicalPhotos.length > 1 ? `s (${historicalPhotos.length})` : ''}
                  </button>
                )}
                {videoUrl && (
                  <button
                    type="button"
                    role="tab"
                    aria-selected={mediaTab === 'video'}
                    className={`media-tab-btn ${mediaTab === 'video' ? 'active' : ''}`}
                    onClick={() => {
                      playTap(soundEnabled);
                      stopAllNarration();
                      setMediaTab('video');
                    }}
                  >
                    🎬 Watch Video
                  </button>
                )}
              </div>
            )}

            <div className="scene-frame">
              {mediaTab === 'storybook' && (
                <>
                  <SceneIllustration
                    id={currentSlide.illustrationId}
                    cameraFocus={currentSlide.cameraFocus}
                    hotspots={currentSlide.hotspots}
                    ageMode={profile.ageMode}
                    soundEnabled={soundEnabled}
                    animate
                    kenBurns={miniMoviePlaying || isSpeaking}
                  />
                  {(miniMoviePlaying || isSpeaking) && (
                    <div className="speaking-pill">
                      <span className="eq-bars" aria-hidden="true">
                        <span />
                        <span />
                        <span />
                      </span>
                      <span>{miniMoviePlaying ? 'Playing Mini-Movie...' : 'Reading Aloud...'}</span>
                    </div>
                  )}
                  {currentSlide.hotspots && currentSlide.hotspots.length > 0 && !(miniMoviePlaying || isSpeaking) && (
                    <div className="hotspot-hint-pill">
                      👆 Tap {currentSlide.hotspots.length} glowing pins on the picture!
                    </div>
                  )}
                </>
              )}

              {mediaTab === 'photo' && activePhoto && (
                <div className="real-photo-stage">
                  <img
                    src={activePhoto.src}
                    alt={isAge5 ? activePhoto.captionAge5 : activePhoto.captionAge8}
                    className="real-photo-img"
                  />
                  <div className="real-photo-badge">
                    📸 REAL HISTORY PHOTO • {activePhoto.year}
                  </div>
                  <div className="real-photo-caption">
                    <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'flex-start', gap: 10 }}>
                      <p style={{ margin: 0 }}>
                        <ReadAlong
                          text={isAge5 ? activePhoto.captionAge5 : activePhoto.captionAge8}
                        />
                      </p>
                      <button
                        type="button"
                        className="hotspot-mini-btn"
                        aria-label="Read photo caption aloud"
                        onClick={() =>
                          speak(isAge5 ? activePhoto.captionAge5 : activePhoto.captionAge8)
                        }
                      >
                        <Volume2 size={15} />
                      </button>
                    </div>
                    <div style={{ fontSize: '0.74rem', opacity: 0.8, marginTop: 4 }}>
                      Archive Credit: {activePhoto.credit}
                    </div>
                    {historicalPhotos.length > 1 && (
                      <div style={{ display: 'flex', gap: 6, marginTop: 8 }}>
                        {historicalPhotos.map((ph, idx) => (
                          <button
                            key={ph.src}
                            type="button"
                            className={`pill-tab ${idx === photoIndex ? 'active' : ''}`}
                            style={{ minHeight: 30, padding: '3px 10px', fontSize: '0.78rem' }}
                            onClick={() => {
                              playTap(soundEnabled);
                              setPhotoIndex(idx);
                            }}
                          >
                            Photo {idx + 1}
                          </button>
                        ))}
                      </div>
                    )}
                  </div>
                </div>
              )}

              {mediaTab === 'video' && videoUrl && (
                <div className="inline-video-stage">
                  {youtubeEmbed ? (
                    <iframe
                      src={youtubeEmbed}
                      title={mission.videoTitle ?? `${mission.title} History Video`}
                      className="inline-video-iframe"
                      allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                      allowFullScreen
                    />
                  ) : (
                    <div className="scene-fallback">
                      <span className="scene-fallback-emoji">🎬</span>
                      <a href={videoUrl} target="_blank" rel="noreferrer" className="kid-btn gold">
                        Open History Video ↗
                      </a>
                    </div>
                  )}
                  <div className="inline-video-bar">
                    <span>
                      🎬 <strong>{mission.videoTitle ?? 'Curated History Video'}</strong>
                      {mission.videoChannel ? ` • ${mission.videoChannel}` : ''}
                    </span>
                    <a
                      href={videoUrl}
                      target="_blank"
                      rel="noreferrer"
                      style={{ color: '#fde047', fontWeight: 800, fontSize: '0.82rem', textDecoration: 'none' }}
                    >
                      Open in YouTube ↗
                    </a>
                  </div>
                </div>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 12 }}>
              <span style={{ fontWeight: 800, color: 'var(--text-muted)' }}>
                Scene {slideIndex + 1} of {mission.slides.length}
                {mission.locationLabel ? ` • 📍 ${mission.locationLabel}` : ''}
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                {mission.slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Go to scene ${idx + 1}`}
                    onClick={() => {
                      stopAllNarration();
                      setMediaTab('storybook');
                      setSlideIndex(idx);
                    }}
                    style={{
                      width: idx === slideIndex ? 28 : 12,
                      height: 12,
                      borderRadius: 999,
                      background: idx === slideIndex ? 'var(--primary)' : '#cbd5e1',
                      transition: 'all 0.2s ease',
                    }}
                  />
                ))}
              </div>
            </div>

            {currentSlide.simId && (
              <HistorySim
                key={currentSlide.id}
                simId={currentSlide.simId}
                ageMode={profile.ageMode}
                soundEnabled={soundEnabled}
                autoNarrate={autoNarrate}
                onInteract={stopStoryForSim}
              />
            )}

            {currentSlide.widgetId && (
              <InteractiveWidget
                widgetId={currentSlide.widgetId}
                ageMode={profile.ageMode}
                childName={profile.name}
                soundEnabled={soundEnabled}
              />
            )}

            {/* Bonus Mega Fun Facts Deck */}
            {deepFacts.length > 0 && activeDeepFact && (
              <div className="deep-facts-deck">
                <div className="deep-facts-head">
                  <span>
                    🤩 <strong>Bonus Fun Facts ({factIndex + 1}/{deepFacts.length})</strong>
                  </span>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="mini-speak-btn"
                      aria-label="Read fun fact aloud"
                      onClick={() =>
                        speak(
                          `${activeDeepFact.title}. ${
                            isAge5 ? activeDeepFact.detailAge5 : activeDeepFact.detailAge8
                          }`,
                        )
                      }
                    >
                      <Volume2 size={15} />
                    </button>
                    <button
                      type="button"
                      className="pill-tab active"
                      style={{ minHeight: 32, padding: '4px 11px', fontSize: '0.82rem' }}
                      onClick={() => {
                        playTap(soundEnabled);
                        setFactIndex((i) => (i + 1) % deepFacts.length);
                      }}
                    >
                      Next Fact →
                    </button>
                  </div>
                </div>
                <div className="deep-fact-body">
                  <span style={{ fontSize: '1.55rem', flexShrink: 0 }}>{activeDeepFact.emoji}</span>
                  <div>
                    <div style={{ fontWeight: 800, marginBottom: 2 }}>{activeDeepFact.title}</div>
                    <div style={{ fontSize: '0.92rem', lineHeight: 1.46, color: 'var(--text-main)' }}>
                      <ReadAlong
                        text={isAge5 ? activeDeepFact.detailAge5 : activeDeepFact.detailAge8}
                      />
                    </div>
                  </div>
                </div>
              </div>
            )}
          </div>

          <div className="story-copy">
            <div style={{ fontSize: '0.86rem', fontWeight: 800, color: 'var(--primary)', marginBottom: 4 }}>
              DAY {mission.dayNumber} {mission.yearLabel ? `• 🕰️ ${mission.yearLabel}` : ''}
            </div>
            <h2>
              <ReadAlong text={currentSlide.title} />
            </h2>
            <p className="story-text">
              <ReadAlong text={isAge5 ? currentSlide.textAge5 : currentSlide.textAge8} />
            </p>

            {currentSlide.vocab && (
              <div className="vocab-box">
                <div className="vocab-head">
                  <span style={{ display: 'inline-flex', alignItems: 'center', gap: 6 }}>
                    <BookOpen size={16} />
                    <strong>Word of the Day: {currentSlide.vocab.term}</strong>
                    {currentSlide.vocab.pronunciation && (
                      <span className="vocab-pron">({currentSlide.vocab.pronunciation})</span>
                    )}
                  </span>
                  <button
                    type="button"
                    className="mini-speak-btn"
                    aria-label={`Pronounce ${currentSlide.vocab.term}`}
                    onClick={() =>
                      speak(
                        `${currentSlide.vocab!.term}. ${
                          isAge5 ? currentSlide.vocab!.meaningAge5 : currentSlide.vocab!.meaningAge8
                        }`,
                      )
                    }
                  >
                    <Volume2 size={15} />
                  </button>
                </div>
                <div style={{ fontSize: '0.94rem', lineHeight: 1.45 }}>
                  <ReadAlong
                    text={isAge5 ? currentSlide.vocab.meaningAge5 : currentSlide.vocab.meaningAge8}
                  />
                </div>
              </div>
            )}

            {currentSlide.funFact && (
              <div className="fun-fact-box">💡 {currentSlide.funFact}</div>
            )}

            <div className="story-controls">
              <button
                type="button"
                className="kid-btn soft"
                onClick={() => {
                  unlockAudio();
                  stopAllNarration();
                  setIsSpeaking(true);
                  speak(getSlideReadAloud(currentSlide, isAge5), {
                    onEnd: () => setIsSpeaking(false),
                    onError: () => setIsSpeaking(false),
                  });
                }}
              >
                <Volume2 size={20} />
                <span>Read to Me</span>
              </button>

              <button
                type="button"
                className={`kid-btn ${miniMoviePlaying ? 'gold' : 'green'}`}
                onClick={toggleMiniMovie}
              >
                {miniMoviePlaying ? <Pause size={20} /> : <Film size={20} />}
                <span>{miniMoviePlaying ? 'Pause Mini-Movie' : 'Play Mini-Movie'}</span>
              </button>

              {videoUrl && (
                <button
                  type="button"
                  className="kid-btn soft"
                  onClick={() => {
                    stopAllNarration();
                    setShowVideoModal(true);
                  }}
                >
                  <Video size={20} />
                  <span>Watch Video</span>
                </button>
              )}
            </div>

            <div style={{ display: 'flex', justifyContent: 'space-between', marginTop: 22, gap: 10 }}>
              <button
                type="button"
                className="kid-btn soft"
                disabled={slideIndex === 0}
                onClick={() => {
                  stopAllNarration();
                  setSlideIndex((i) => Math.max(0, i - 1));
                }}
              >
                ← Back
              </button>

              <button
                type="button"
                className={`kid-btn ${isLastSlide ? 'gold' : ''}`}
                onClick={leaveSlide}
              >
                <span>{nextLabel}</span>
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* YOU TRY: one quick question about the scene that was just taught */}
      {stage === 'try' && currentSlide && tryQuestion && mission && (
        <QuestionCard
          key={`try-${currentSlide.id}`}
          question={tryQuestion}
          isAge5={isAge5}
          soundEnabled={soundEnabled}
          autoNarrate={autoNarrate}
          tag={`🙋 You try! Step ${slideIndex + 1} of ${mission.slides.length}`}
          missLine="Good try! Here is the answer."
          onContinue={finishTry}
          onLookAgain={lookAtSlideAgain}
          lookAgainLabel={getSlideSimId(currentSlide) ? 'Play it again' : 'Look at the story again'}
        />
      )}

      {/* WARMUP OR QUIZ STAGE */}
      {(stage === 'warmup' || stage === 'quiz') && activeQuestionObj && (
        <QuestionCard
          key={`${stage}-${stage === 'warmup' ? warmupIndex : quizIndex}`}
          question={activeQuestionObj.question}
          isAge5={isAge5}
          soundEnabled={soundEnabled}
          autoNarrate={autoNarrate}
          tag={
            stage === 'warmup'
              ? `🔁 Memory ${warmupIndex + 1} of ${warmupQueue.length}`
              : quizTag
          }
          world={activeQuestionObj.world ?? undefined}
          together={activeQuestionObj.together}
          missLine={
            stage === 'warmup'
              ? 'Good try! This one will come back tomorrow.'
              : 'Good try! You will get another turn at this one.'
          }
          onAnswer={handleAnswer}
          onContinue={handleNextQuestion}
          answerNote={
            <ReviewStars
              review={profile.reviews[activeQuestionObj.question.cardId]}
              counted={lastAnswerCounted}
            />
          }
        />
      )}

      {/* CELEBRATION STAGE */}
      {stage === 'celebrate' && (
        <section className="celebrate-box">
          <ConfettiBurst />
          <div style={{ position: 'relative', zIndex: 2 }}>
            <div className="celebrate-emoji">{mission?.badgeEmoji ?? '🏆'}</div>
            <h1 style={{ fontSize: '2.2rem', marginTop: 10, marginBottom: 8 }}>
              {reviewOnly
                ? warmupQueue.length === 0
                  ? 'All Caught Up!'
                  : memoryDay
                    ? 'Memory Day Complete!'
                    : 'Memory Boost Complete!'
                : `You Earned: ${mission?.badgeName}!`}
            </h1>
            <p style={{ fontSize: '1.12rem', color: 'var(--text-muted)', maxWidth: 540, margin: '0 auto 20px' }}>
              {reviewOnly
                ? warmupQueue.length === 0
                  ? 'No spaced-repetition cards are due right now. Try exploring a new day on the map!'
                  : memoryDay
                    ? getMemoryDayEnding(nextPlan)
                    : 'Great remembering! Each fact comes back again later, to keep it strong.'
                : `Way to go, ${profile.name.split(' ')[0]}! Your daily streak is glowing and your facts are scheduled for smart spaced review.`}
            </p>

            <div style={{ display: 'inline-flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
              {attemptTotal > 0 && (
                <div className="stat-chip">
                  <Sparkles size={18} />
                  <span>
                    {correctTotal}/{attemptTotal} answers right
                  </span>
                </div>
              )}
              {(!reviewOnly || warmupQueue.length > 0) && (
                <div className="stat-chip time">
                  <span>+{sessionMinutes} min{sessionMinutes === 1 ? '' : 's'} learned today</span>
                </div>
              )}
            </div>

            <div style={{ marginTop: 26, display: 'flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
              {!reviewOnly && mission && (
                <a
                  className="kid-btn soft"
                  style={{ textDecoration: 'none' }}
                  href={writeAboutItUrl(mission)}
                  target="_blank"
                  rel="noopener"
                  onClick={stopSpeaking}
                >
                  <span>✍️ Write about it in RootSprout</span>
                </a>
              )}
              <button type="button" className="kid-btn gold" onClick={onExit}>
                <span>Back to Adventure Map</span>
                <ArrowRight size={20} />
              </button>
            </div>
          </div>
        </section>
      )}

      {/* Optional Parent-Provided Bonus Video Modal */}
      {showVideoModal && videoUrl && (
        <div className="modal-backdrop" onClick={() => setShowVideoModal(false)}>
          <div className="modal-panel" role="dialog" aria-modal="true" aria-label="Video" onClick={(e) => e.stopPropagation()}>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14 }}>
              <h3>🎬 Bonus History Video</h3>
              <button type="button" className="kid-btn soft" style={{ minHeight: 40 }} onClick={() => setShowVideoModal(false)}>
                Close
              </button>
            </div>
            {youtubeEmbed ? (
              <div style={{ position: 'relative', paddingBottom: '56.25%', height: 0, borderRadius: 16, overflow: 'hidden' }}>
                <iframe
                  src={youtubeEmbed}
                  title="History Bonus Video"
                  style={{ position: 'absolute', inset: 0, width: '100%', height: '100%', border: 0 }}
                  allow="accelerometer; autoplay; clipboard-write; encrypted-media; gyroscope; picture-in-picture"
                  allowFullScreen
                />
              </div>
            ) : (
              <div>
                <p>Open the parent-curated video link in a new tab:</p>
                <a href={videoUrl} target="_blank" rel="noreferrer" className="kid-btn">
                  Open Video Link ↗
                </a>
              </div>
            )}
          </div>
        </div>
      )}
    </main>
  );
}
