import { ArrowLeft, Play, RotateCcw, CheckCircle2 } from 'lucide-react';
import type { ChildProfile, HistorySegment } from '../types/history';
import { getSegmentMastery } from '../utils/srs';

interface SegmentViewProps {
  segment: HistorySegment;
  profile: ChildProfile;
  onBack: () => void;
  onStartMission: (missionId: string) => void;
  onStartSegmentReview: () => void;
}

export function SegmentView({
  segment,
  profile,
  onBack,
  onStartMission,
  onStartSegmentReview,
}: SegmentViewProps) {
  const mastery = getSegmentMastery(segment, profile.reviews);

  return (
    <main>
      <div style={{ marginBottom: 14 }}>
        <button type="button" className="kid-btn soft" onClick={onBack}>
          <ArrowLeft size={18} />
          <span>All History Worlds</span>
        </button>
      </div>

      <section className="segment-header" style={{ background: segment.gradient }}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 16, flexWrap: 'wrap' }}>
          <div style={{ maxWidth: 640 }}>
            <span className="world-era">{segment.era}</span>
            <h1 style={{ fontSize: '2rem', marginBottom: 8 }}>
              {segment.emoji} {segment.title}
            </h1>
            <p style={{ margin: 0, fontSize: '1.05rem', lineHeight: 1.5, opacity: 0.95 }}>
              {profile.ageMode === 'age5' ? segment.descriptionAge5 : segment.descriptionAge8}
            </p>
          </div>

          <div
            style={{
              background: 'rgba(255,255,255,0.16)',
              borderRadius: 20,
              padding: '14px 18px',
              minWidth: 210,
            }}
          >
            <div style={{ fontWeight: 800, fontSize: '0.92rem', marginBottom: 4 }}>
              Mastery Score: {mastery.percent}%
            </div>
            <div style={{ fontSize: '0.86rem', opacity: 0.92 }}>
              ⭐ Mastered: {mastery.masteredCount} • 🌱 Learning: {mastery.learningCount} • 🆕 New: {mastery.newCount}
            </div>
            {mastery.dueCount > 0 && (
              <button
                type="button"
                className="kid-btn gold"
                style={{ marginTop: 10, width: '100%', minHeight: 46 }}
                onClick={onStartSegmentReview}
              >
                <RotateCcw size={17} />
                <span>Review {mastery.dueCount} Due Card{mastery.dueCount > 1 ? 's' : ''}</span>
              </button>
            )}
          </div>
        </div>
      </section>

      <div className="section-head">
        <h2>🗺️ 5-Day Mission Path (~8–10 mins each)</h2>
      </div>

      <section className="missions-list">
        {segment.missions.map((mission) => {
          const isDone = profile.completedMissionIds.includes(mission.id);
          return (
            <article key={mission.id} className={`mission-row ${isDone ? 'done' : ''}`}>
              <div className="mission-left">
                <div className="day-bubble">
                  <span style={{ fontSize: '0.7rem', textTransform: 'uppercase' }}>Day</span>
                  <span style={{ fontSize: '1.25rem', lineHeight: 1 }}>{mission.dayNumber}</span>
                </div>
                <div>
                  <h3 style={{ fontSize: '1.22rem', marginBottom: 2 }}>
                    {mission.badgeEmoji} {mission.title}
                  </h3>
                  <div style={{ color: 'var(--text-muted)', fontWeight: 700, fontSize: '0.94rem' }}>
                    {mission.subtitle} • ~{mission.estimatedMinutes} min • {mission.questions.length} Mastery Cards
                  </div>
                </div>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10 }}>
                {isDone && (
                  <span
                    style={{
                      display: 'inline-flex',
                      alignItems: 'center',
                      gap: 4,
                      color: '#15803d',
                      fontWeight: 800,
                      fontSize: '0.9rem',
                    }}
                  >
                    <CheckCircle2 size={18} /> Completed
                  </span>
                )}

                <button
                  type="button"
                  className={`kid-btn ${isDone ? 'soft' : ''}`}
                  onClick={() => onStartMission(mission.id)}
                >
                  <Play size={18} fill="currentColor" />
                  <span>{isDone ? 'Replay' : 'Play Day ' + mission.dayNumber}</span>
                </button>
              </div>
            </article>
          );
        })}
      </section>
    </main>
  );
}
