import { useEffect, useState } from 'react';
import { ArrowLeft, Gamepad2, Play, RotateCcw, CheckCircle2 } from 'lucide-react';
import type { ChildProfile, HistorySegment } from '../types/history';
import { getSegmentMastery } from '../utils/srs';
import { SceneIllustration } from './SceneIllustration';
import { HistorySim } from '../sims/HistorySim';
import { getWorldSim } from '../sims';
import { speak, stopSpeaking } from '../utils/speech';
import { unlockAudio } from '../utils/sound';

interface SegmentViewProps {
  segment: HistorySegment;
  profile: ChildProfile;
  soundEnabled: boolean;
  autoNarrate: boolean;
  onBack: () => void;
  onStartMission: (missionId: string) => void;
  onStartSegmentReview: () => void;
}

export function SegmentView({
  segment,
  profile,
  soundEnabled,
  autoNarrate,
  onBack,
  onStartMission,
  onStartSegmentReview,
}: SegmentViewProps) {
  const mastery = getSegmentMastery(segment, profile.reviews);
  const sim = getWorldSim(segment);
  const [simOpen, setSimOpen] = useState(false);

  useEffect(() => stopSpeaking, []);

  const toggleSim = () => {
    if (!sim) return;
    unlockAudio();
    if (simOpen) stopSpeaking();
    else if (autoNarrate) speak(profile.ageMode === 'age5' ? sim.goal.age5 : sim.goal.age8);
    setSimOpen(!simOpen);
  };

  return (
    <main>
      <div style={{ marginBottom: 14 }}>
        <button type="button" className="kid-btn soft" onClick={onBack}>
          <ArrowLeft size={18} />
          <span>All History Worlds</span>
        </button>
      </div>

      <section className="segment-hero-banner">
        <div className="segment-hero-bg">
          <SceneIllustration id={segment.heroIllustrationId} />
        </div>
        <div className="segment-hero-overlay">
          <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 18, flexWrap: 'wrap' }}>
            <div style={{ maxWidth: 620 }}>
              <div style={{ display: 'flex', gap: 8, flexWrap: 'wrap' }}>
                <span className="world-era">🕰️ {segment.era} ({segment.yearsAgoLabel})</span>
                <span className="world-era">📍 {segment.regionLabel}</span>
              </div>
              <h1 style={{ fontSize: '2.1rem', marginTop: 8, marginBottom: 8 }}>
                {segment.emoji} {segment.title}
              </h1>
              <p style={{ margin: 0, fontSize: '1.06rem', lineHeight: 1.55, opacity: 0.95 }}>
                {profile.ageMode === 'age5' ? segment.descriptionAge5 : segment.descriptionAge8}
              </p>
            </div>

            <div
              style={{
                background: 'rgba(15, 23, 42, 0.62)',
                backdropFilter: 'blur(10px)',
                border: '1px solid rgba(255,255,255,0.22)',
                borderRadius: 22,
                padding: '16px 20px',
                minWidth: 230,
              }}
            >
              <div style={{ fontWeight: 800, fontSize: '1rem', marginBottom: 6 }}>
                Mastery Score: {mastery.percent}%
              </div>
              <div className="progress-track" style={{ marginBottom: 10, background: 'rgba(255,255,255,0.2)' }}>
                <div className="progress-fill" style={{ width: `${mastery.percent}%` }} />
              </div>
              <div style={{ fontSize: '0.86rem', opacity: 0.94 }}>
                ⭐ Mastered: {mastery.masteredCount} • 🌱 Learning: {mastery.learningCount} • 🆕 New: {mastery.newCount}
              </div>
              {mastery.dueCount > 0 && (
                <button
                  type="button"
                  className="kid-btn gold"
                  style={{ marginTop: 12, width: '100%', minHeight: 46 }}
                  onClick={onStartSegmentReview}
                >
                  <RotateCcw size={17} />
                  <span>Review {mastery.dueCount} Due Card{mastery.dueCount > 1 ? 's' : ''}</span>
                </button>
              )}
            </div>
          </div>
        </div>
      </section>

      {sim && (
        <section className="play-lab">
          <button
            type="button"
            className={`kid-btn ${simOpen ? 'soft' : 'gold'} play-lab-btn`}
            aria-expanded={simOpen}
            onClick={toggleSim}
          >
            <Gamepad2 size={24} />
            <span>{simOpen ? 'Close the Play Lab' : `Play Lab: ${sim.title}`}</span>
          </button>
          {simOpen && (
            <HistorySim
              simId={sim.id}
              ageMode={profile.ageMode}
              soundEnabled={soundEnabled}
              autoNarrate={autoNarrate}
              onInteract={stopSpeaking}
              askAtEnd
            />
          )}
        </section>
      )}

      <div className="section-head">
        <h2>🗺️ 5-Day Mission Path (~8–10 mins each)</h2>
      </div>

      <section className="missions-list">
        {segment.missions.map((mission) => {
          const isDone = profile.completedMissionIds.includes(mission.id);
          const thumbId = mission.slides[0]?.illustrationId ?? segment.heroIllustrationId;
          return (
            <article key={mission.id} className={`mission-row ${isDone ? 'done' : ''}`}>
              <div className="mission-left">
                <div className="mission-thumb">
                  <SceneIllustration id={thumbId} animate={false} />
                </div>
                <div>
                  <div style={{ fontSize: '0.8rem', fontWeight: 800, color: isDone ? '#15803d' : 'var(--primary)' }}>
                    DAY {mission.dayNumber} • ~{mission.estimatedMinutes} MIN • {mission.slides.length} SCENES • {mission.questions.length} CARDS
                  </div>
                  <h3 style={{ fontSize: '1.24rem', margin: '2px 0' }}>
                    {mission.badgeEmoji} {mission.title}
                  </h3>
                  <div style={{ color: 'var(--text-muted)', fontWeight: 700, fontSize: '0.93rem' }}>
                    {mission.subtitle}
                    {mission.locationLabel ? ` • 📍 ${mission.locationLabel}` : ''}
                  </div>
                  <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginTop: 6 }}>
                    {mission.slides.some((slide) => slide.simId) && (
                      <span className="pill-tab" style={{ minHeight: 26, padding: '2px 9px', fontSize: '0.75rem', cursor: 'default' }}>
                        🎮 Play Lab
                      </span>
                    )}
                    {mission.historicalPhotos && mission.historicalPhotos.length > 0 && (
                      <span className="pill-tab" style={{ minHeight: 26, padding: '2px 9px', fontSize: '0.75rem', cursor: 'default' }}>
                        📸 Real Photo
                      </span>
                    )}
                    {mission.videoUrl && (
                      <span className="pill-tab" style={{ minHeight: 26, padding: '2px 9px', fontSize: '0.75rem', cursor: 'default' }}>
                        🎬 Video
                      </span>
                    )}
                    {mission.deepFacts && mission.deepFacts.length > 0 && (
                      <span className="pill-tab" style={{ minHeight: 26, padding: '2px 9px', fontSize: '0.75rem', cursor: 'default' }}>
                        🤩 {mission.deepFacts.length} Bonus Facts
                      </span>
                    )}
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
                    <CheckCircle2 size={18} /> Done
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
