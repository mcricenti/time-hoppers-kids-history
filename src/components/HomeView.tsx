import { Sparkles, Play, RotateCcw, Award, Compass } from 'lucide-react';
import type { ChildProfile, FutureSegmentIdea, HistorySegment, Mission } from '../types/history';
import { getDueCardIds, getSegmentMastery } from '../utils/srs';
import { SceneIllustration } from './SceneIllustration';

interface HomeViewProps {
  profile: ChildProfile;
  segments: HistorySegment[];
  futureSegments: FutureSegmentIdea[];
  onOpenSegment: (segmentId: string) => void;
  onStartMission: (segmentId: string, missionId: string) => void;
  onStartDueReview: (segmentId?: string) => void;
}

function getNextRecommendedMission(
  segments: HistorySegment[],
  completedIds: string[],
): { segment: HistorySegment; mission: Mission } {
  for (const segment of segments) {
    for (const mission of segment.missions) {
      if (!completedIds.includes(mission.id)) {
        return { segment, mission };
      }
    }
  }
  return {
    segment: segments[0],
    mission: segments[0].missions[0],
  };
}

export function HomeView({
  profile,
  segments,
  futureSegments,
  onOpenSegment,
  onStartMission,
  onStartDueReview,
}: HomeViewProps) {
  const dueAll = getDueCardIds(profile.reviews);
  const nextPick = getNextRecommendedMission(segments, profile.completedMissionIds);
  const allMissions = segments.flatMap((s) => s.missions);

  return (
    <main>
      {/* Today's 8-10 Minute Adventure */}
      <section className="hero-card">
        <div>
          <div className="hero-badge">
            <Sparkles size={16} />
            <span>
              Today’s 8–10 Minute Adventure • {profile.ageMode === 'age5' ? 'Age 5 Mode (Read-Aloud)' : 'Age 8 Mode'}
            </span>
          </div>
          <h1>
            Ready to time-hop, {profile.name.split(' ')[0]}?
          </h1>
          <p>
            {dueAll.length > 0
              ? `You have ${dueAll.length} quick memory review card${dueAll.length > 1 ? 's' : ''} ready, plus Day ${nextPick.mission.dayNumber} of ${nextPick.segment.title}: "${nextPick.mission.title}"!`
              : `Next up: Day ${nextPick.mission.dayNumber} of ${nextPick.segment.title} — "${nextPick.mission.title}" (${nextPick.mission.estimatedMinutes} min)!`}
          </p>

          <div className="hero-actions">
            <button
              type="button"
              className="kid-btn gold"
              onClick={() => onStartMission(nextPick.segment.id, nextPick.mission.id)}
            >
              <Play size={20} fill="currentColor" />
              <span>Start Today’s Mission</span>
            </button>

            {dueAll.length > 0 && (
              <button
                type="button"
                className="kid-btn green"
                onClick={() => onStartDueReview()}
              >
                <RotateCcw size={18} />
                <span>Quick Review ({dueAll.length})</span>
              </button>
            )}
          </div>
        </div>

        <div className="hero-visual-box">
          <SceneIllustration id={nextPick.segment.heroIllustrationId} />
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

          return (
            <article key={seg.id} className="world-card">
              <div className="world-banner" style={{ background: seg.gradient }}>
                <span className="world-era">{seg.era}</span>
                <div className="world-title-row">
                  <div>
                    <h3>{seg.title}</h3>
                    <div style={{ opacity: 0.9, fontSize: '0.92rem', fontWeight: 700 }}>
                      {seg.subtitle}
                    </div>
                  </div>
                  <span className="world-emoji" aria-hidden="true">
                    {seg.emoji}
                  </span>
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

                <div style={{ display: 'flex', flexWrap: 'wrap', gap: 8, alignItems: 'center', justifyContent: 'space-between' }}>
                  {stats.dueCount > 0 ? (
                    <span className="due-pill">
                      🔁 {stats.dueCount} due for review
                    </span>
                  ) : (
                    <span style={{ fontSize: '0.86rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                      ⭐ {stats.masteredCount}/{stats.totalCards} facts mastered
                    </span>
                  )}

                  <button
                    type="button"
                    className="kid-btn"
                    onClick={() => onOpenSegment(seg.id)}
                  >
                    Explore Map →
                  </button>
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
                <div style={{ fontWeight: 800, fontSize: '0.92rem' }}>{m.badgeName}</div>
                <div style={{ fontSize: '0.76rem', opacity: 0.8 }}>
                  {earned ? 'Earned!' : `Day ${m.dayNumber}`}
                </div>
              </div>
            );
          })}
        </div>
      </section>

      {/* Future History Segments */}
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
    </main>
  );
}
