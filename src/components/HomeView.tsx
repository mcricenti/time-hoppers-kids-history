import { useEffect } from 'react';
import { Sparkles, Play, RotateCcw, Award, Compass, Volume2 } from 'lucide-react';
import type { ChildProfile, FutureSegmentIdea, HistorySegment } from '../types/history';
import { MAX_MEMORY_DAYS_IN_ROW, reviewMinutes, type DailyPlan } from '../utils/dailyPlan';
import { getSegmentMastery } from '../utils/srs';
import { speak, stopSpeaking } from '../utils/speech';
import { unlockAudio } from '../utils/sound';
import { SceneIllustration } from './SceneIllustration';

interface HomeViewProps {
  profile: ChildProfile;
  segments: HistorySegment[];
  plan: DailyPlan;
  futureSegments: FutureSegmentIdea[];
  onOpenSegment: (segmentId: string) => void;
  onStartMission: (segmentId: string, missionId: string) => void;
  onStartMemoryDay: () => void;
  onStartDueReview: () => void;
}

/** What today holds and why, in the child's own words. Also read aloud by the "Hear it" button. */
export function getPlanText(plan: DailyPlan, isAge5: boolean): string {
  const count = plan.reviewCount;
  const questions = `${count} ${isAge5 ? 'memory' : 'quick memory'} question${count === 1 ? '' : 's'}`;

  if (plan.kind === 'chapter') {
    const chapter = `Day ${plan.mission.dayNumber} of ${plan.segment.title}: "${plan.mission.title}"`;
    if (count === 0) return `Next up is ${chapter}!`;
    return isAge5
      ? `First, ${questions}. Then a story! It is ${chapter}.`
      : `Warm up with ${questions} from worlds you know. Then it's ${chapter}!`;
  }

  if (plan.allChaptersDone) {
    return isAge5
      ? `You finished every story! Can you still remember them? Let's try ${questions}.`
      : `You finished every chapter! Keep your facts strong with ${questions}.`;
  }
  const isLast = plan.dayInRow >= MAX_MEMORY_DAYS_IN_ROW;
  if (isAge5) {
    return `Lots of your old adventures want to say hi! So today is for remembering, with ${questions}. ${
      isLast ? 'After this, a new story opens!' : 'A new story opens soon!'
    }`;
  }
  return `Lots of facts from worlds you've finished are ready to come back, so today is all memory: ${questions}. ${
    isLast
      ? 'Finish them and your next chapter opens!'
      : 'Your next chapter opens after two Memory Days, or sooner if you catch up!'
  }`;
}

function DailyGoalRing({ minutes }: { minutes: number }) {
  const goal = 10;
  const pct = Math.min(1, minutes / goal);
  const radius = 15;
  const circumference = 2 * Math.PI * radius;
  const offset = circumference * (1 - pct);

  return (
    <div className="goal-ring-pill">
      <svg width="38" height="38" viewBox="0 0 38 38" aria-hidden="true">
        <circle cx="19" cy="19" r={radius} fill="none" stroke="rgba(255,255,255,0.22)" strokeWidth="4" />
        <circle
          cx="19"
          cy="19"
          r={radius}
          fill="none"
          stroke="#fde047"
          strokeWidth="4"
          strokeLinecap="round"
          strokeDasharray={circumference}
          strokeDashoffset={offset}
          transform="rotate(-90 19 19)"
        />
      </svg>
      <div>
        <div style={{ lineHeight: 1.1 }}>
          {minutes >= 8 ? 'Daily Goal Met!' : `${minutes} / 10 min today`}
        </div>
        <div style={{ fontSize: '0.75rem', opacity: 0.8 }}>
          {minutes >= 8 ? 'Awesome daily habit ⭐' : 'Goal: 8–10 min daily'}
        </div>
      </div>
    </div>
  );
}

