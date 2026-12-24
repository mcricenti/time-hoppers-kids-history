import { useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowLeft,
  ArrowRight,
  Film,
  Pause,
  Volume2,
  Video,
  CheckCircle,
  Sparkles,
  HelpCircle,
  BookOpen,
} from 'lucide-react';
import type {
  ChildProfile,
  HistorySegment,
  LeitnerBox,
  Mission,
  OrderItem,
  QuizOption,
  QuizQuestion,
  StorySlide,
} from '../types/history';
import { SceneIllustration } from './SceneIllustration';
import { InteractiveWidget } from './InteractiveWidget';
import { HistorySim } from '../sims/HistorySim';
import { SIMS } from '../sims';
import { ConfettiBurst } from './ConfettiBurst';
import { BOX_LABELS } from '../utils/srs';
import { speak, stopSpeaking } from '../utils/speech';
import { playCorrect, playFanfare, playTap, playTryAgain, unlockAudio } from '../utils/sound';
import { getYouTubeEmbedUrl } from '../utils/video';
import { writeAboutItUrl } from '../utils/writeAboutIt';

type SessionStage = 'warmup' | 'story' | 'quiz' | 'celebrate';

interface SessionPlayerProps {
  profile: ChildProfile;
  segment?: HistorySegment;
  mission?: Mission;
  /** Due spaced-repetition items snapshotted at session start */
  dueItems: Array<{ segment: HistorySegment; question: QuizQuestion }>;
  reviewOnly?: boolean;
  customVideoUrl?: string;
  soundEnabled: boolean;
  autoNarrate: boolean;
  onRecordAnswer: (cardId: string, segmentId: string, isCorrect: boolean, isRetry?: boolean) => void;
  onCompleteSession: (minutesEarned: number, missionId?: string, badgeLabel?: string) => void;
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

export function SessionPlayer({
  profile,
  segment,
  mission,
  dueItems,
  reviewOnly = false,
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
  const [quizQueue, setQuizQueue] = useState<QuizQuestion[]>(() =>
    mission ? [...mission.questions] : [],
  );
  const [quizIndex, setQuizIndex] = useState(0);
  const [missedCardIds, setMissedCardIds] = useState<Set<string>>(() => new Set());
  const [correctTotal, setCorrectTotal] = useState(0);
  const [attemptTotal, setAttemptTotal] = useState(0);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean | null>(null);
  const [showHint, setShowHint] = useState(false);

  // Per-question interactive state
  const [shuffledOptions, setShuffledOptions] = useState<QuizOption[]>([]);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [orderDraft, setOrderDraft] = useState<OrderItem[]>([]);

  // Match Pairs mini-game state
  const [shuffledRightIds, setShuffledRightIds] = useState<string[]>([]);
  const [selectedLeftId, setSelectedLeftId] = useState<string | null>(null);
  const [matchedPairIds, setMatchedPairIds] = useState<string[]>([]);
  const [wrongMatchFlash, setWrongMatchFlash] = useState<string | null>(null);
  const [hadMatchMistake, setHadMatchMistake] = useState(false);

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

  const activeQuestionObj: { segmentId: string; question: QuizQuestion } | null = useMemo(() => {
    if (stage === 'warmup') {
      const item = warmupQueue[warmupIndex];
      return item ? { segmentId: item.segment.id, question: item.question } : null;
    }
    if (stage === 'quiz' && segment) {
      const q = quizQueue[quizIndex];
      return q ? { segmentId: segment.id, question: q } : null;
    }
    return null;
  }, [stage, warmupQueue, warmupIndex, segment, quizQueue, quizIndex]);

  // Reset answer UI & shuffle options whenever the active question changes
  useEffect(() => {
    setAnsweredCorrectly(null);
    setShowHint(false);
    setSelectedOptionId(null);
    setSelectedBool(null);
    setSelectedLeftId(null);
    setMatchedPairIds([]);
    setWrongMatchFlash(null);
    setHadMatchMistake(false);

    const q = activeQuestionObj?.question;
    if (q?.type === 'multiple-choice' && q.options) {
      setShuffledOptions(shuffleArray(q.options));
    } else {
      setShuffledOptions([]);
    }

    if (q?.type === 'order' && q.orderItems) {
      let shuffled = shuffleArray(q.orderItems);
      if (
        q.orderItems.length > 1 &&
        shuffled.every((item, idx) => item.id === q.orderItems![idx].id)
      ) {
        shuffled = [...q.orderItems].reverse();
      }
      setOrderDraft(shuffled);
    } else {
      setOrderDraft([]);
    }

    if (q?.type === 'match' && q.matchPairs) {
      const ids = q.matchPairs.map((p) => p.id);
      let shuffled = shuffleArray(ids);
      if (ids.length > 1 && shuffled.every((id, idx) => id === ids[idx])) {
        shuffled = [...ids].reverse();
      }
      setShuffledRightIds(shuffled);
    } else {
      setShuffledRightIds([]);
    }
  }, [activeQuestionObj?.question?.id, stage, warmupIndex, quizIndex]);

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

  // Auto-read quiz prompts for both kids so they can play independently!
  useEffect(() => {
    if ((stage !== 'warmup' && stage !== 'quiz') || !activeQuestionObj) return;
    if (autoNarrate) {
      const q = activeQuestionObj.question;
      speak(isAge5 ? q.promptAge5 : q.promptAge8);
    }
    return () => {
      stopSpeaking();
    };
  }, [stage, warmupIndex, quizIndex, activeQuestionObj?.question?.id, isAge5, autoNarrate]);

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

  const finishCelebrate = () => {
    if (sessionCompletedFired) return;
    setSessionCompletedFired(true);
    playFanfare(soundEnabled);
    const mins = reviewOnly ? 4 : (mission?.estimatedMinutes ?? 8);
    const badgeLabel = mission ? `${mission.badgeEmoji} ${mission.badgeName}` : undefined;
    onCompleteSession(mins, mission?.id, badgeLabel);
  };

  const handleAnswerCheck = (isCorrect: boolean) => {
    if (!activeQuestionObj) return;
    const { cardId } = activeQuestionObj.question;
    const isRetry = missedCardIds.has(cardId);

    setAnsweredCorrectly(isCorrect);
    setAttemptTotal((n) => n + 1);
    if (isCorrect) setCorrectTotal((n) => n + 1);

    onRecordAnswer(cardId, activeQuestionObj.segmentId, isCorrect, isRetry);

    if (isCorrect) {
      playCorrect(soundEnabled);
    } else {
      playTryAgain(soundEnabled);
      setMissedCardIds((prev) => new Set(prev).add(cardId));
      if (stage === 'quiz') {
        const missed = activeQuestionObj.question;
        setQuizQueue((prev) => {
          const occurrences = prev.filter((item) => item.id === missed.id).length;
          return occurrences < 2 ? [...prev, missed] : prev;
        });
      }
    }
  };

  const handleMatchRightTap = (rightPairId: string) => {
    if (!activeQuestionObj) return;
    const q = activeQuestionObj.question;
    if (!q.matchPairs || !selectedLeftId || answeredCorrectly !== null) return;
    if (matchedPairIds.includes(rightPairId)) return;

    if (selectedLeftId === rightPairId) {
      playCorrect(soundEnabled);
      const nextMatched = [...matchedPairIds, rightPairId];
      setMatchedPairIds(nextMatched);
      setSelectedLeftId(null);
      setWrongMatchFlash(null);

      if (nextMatched.length === q.matchPairs.length) {
        // Completed all pairs! If they made a mistake midway, record as retry-level Box 1 reinforcement
        const { cardId } = q;
        const isRetry = missedCardIds.has(cardId) || hadMatchMistake;
        setAnsweredCorrectly(true);
        setAttemptTotal((n) => n + 1);
        setCorrectTotal((n) => n + 1);
        onRecordAnswer(cardId, activeQuestionObj.segmentId, true, isRetry);
      }
    } else {
      playTryAgain(soundEnabled);
      setHadMatchMistake(true);
      setWrongMatchFlash(rightPairId);
      window.setTimeout(() => setWrongMatchFlash(null), 550);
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

  const moveOrderItem = (idx: number, direction: -1 | 1) => {
    if (answeredCorrectly !== null) return;
    const target = idx + direction;
    if (target < 0 || target >= orderDraft.length) return;
    playTap(soundEnabled);
    setOrderDraft((prev) => {
      const next = [...prev];
      [next[idx], next[target]] = [next[target], next[idx]];
      return next;
    });
  };

  const checkOrderAnswer = () => {
    const q = activeQuestionObj?.question;
    if (!q?.orderItems) return;
    const ok = q.orderItems.every((item, idx) => orderDraft[idx]?.id === item.id);
    handleAnswerCheck(ok);
  };

  const currentSlide = mission?.slides[slideIndex];
  const historicalPhotos = mission?.historicalPhotos ?? [];
  const activePhoto = historicalPhotos[photoIndex] ?? historicalPhotos[0];
  const deepFacts = mission?.deepFacts ?? [];
  const activeDeepFact = deepFacts[factIndex] ?? deepFacts[0];
  const currentCardBox: LeitnerBox = activeQuestionObj
    ? (profile.reviews[activeQuestionObj.question.cardId]?.box ?? 1)
    : 1;
  const activeHint = activeQuestionObj
    ? isAge5
      ? activeQuestionObj.question.hintAge5
      : activeQuestionObj.question.hintAge8
    : undefined;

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
              1. Memory Warm-Up
            </span>
          )}
          {!reviewOnly && mission && (
            <>
              <span
                className={`stage-pill ${
                  stage === 'story' ? 'active' : stage === 'quiz' || stage === 'celebrate' ? 'done' : ''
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
            🎉 Badge!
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
                        {isAge5 ? activePhoto.captionAge5 : activePhoto.captionAge8}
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
                      {isAge5 ? activeDeepFact.detailAge5 : activeDeepFact.detailAge8}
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
            <h2>{currentSlide.title}</h2>
            <p className="story-text">
              {isAge5 ? currentSlide.textAge5 : currentSlide.textAge8}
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
                  {isAge5 ? currentSlide.vocab.meaningAge5 : currentSlide.vocab.meaningAge8}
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

              {slideIndex + 1 < mission.slides.length ? (
                <button
                  type="button"
                  className="kid-btn"
                  onClick={() => {
                    stopAllNarration();
                    playTap(soundEnabled);
                    setMediaTab('storybook');
                    setSlideIndex((i) => i + 1);
                  }}
                >
                  <span>Next Scene</span>
                  <ArrowRight size={20} />
                </button>
              ) : (
                <button
                  type="button"
                  className="kid-btn gold"
                  onClick={() => {
                    stopAllNarration();
                    playTap(soundEnabled);
                    setStage('quiz');
                  }}
                >
                  <span>Start Quiz Challenge!</span>
                  <ArrowRight size={20} />
                </button>
              )}
            </div>
          </div>
        </section>
      )}

      {/* WARMUP OR QUIZ STAGE */}
      {(stage === 'warmup' || stage === 'quiz') && activeQuestionObj && (
        <section className="quiz-box">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 14, flexWrap: 'wrap', gap: 8 }}>
            <span className="due-pill" style={{ background: '#eff6ff', color: '#1d4ed8', borderColor: '#bfdbfe' }}>
              {stage === 'warmup'
                ? `🔁 Spaced Review ${warmupIndex + 1} of ${warmupQueue.length}`
                : `⭐ Mastery Check ${quizIndex + 1} of ${quizQueue.length}`}
            </span>

            <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
              {activeHint && answeredCorrectly === null && (
                <button
                  type="button"
                  className="kid-btn soft"
                  style={{ minHeight: 42, padding: '6px 13px', fontSize: '0.92rem' }}
                  onClick={() => {
                    playTap(soundEnabled);
                    setShowHint((v) => !v);
                  }}
                >
                  <HelpCircle size={17} />
                  <span>{showHint ? 'Hide Clue' : 'Need a Clue?'}</span>
                </button>
              )}

              <button
                type="button"
                className="kid-btn soft"
                style={{ minHeight: 42, padding: '6px 14px', fontSize: '0.94rem' }}
                onClick={() => {
                  const prompt = isAge5
                    ? activeQuestionObj.question.promptAge5
                    : activeQuestionObj.question.promptAge8;
                  speak(prompt);
                }}
              >
                <Volume2 size={18} />
                <span>Read Question</span>
              </button>
            </div>
          </div>

          <h2 className="quiz-prompt">
            {isAge5
              ? activeQuestionObj.question.promptAge5
              : activeQuestionObj.question.promptAge8}
          </h2>

          {showHint && activeHint && answeredCorrectly === null && (
            <div className="fun-fact-box" style={{ marginBottom: 14 }}>
              🕵️ Clue: {activeHint}
            </div>
          )}

          {/* Shuffled Multiple Choice (with per-option speaker button for Age 5!) */}
          {activeQuestionObj.question.type === 'multiple-choice' && shuffledOptions.length > 0 && (
            <div className="options-stack">
              {shuffledOptions.map((opt) => {
                const isPicked = selectedOptionId === opt.id;
                const isCorrectOpt = opt.id === activeQuestionObj.question.correctOptionId;
                let cls = 'option-btn';
                if (answeredCorrectly !== null) {
                  if (isCorrectOpt) cls += ' correct';
                  else if (isPicked) cls += ' wrong';
                }
                const labelText = isAge5 ? opt.labelAge5 : opt.labelAge8;

                return (
                  <div key={opt.id} style={{ display: 'flex', gap: 8, alignItems: 'stretch' }}>
                    <button
                      type="button"
                      className={cls}
                      disabled={answeredCorrectly !== null}
                      onClick={() => {
                        setSelectedOptionId(opt.id);
                        handleAnswerCheck(opt.id === activeQuestionObj.question.correctOptionId);
                      }}
                    >
                      <span className="option-emoji">{opt.emoji}</span>
                      <span>{labelText}</span>
                    </button>
                    {(isAge5 || autoNarrate) && (
                      <button
                        type="button"
                        className="option-speak-btn"
                        aria-label={`Read choice: ${labelText}`}
                        onClick={() => speak(labelText)}
                      >
                        <Volume2 size={20} />
                      </button>
                    )}
                  </div>
                );
              })}
            </div>
          )}

          {/* True / False ("Fact or Fib") */}
          {activeQuestionObj.question.type === 'true-false' && (
            <div className="tf-grid">
              {[
                { val: true, label: 'FACT! (True)', emoji: '✅' },
                { val: false, label: 'FIB! (False)', emoji: '🙅' },
              ].map((choice) => {
                const isPicked = selectedBool === choice.val;
                const isCorrectVal = choice.val === activeQuestionObj.question.correctBool;
                let cls = 'option-btn';
                if (answeredCorrectly !== null) {
                  if (isCorrectVal) cls += ' correct';
                  else if (isPicked) cls += ' wrong';
                }

                return (
                  <button
                    key={String(choice.val)}
                    type="button"
                    className={cls}
                    style={{ justifyContent: 'center' }}
                    disabled={answeredCorrectly !== null}
                    onClick={() => {
                      setSelectedBool(choice.val);
                      handleAnswerCheck(choice.val === activeQuestionObj.question.correctBool);
                    }}
                  >
                    <span className="option-emoji">{choice.emoji}</span>
                    <span>{choice.label}</span>
                  </button>
                );
              })}
            </div>
          )}

          {/* Chronological Order Mini-Game */}
          {activeQuestionObj.question.type === 'order' && (
            <div className="options-stack">
              {orderDraft.map((item, idx) => (
                <div key={item.id} className="order-row">
                  <div style={{ display: 'flex', alignItems: 'center', gap: 12 }}>
                    <span
                      style={{
                        width: 34,
                        height: 34,
                        borderRadius: 10,
                        background: '#dbeafe',
                        color: '#1d4ed8',
                        display: 'grid',
                        placeItems: 'center',
                        fontWeight: 800,
                      }}
                    >
                      {idx + 1}
                    </span>
                    <span style={{ fontSize: '1.5rem' }}>{item.emoji}</span>
                    <span style={{ fontWeight: 800, fontSize: '1.04rem' }}>
                      {isAge5 ? item.labelAge5 : item.labelAge8}
                    </span>
                  </div>

                  {answeredCorrectly === null && (
                    <div className="order-arrows">
                      <button
                        type="button"
                        className="arrow-btn"
                        aria-label="Move earlier"
                        disabled={idx === 0}
                        onClick={() => moveOrderItem(idx, -1)}
                      >
                        ↑
                      </button>
                      <button
                        type="button"
                        className="arrow-btn"
                        aria-label="Move later"
                        disabled={idx === orderDraft.length - 1}
                        onClick={() => moveOrderItem(idx, 1)}
                      >
                        ↓
                      </button>
                    </div>
                  )}
                </div>
              ))}

              {answeredCorrectly === null && (
                <button type="button" className="kid-btn gold" onClick={checkOrderAnswer}>
                  <CheckCircle size={20} />
                  <span>Check My Order!</span>
                </button>
              )}
            </div>
          )}

          {/* Match Pairs Mini-Game */}
          {activeQuestionObj.question.type === 'match' && activeQuestionObj.question.matchPairs && (
            <div>
              <p style={{ margin: '0 0 12px', fontSize: '0.94rem', fontWeight: 800, color: 'var(--text-muted)' }}>
                👆 Tap a card on the left, then tap its matching partner on the right!
              </p>
              <div className="match-grid">
                <div className="match-col">
                  {activeQuestionObj.question.matchPairs.map((pair) => {
                    const isMatched = matchedPairIds.includes(pair.id);
                    const isSelected = selectedLeftId === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isMatched}
                        className={`match-card ${isMatched ? 'matched' : isSelected ? 'selected' : ''}`}
                        onClick={() => {
                          playTap(soundEnabled);
                          setSelectedLeftId(pair.id);
                        }}
                      >
                        <span style={{ fontSize: '1.45rem' }}>{pair.leftEmoji}</span>
                        <span>{isAge5 ? pair.leftAge5 : pair.leftAge8}</span>
                      </button>
                    );
                  })}
                </div>

                <div className="match-col">
                  {shuffledRightIds.map((id) => {
                    const pair = activeQuestionObj.question.matchPairs!.find((p) => p.id === id);
                    if (!pair) return null;
                    const isMatched = matchedPairIds.includes(pair.id);
                    const isWrong = wrongMatchFlash === pair.id;
                    return (
                      <button
                        key={pair.id}
                        type="button"
                        disabled={isMatched || !selectedLeftId}
                        className={`match-card ${isMatched ? 'matched' : ''} ${isWrong ? 'wrong' : ''}`}
                        onClick={() => handleMatchRightTap(pair.id)}
                      >
                        <span>{isAge5 ? pair.rightAge5 : pair.rightAge8}</span>
                      </button>
                    );
                  })}
                </div>
              </div>
            </div>
          )}

          {/* Feedback & Leitner Mastery Box Meter */}
          {answeredCorrectly !== null && (
            <div className={`feedback-banner ${answeredCorrectly ? 'ok' : 'retry'}`} aria-live="polite">
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', flexWrap: 'wrap', gap: 8, marginBottom: 6 }}>
                <div style={{ fontSize: '1.15rem' }}>
                  {answeredCorrectly
                    ? '🌟 Awesome Memory!'
                    : '💛 Good try! We will practice this one again shortly.'}
                </div>
                <div className="leitner-pill" title="5-Box Spaced Repetition Level">
                  <span>
                    {'★'.repeat(currentCardBox)}
                    {'☆'.repeat(5 - currentCardBox)}
                  </span>
                  <span>Box {currentCardBox}: {BOX_LABELS[currentCardBox]}</span>
                </div>
              </div>

              <div>
                {isAge5
                  ? activeQuestionObj.question.explanationAge5
                  : activeQuestionObj.question.explanationAge8}
              </div>

              <div style={{ marginTop: 14, display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="kid-btn green" onClick={handleNextQuestion}>
                  <span>Continue</span>
                  <ArrowRight size={20} />
                </button>
                {isAge5 && (
                  <button
                    type="button"
                    className="kid-btn soft"
                    onClick={() =>
                      speak(
                        activeQuestionObj.question.explanationAge5,
                      )
                    }
                  >
                    <Volume2 size={18} />
                    <span>Hear Why</span>
                  </button>
                )}
              </div>
            </div>
          )}
        </section>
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
                  : 'Memory Boost Complete!'
                : `You Earned: ${mission?.badgeName}!`}
            </h1>
            <p style={{ fontSize: '1.12rem', color: 'var(--text-muted)', maxWidth: 540, margin: '0 auto 20px' }}>
              {reviewOnly
                ? warmupQueue.length === 0
                  ? 'No spaced-repetition cards are due right now. Try exploring a new day on the map!'
                  : 'Great spaced-repetition practice! Those history facts are locked into your long-term memory.'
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
                  <span>+{reviewOnly ? 4 : (mission?.estimatedMinutes ?? 8)} mins learned today</span>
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
