import { useEffect, useState } from 'react';
import { Lock, RotateCcw, X } from 'lucide-react';
import type { AgeMode, AppState, HistorySegment } from '../types/history';
import { getSegmentMastery } from '../utils/srs';

interface ParentModalProps {
  state: AppState;
  segments: HistorySegment[];
  onClose: () => void;
  onUpdateProfile: (profileId: string, patch: { name?: string; avatar?: string; ageMode?: AgeMode }) => void;
  onSetVideoUrl: (missionId: string, url: string) => void;
  onResetAll: () => void;
}

const AVATAR_CHOICES = ['🧭', '🦁', '🚀', '🦕', '👑', '⚓', '🐙', '🌟'];

export function ParentModal({
  state,
  segments,
  onClose,
  onUpdateProfile,
  onSetVideoUrl,
  onResetAll,
}: ParentModalProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [answer, setAnswer] = useState('');
  const [gateError, setGateError] = useState(false);
  const [confirmReset, setConfirmReset] = useState(false);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    if (answer.trim() === '24') {
      setUnlocked(true);
      setGateError(false);
    } else {
      setGateError(true);
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div className="modal-panel" onClick={(e) => e.stopPropagation()}>
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
            <Lock size={20} />
            <span>Parent Corner</span>
          </h2>
          <button type="button" className="icon-btn" onClick={onClose} aria-label="Close Parent Corner">
            <X size={20} />
          </button>
        </div>

        {!unlocked ? (
          <form onSubmit={handleUnlock} style={{ display: 'flex', flexDirection: 'column', gap: 12 }}>
            <p style={{ margin: 0, color: 'var(--text-muted)', fontWeight: 700 }}>
              Quick grown-up check: What is <strong>6 × 4</strong>?
            </p>
            <input
              className="input-field"
              inputMode="numeric"
              placeholder="Enter answer..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              autoFocus
            />
            {gateError && (
              <span style={{ color: '#dc2626', fontWeight: 800, fontSize: '0.9rem' }}>
                Try again! (Hint: 6 × 4 = 24)
              </span>
            )}
            <button type="submit" className="kid-btn">
              Unlock Parent Controls
            </button>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {/* Kid Profiles & Mastery Summary */}
            <section>
              <h3 style={{ marginBottom: 10 }}>👧🧒 Kid Profiles & Spaced-Repetition Mastery</h3>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 14 }}>
                {state.profiles.map((p) => (
                  <div
                    key={p.id}
                    style={{
                      border: '2px solid #e2e8f0',
                      borderRadius: 18,
                      padding: 14,
                      background: '#f8fafc',
                    }}
                  >
                    <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', marginBottom: 10 }}>
                      <input
                        className="input-field"
                        style={{ flex: 1, minWidth: 160 }}
                        value={p.name}
                        onChange={(e) => onUpdateProfile(p.id, { name: e.target.value })}
                        aria-label="Child name"
                      />
                      <select
                        className="input-field"
                        style={{ width: 150 }}
                        value={p.ageMode}
                        onChange={(e) => onUpdateProfile(p.id, { ageMode: e.target.value as AgeMode })}
                        aria-label="Age difficulty mode"
                      >
                        <option value="age8">Age 8 Mode</option>
                        <option value="age5">Age 5 Mode</option>
                      </select>
                    </div>

                    <div style={{ display: 'flex', gap: 6, flexWrap: 'wrap', marginBottom: 10 }}>
                      {AVATAR_CHOICES.map((av) => (
                        <button
                          key={av}
                          type="button"
                          onClick={() => onUpdateProfile(p.id, { avatar: av })}
                          style={{
                            width: 38,
                            height: 38,
                            borderRadius: 10,
                            fontSize: '1.25rem',
                            background: p.avatar === av ? '#dbeafe' : '#ffffff',
                            border: p.avatar === av ? '2px solid #2563eb' : '1px solid #cbd5e1',
                          }}
                        >
                          {av}
                        </button>
                      ))}
                    </div>

                    <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 700 }}>
                      {segments.map((seg) => {
                        const m = getSegmentMastery(seg, p.reviews);
                        return (
                          <div key={seg.id}>
                            {seg.emoji} {seg.title}: <strong>{m.percent}%</strong> mastery ({m.masteredCount}/{m.totalCards} cards in Box 4–5, {m.dueCount} due)
                          </div>
                        );
                      })}
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Optional YouTube Videos per Mission */}
            <section>
              <h3 style={{ marginBottom: 6 }}>🎬 Optional Mission Video Links (YouTube)</h3>
              <p style={{ margin: '0 0 10px', fontSize: '0.88rem', color: 'var(--text-muted)' }}>
                Paste any kid-safe YouTube link for a mission to unlock a "Watch Video" button right inside that day’s story.
              </p>
              <div style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
                {segments.map((seg) =>
                  seg.missions.map((m) => (
                    <div key={m.id} style={{ display: 'flex', flexDirection: 'column', gap: 4 }}>
                      <label htmlFor={`vid-${m.id}`} style={{ fontSize: '0.85rem', fontWeight: 800 }}>
                        {seg.emoji} {seg.title} — Day {m.dayNumber}: {m.title}
                      </label>
                      <input
                        id={`vid-${m.id}`}
                        className="input-field"
                        placeholder="https://www.youtube.com/watch?v=..."
                        value={state.settings.customVideoUrls[m.id] ?? ''}
                        onChange={(e) => onSetVideoUrl(m.id, e.target.value)}
                      />
                    </div>
                  )),
                )}
              </div>
            </section>

            {/* Reset Progress */}
            <section style={{ borderTop: '2px solid #e2e8f0', paddingTop: 14 }}>
              {!confirmReset ? (
                <button
                  type="button"
                  className="kid-btn soft"
                  style={{ color: '#dc2626', borderColor: '#fecaca' }}
                  onClick={() => setConfirmReset(true)}
                >
                  <RotateCcw size={18} />
                  <span>Reset All Kid Progress</span>
                </button>
              ) : (
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 800, color: '#dc2626' }}>Erase all streaks, badges & review cards?</span>
                  <button
                    type="button"
                    className="kid-btn"
                    style={{ background: '#dc2626', boxShadow: '0 4px 0 #991b1b' }}
                    onClick={() => {
                      onResetAll();
                      setConfirmReset(false);
                      onClose();
                    }}
                  >
                    Yes, Reset
                  </button>
                  <button type="button" className="kid-btn soft" onClick={() => setConfirmReset(false)}>
                    Cancel
                  </button>
                </div>
              )}
            </section>
          </div>
        )}
      </div>
    </div>
  );
}
