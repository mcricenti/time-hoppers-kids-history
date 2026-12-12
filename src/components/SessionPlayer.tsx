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
} from 'lucide-react';
import type {
  ChildProfile,
  HistorySegment,
  Mission,
  OrderItem,
  QuizQuestion,
} from '../types/history';
import { SceneIllustration } from './SceneIllustration';
import { speak, stopSpeaking } from '../utils/speech';
import { playCorrect, playFanfare, playTap, playTryAgain } from '../utils/sound';

type SessionStage = 'warmup' | 'story' | 'quiz' | 'celebrate';

interface SessionPlayerProps {
  profile: ChildProfile;
  segment?: HistorySegment;
  mission?: Mission;
  /** Due spaced-repetition items for warm-up or review-only mode */
  dueItems: Array<{ segment: HistorySegment; question: QuizQuestion }>;
  reviewOnly?: boolean;
  customVideoUrl?: string;
  soundEnabled: boolean;
  autoNarrateAge5: boolean;
  onRecordAnswer: (cardId: string, segmentId: string, isCorrect: boolean) => void;
  onCompleteSession: (minutesEarned: number, missionId?: string, badgeLabel?: string) => void;
  onExit: () => void;
}

function getYouTubeEmbedUrl(rawUrl: string): string | null {
  try {
    const url = new URL(rawUrl);
    if (url.hostname.includes('youtu.be')) {
      const id = url.pathname.replace('/', '');
      return id ? `https://www.youtube.com/embed/${id}` : null;
    }
    if (url.hostname.includes('youtube.com')) {
      const v = url.searchParams.get('v');
      if (v) return `https://www.youtube.com/embed/${v}`;
      if (url.pathname.startsWith('/embed/')) return rawUrl;
    }
    return null;
  } catch {
    return null;
  }
}