export function HomeView({
  profile,
  segments,
  plan,
  futureSegments,
  onOpenSegment,
  onStartMission,
  onStartMemoryDay,
  onStartDueReview,
}: HomeViewProps) {
  const isAge5 = profile.ageMode === 'age5';
  const planText = getPlanText(plan, isAge5);
  const minutes =
    reviewMinutes(plan.reviewCount) + (plan.kind === 'chapter' ? plan.mission.estimatedMinutes : 0);
  const allMissions = segments.flatMap((s) => s.missions);

  useEffect(() => stopSpeaking, []);

  return (
    <main>
      {/* Today's 8-10 Minute Adventure */}
      <section className="hero-card">
        <div style={{ position: 'relative', zIndex: 2 }}>
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>
              {plan.kind === 'memory-day'
                ? plan.allChaptersDone
                  ? 'Memory Day'
                  : `Memory Day ${plan.dayInRow} of ${MAX_MEMORY_DAYS_IN_ROW}`
                : 'Today’s Adventure'}{' '}
              • {isAge5 ? 'Age 5 Read-Aloud' : 'Age 8 Explorer'}
            </span>
          </div>
          <h1>Ready to time-hop, {profile.name.split(' ')[0]}?</h1>
          <p>
            {planText} (~{minutes} min)
          </p>

          <div className="hero-meta-row">
            <DailyGoalRing minutes={profile.minutesToday} />
          </div>

          <div className="hero-actions">
            <button
              type="button"
              className="kid-btn gold"
              onClick={() =>
                plan.kind === 'chapter'
                  ? onStartMission(plan.segment.id, plan.mission.id)
                  : onStartMemoryDay()
              }
            >
              <Play size={20} fill="currentColor" />
              <span>{plan.kind === 'chapter' ? 'Start Today’s Mission' : 'Start Memory Day'}</span>
            </button>

            <button
              type="button"
              className="kid-btn soft"
              onClick={() => {
                unlockAudio();
                speak(planText);
              }}
            >
              <Volume2 size={18} />
              <span>Hear It</span>
            </button>

            {plan.kind === 'chapter' && plan.reviewCount > 0 && (
              <button
                type="button"
                className="kid-btn green"
                onClick={onStartDueReview}
              >
                <RotateCcw size={18} />
                <span>Quick Review ({plan.reviewCount})</span>
              </button>
            )}
          </div>
        </div>

        <div className="hero-visual-box">
          <SceneIllustration
            id={
              plan.kind === 'chapter'
                ? (plan.mission.slides[0]?.illustrationId ?? plan.segment.heroIllustrationId)
                : plan.worlds[0].heroIllustrationId
            }
            kenBurns
          />
          <div className="hero-visual-caption">
            {plan.kind === 'chapter'
              ? `${plan.segment.emoji} Day ${plan.mission.dayNumber}: ${plan.mission.title}`
              : `🧠 Remember: ${plan.worlds.map((world) => world.emoji).join(' ')}`}
          </div>
        </div>
      </section>

      {/* Active History Worlds */}
      <div className="section-head">
        <h2>🌍 Choose a History World</h2>
        <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>
          {segments.length} Active Worlds • Spaced Repetition Enabled
        </span>
      </div>

      <section className="worlds-grid">
        {segments.map((seg) => {
          const stats = getSegmentMastery(seg, profile.reviews);
          const completedInSeg = seg.missions.filter((m) =>
            profile.completedMissionIds.includes(m.id),
          ).length;
          const nextInSeg =
            seg.missions.find((m) => !profile.completedMissionIds.includes(m.id)) ?? seg.missions[0];

          return (
            <article key={seg.id} className="world-card">
              <div className="world-art-header">
                <SceneIllustration id={seg.heroIllustrationId} />
                <div className="world-art-scrim">
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap' }}>
                    <span className="world-era">🕰️ {seg.era} • {seg.yearsAgoLabel}</span>
                    <span className="world-era">📍 {seg.regionLabel}</span>
                  </div>
                  <div className="world-title-row">
                    <div>
                      <h3>{seg.title}</h3>
                      <div style={{ opacity: 0.94, fontSize: '0.92rem', fontWeight: 700 }}>
                        {seg.subtitle}
                      </div>
                    </div>
                    <span className="world-emoji" aria-hidden="true">
                      {seg.emoji}
                    </span>
                  </div>
                </div>
              </div>

              <div className="world-body">
                <p className="world-desc">
                  {profile.ageMode === 'age5' ? seg.descriptionAge5 : seg.descriptionAge8}
                </p>

                <div>
                  <div className="mastery-row">
                    <span>Mastery: {stats.percent}%</span>
                    <span>
                      {completedInSeg}/{seg.missions.length} Days Done
                    </span>
                  </div>
                  <div className="progress-track">
                    <div className="progress-fill" style={{ width: `${stats.percent}%` }} />
                  </div>
                </div>

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 10, alignItems: 'center', justifyContent: 'space-between', marginTop: 'auto' }}>
                  {stats.dueCount > 0 ? (
                    <span className="due-pill">
                      🔁 {stats.dueCount} due for review
                    </span>
                  ) : (
                    <span style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 800 }}>
                      ⭐ {stats.masteredCount}/{stats.totalCards} mastered
                    </span>
                  )}

                  <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                    <button
                      type="button"
                      className="kid-btn soft"
                      style={{ minHeight: 46, padding: '8px 14px', fontSize: '0.96rem' }}
                      onClick={() => onOpenSegment(seg.id)}
                    >
                      Map
                    </button>
                    <button
                      type="button"
                      className="kid-btn"
                      style={{ minHeight: 46, padding: '8px 16px', fontSize: '0.96rem' }}
                      onClick={() => onStartMission(seg.id, nextInSeg.id)}
                    >
                      <Play size={16} fill="currentColor" />
                      <span>Day {nextInSeg.dayNumber}</span>
                    </button>
                  </div>
                </div>
              </div>
            </article>
          );
        })}
      </section>

      {/* Passport & Badges */}
      <div className="section-head">
        <h2>
          <Award size={22} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
          Time Hopper Passport Badges
        </h2>
        <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>
          {profile.earnedBadges.length}/{allMissions.length} Collected
        </span>
      </div>

      <section className="passport-card">
        <div className="badges-grid">
          {allMissions.map((m) => {
            const label = `${m.badgeEmoji} ${m.badgeName}`;
            const earned =
              profile.earnedBadges.includes(label) ||
              profile.completedMissionIds.includes(m.id);
            return (
              <div key={m.id} className={`badge-tile ${earned ? 'earned' : 'locked'}`}>
                <span className="emoji">{m.badgeEmoji}</span>
                <div style={{ fontWeight: 800, fontSize: '0.94rem' }}>{m.badgeName}</div>
                <div style={{ fontSize: '0.78rem', opacity: 0.82 }}>
                  {earned ? 'Earned! ⭐' : `Day ${m.dayNumber}`}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Future History Segments */}
      {futureSegments.length > 0 && (
        <>
          <div className="section-head">
            <h2>
              <Compass size={22} style={{ verticalAlign: 'text-bottom', marginRight: 6 }} />
              Coming Soon — Future Adventures
            </h2>
            <span style={{ color: 'var(--text-muted)', fontWeight: 700 }}>
              Ready to add one topic at a time
            </span>
          </div>

          <section className="future-grid">
            {futureSegments.map((item) => (
              <div key={item.id} className="future-card">
                <div className="future-head">
                  <div className="future-emoji" style={{ background: item.themeColor }}>
                    {item.emoji}
                  </div>
                  <div>
                    <div className="future-era">{item.era}</div>
                    <h4>{item.title}</h4>
                  </div>
                </div>
                <p>{item.teaser}</p>
              </div>
            ))}
          </section>
        </>
      )}
    </main>
  );
}