function shuffleArray<T>(items: T[]): T[] {
  const copy = [...items];
  for (let i = copy.length - 1; i > 0; i -= 1) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function SessionPlayer({
  profile,
  segment,
  mission,
  dueItems,
  reviewOnly = false,
  customVideoUrl,
  soundEnabled,
  autoNarrateAge5,
  onRecordAnswer,
  onCompleteSession,
  onExit,
}: SessionPlayerProps) {
  const isAge5 = profile.ageMode === 'age5';
  const initialStage: SessionStage =
    reviewOnly || (dueItems.length > 0 && !mission)
      ? 'warmup'
      : dueItems.length > 0
        ? 'warmup'
        : 'story';

  const [stage, setStage] = useState<SessionStage>(initialStage);
  const [slideIndex, setSlideIndex] = useState(0);
  const [miniMoviePlaying, setMiniMoviePlaying] = useState(false);
  const miniMovieRef = useRef(false);
  const [showVideoModal, setShowVideoModal] = useState(false);

  // Quiz & Warm-up queue state
  const [warmupIndex, setWarmupIndex] = useState(0);
  const [quizQueue, setQuizQueue] = useState<QuizQuestion[]>(() =>
    mission ? [...mission.questions] : [],
  );
  const [quizIndex, setQuizIndex] = useState(0);
  const [answeredCorrectly, setAnsweredCorrectly] = useState<boolean | null>(null);
  const [selectedOptionId, setSelectedOptionId] = useState<string | null>(null);
  const [selectedBool, setSelectedBool] = useState<boolean | null>(null);
  const [orderDraft, setOrderDraft] = useState<OrderItem[]>([]);
  const [sessionCompletedFired, setSessionCompletedFired] = useState(false);

  const activeQuestionObj: { segmentId: string; question: QuizQuestion } | null = useMemo(() => {
    if (stage === 'warmup') {
      const item = dueItems[warmupIndex];
      return item ? { segmentId: item.segment.id, question: item.question } : null;
    }
    if (stage === 'quiz' && segment) {
      const q = quizQueue[quizIndex];
      return q ? { segmentId: segment.id, question: q } : null;
    }
    return null;
  }, [stage, dueItems, warmupIndex, segment, quizQueue, quizIndex]);

  // Reset answer UI whenever the active question changes
  useEffect(() => {
    setAnsweredCorrectly(null);
    setSelectedOptionId(null);
    setSelectedBool(null);

    const q = activeQuestionObj?.question;
    if (q?.type === 'order' && q.orderItems) {
      // Shuffle until it differs from the exact solution (when >= 2 items)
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
  }, [activeQuestionObj?.question?.id, stage, warmupIndex, quizIndex]);

  // Auto-read slides in Age 5 mode (when not in continuous mini-movie mode)
  useEffect(() => {
    if (stage !== 'story' || !mission || miniMoviePlaying) return;
    if (isAge5 && autoNarrateAge5) {
      const slide = mission.slides[slideIndex];
      if (slide) {
        speak(`${slide.title}. ${slide.textAge5}`);
      }
    }
    return () => {
      if (!miniMovieRef.current) stopSpeaking();
    };
  }, [stage, slideIndex, mission, isAge5, autoNarrateAge5, miniMoviePlaying]);

  // Clean up speech on unmount
  useEffect(() => {
    return () => {
      miniMovieRef.current = false;
      stopSpeaking();
    };
  }, []);

  const videoUrl = customVideoUrl || mission?.videoUrl;
  const youtubeEmbed = videoUrl ? getYouTubeEmbedUrl(videoUrl) : null;

  const startMiniMovieFrom = (index: number) => {
    if (!mission) return;
    const slide = mission.slides[index];
    if (!slide) {
      miniMovieRef.current = false;
      setMiniMoviePlaying(false);
      return;
    }
    setSlideIndex(index);
    const bodyText = isAge5 ? slide.textAge5 : slide.textAge8;
    const factText = slide.funFact ? ` Fun fact! ${slide.funFact}` : '';

    speak(`${slide.title}. ${bodyText}${factText}`, {
      onEnd: () => {
        if (!miniMovieRef.current) return;
        if (index + 1 < mission.slides.length) {
          startMiniMovieFrom(index + 1);
        } else {
          miniMovieRef.current = false;
          setMiniMoviePlaying(false);
        }
      },
      onError: () => {
        miniMovieRef.current = false;
        setMiniMoviePlaying(false);
      },
    });
  };

  const toggleMiniMovie = () => {
    if (miniMoviePlaying) {
      miniMovieRef.current = false;
      setMiniMoviePlaying(false);
      stopSpeaking();
    } else {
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
    setAnsweredCorrectly(isCorrect);
    onRecordAnswer(activeQuestionObj.question.cardId, activeQuestionObj.segmentId, isCorrect);

    if (isCorrect) {
      playCorrect(soundEnabled);
    } else {
      playTryAgain(soundEnabled);
      // Re-queue missed mission questions at the end so the child masters every card before finishing!
      if (stage === 'quiz') {
        const missed = activeQuestionObj.question;
        setQuizQueue((prev) => {
          // Only re-queue once so the child never gets stuck in an infinite loop
          const occurrences = prev.filter((item) => item.id === missed.id).length;
          return occurrences < 2 ? [...prev, missed] : prev;
        });
      }
    }
  };

  const handleNextQuestion = () => {
    playTap(soundEnabled);
    stopSpeaking();

    if (stage === 'warmup') {
      if (warmupIndex + 1 < dueItems.length) {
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

  return (
    <main className="player-card">
      <div className="player-top">
        <button
          type="button"
          className="kid-btn soft"
          style={{ minHeight: 44, padding: '8px 14px' }}
          onClick={() => {
            miniMovieRef.current = false;
            stopSpeaking();
            onExit();
          }}
        >
          <ArrowLeft size={18} />
          <span>Exit</span>
        </button>

        <div className="stage-pills">
          {dueItems.length > 0 && (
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
                {dueItems.length > 0 ? '2.' : '1.'} Story & Mini-Movie
              </span>
              <span
                className={`stage-pill ${
                  stage === 'quiz' ? 'active' : stage === 'celebrate' ? 'done' : ''
                }`}
              >
                {dueItems.length > 0 ? '3.' : '2.'} Mastery Quiz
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
            <div className="scene-frame">
              <SceneIllustration id={currentSlide.illustrationId} animate />
            </div>
            <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginTop: 10 }}>
              <span style={{ fontWeight: 800, color: 'var(--text-muted)' }}>
                Scene {slideIndex + 1} of {mission.slides.length}
              </span>
              <div style={{ display: 'flex', gap: 6 }}>
                {mission.slides.map((s, idx) => (
                  <button
                    key={s.id}
                    type="button"
                    aria-label={`Go to scene ${idx + 1}`}
                    onClick={() => {
                      miniMovieRef.current = false;
                      setMiniMoviePlaying(false);
                      stopSpeaking();
                      setSlideIndex(idx);
                    }}
                    style={{
                      width: idx === slideIndex ? 26 : 12,
                      height: 12,
                      borderRadius: 999,
                      background: idx === slideIndex ? 'var(--primary)' : '#cbd5e1',
                      transition: 'all 0.2s ease',
                    }}
                  />
                ))}
              </div>
            </div>
          </div>

          <div className="story-copy">
            <div style={{ fontSize: '0.88rem', fontWeight: 800, color: 'var(--primary)', marginBottom: 4 }}>
              DAY {mission.dayNumber} • {mission.title.toUpperCase()}
            </div>
            <h2>{currentSlide.title}</h2>
            <p className="story-text">
              {isAge5 ? currentSlide.textAge5 : currentSlide.textAge8}
            </p>

            {currentSlide.funFact && (
              <div className="fun-fact-box">💡 Fun Fact: {currentSlide.funFact}</div>
            )}

            <div className="story-controls">
              <button
                type="button"
                className="kid-btn soft"
                onClick={() => {
                  miniMovieRef.current = false;
                  setMiniMoviePlaying(false);
                  const txt = isAge5 ? currentSlide.textAge5 : currentSlide.textAge8;
                  speak(`${currentSlide.title}. ${txt}`);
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
                  onClick={() => setShowVideoModal(true)}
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
                  miniMovieRef.current = false;
                  setMiniMoviePlaying(false);
                  stopSpeaking();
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
                    miniMovieRef.current = false;
                    setMiniMoviePlaying(false);
                    stopSpeaking();
                    playTap(soundEnabled);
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
                    miniMovieRef.current = false;
                    setMiniMoviePlaying(false);
                    stopSpeaking();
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
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 12, flexWrap: 'wrap', gap: 8 }}>
            <span className="due-pill" style={{ background: '#eff6ff', color: '#1d4ed8', borderColor: '#bfdbfe' }}>
              {stage === 'warmup'
                ? `🔁 Spaced Review ${warmupIndex + 1} of ${dueItems.length}`
                : `⭐ Mastery Check ${quizIndex + 1} of ${quizQueue.length}`}
            </span>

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

          <h2 className="quiz-prompt">
            {isAge5
              ? activeQuestionObj.question.promptAge5
              : activeQuestionObj.question.promptAge8}
          </h2>

          {/* Multiple Choice */}
          {activeQuestionObj.question.type === 'multiple-choice' &&
            activeQuestionObj.question.options && (
              <div className="options-stack">
                {activeQuestionObj.question.options.map((opt) => {
                  const isPicked = selectedOptionId === opt.id;
                  const isCorrectOpt = opt.id === activeQuestionObj.question.correctOptionId;
                  let cls = 'option-btn';
                  if (answeredCorrectly !== null) {
                    if (isCorrectOpt) cls += ' correct';
                    else if (isPicked) cls += ' wrong';
                  }

                  return (
                    <button
                      key={opt.id}
                      type="button"
                      className={cls}
                      disabled={answeredCorrectly !== null}
                      onClick={() => {
                        setSelectedOptionId(opt.id);
                        handleAnswerCheck(opt.id === activeQuestionObj.question.correctOptionId);
                      }}
                    >
                      <span className="option-emoji">{opt.emoji}</span>
                      <span>{isAge5 ? opt.labelAge5 : opt.labelAge8}</span>
                    </button>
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

          {/* Feedback & Continue */}
          {answeredCorrectly !== null && (
            <div className={`feedback-banner ${answeredCorrectly ? 'ok' : 'retry'}`}>
              <div style={{ fontSize: '1.15rem', marginBottom: 4 }}>
                {answeredCorrectly
                  ? '🌟 Awesome Memory! Card leveled up!'
                  : '💛 Good try! We will practice this one again shortly.'}
              </div>
              <div>
                {isAge5
                  ? activeQuestionObj.question.explanationAge5
                  : activeQuestionObj.question.explanationAge8}
              </div>

              <div style={{ marginTop: 14 }}>
                <button type="button" className="kid-btn green" onClick={handleNextQuestion}>
                  <span>Continue</span>
                  <ArrowRight size={20} />
                </button>
              </div>
            </div>
          )}
        </section>
      )}

      {/* CELEBRATION STAGE */}
      {stage === 'celebrate' && (
        <section className="celebrate-box">
          <div className="celebrate-emoji">{mission?.badgeEmoji ?? '🏆'}</div>
          <h1 style={{ fontSize: '2.1rem', marginTop: 10, marginBottom: 8 }}>
            {reviewOnly ? 'Memory Boost Complete!' : `You Earned: ${mission?.badgeName}!`}
          </h1>
          <p style={{ fontSize: '1.12rem', color: 'var(--text-muted)', maxWidth: 520, margin: '0 auto 22px' }}>
            {reviewOnly
              ? 'Great spaced-repetition practice! Those history facts are locked into your long-term memory.'
              : `Way to go, ${profile.name.split(' ')[0]}! Your daily streak is glowing and your facts are scheduled for smart spaced review.`}
          </p>

          <div style={{ display: 'inline-flex', gap: 12, flexWrap: 'wrap', justifyContent: 'center' }}>
            <div className="stat-chip">
              <Sparkles size={18} />
              <span>+{reviewOnly ? 4 : (mission?.estimatedMinutes ?? 8)} mins learned today</span>
            </div>
          </div>

          <div style={{ marginTop: 24 }}>
            <button type="button" className="kid-btn gold" onClick={onExit}>
              <span>Back to Adventure Map</span>
              <ArrowRight size={20} />
            </button>
          </div>
        </section>
      )}

      {/* Optional Parent-Provided Bonus Video Modal */}
      {showVideoModal && videoUrl && (
        <div className="modal-backdrop" onClick={() => setShowVideoModal(false)}>
          <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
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
