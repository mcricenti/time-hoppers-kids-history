import { useEffect, useRef, useState } from 'react';
import { Lock, RefreshCw, RotateCcw, Volume2, X } from 'lucide-react';
import type { AgeMode, AppState, HistorySegment } from '../types/history';
import { getSegmentMastery } from '../utils/srs';
import { getAudioDebugState, playFanfare, unlockAudio } from '../utils/sound';
import { getSpeechDebugInfo, speak } from '../utils/speech';
import { backupFileName, createBackupText, parseBackupText } from '../utils/storage';
import {
  type FamilyVoiceProfile,
  fetchFamilyVoices,
  getCachedFamilyVoices,
  getSelectedFamilyVoice,
  setSelectedFamilyVoice,
  syncFamilyVoicesFromGoogle,
} from '../utils/familyVoice';
import {
  type GateState,
  checkParentAnswer,
  createParentChallenge,
  isGateLocked,
  registerGateFailure,
} from '../utils/parentGate';

interface ParentModalProps {
  state: AppState;
  segments: HistorySegment[];
  onClose: () => void;
  onUpdateProfile: (profileId: string, patch: { name?: string; avatar?: string; ageMode?: AgeMode }) => void;
  onToggleAutoNarrate: () => void;
  onSetVideoUrl: (missionId: string, url: string) => void;
  onResetProfile: (profileId: string) => void;
  onResetAll: () => void;
  onRestoreBackup: (state: AppState) => void;
}

const AVATAR_CHOICES = ['🧭', '🦁', '🚀', '🦕', '👑', '⚓', '🐙', '🌟'];

export function ParentModal({
  state,
  segments,
  onClose,
  onUpdateProfile,
  onToggleAutoNarrate,
  onSetVideoUrl,
  onResetProfile,
  onResetAll,
  onRestoreBackup,
}: ParentModalProps) {
  const [unlocked, setUnlocked] = useState(false);
  const [answer, setAnswer] = useState('');
  const [gateError, setGateError] = useState(false);
  const [challenge, setChallenge] = useState(() => createParentChallenge());
  const [gateState, setGateState] = useState<GateState>({ failures: 0, lockedUntil: null });
  const [now, setNow] = useState(() => Date.now());
  const locked = isGateLocked(gateState, now);

  useEffect(() => {
    if (gateState.lockedUntil === null) return;
    const id = window.setInterval(() => setNow(Date.now()), 1000);
    return () => window.clearInterval(id);
  }, [gateState.lockedUntil]);
  const [confirmResetAll, setConfirmResetAll] = useState(false);
  const [backupMessage, setBackupMessage] = useState<string | null>(null);
  const [pendingRestore, setPendingRestore] = useState<AppState | null>(null);
  const restoreInputRef = useRef<HTMLInputElement>(null);

  const handleSaveBackup = () => {
    try {
      const blob = new Blob([createBackupText(state)], { type: 'application/json' });
      const url = URL.createObjectURL(blob);
      const link = document.createElement('a');
      link.href = url;
      link.download = backupFileName();
      document.body.appendChild(link);
      link.click();
      link.remove();
      window.setTimeout(() => URL.revokeObjectURL(url), 1000);
      setBackupMessage('Backup saved. Keep it in Files, iCloud Drive, or email it to yourself.');
    } catch {
      setBackupMessage('Could not make the backup file on this device.');
    }
  };

  const handleRestoreFile = async (file: File | undefined) => {
    if (!file) return;
    const restored = parseBackupText(await file.text());
    if (!restored) {
      setPendingRestore(null);
      setBackupMessage('That file is not a Time Hoppers backup.');
      return;
    }
    setPendingRestore(restored);
    setBackupMessage(null);
  };
  const [confirmResetId, setConfirmResetId] = useState<string | null>(null);
  const [audioDiag, setAudioDiag] = useState<string | null>(null);
  const [familyVoices, setFamilyVoices] = useState<FamilyVoiceProfile[]>(() => getCachedFamilyVoices());
  const [selectedVoiceId, setSelectedVoiceId] = useState<string>(
    () => getSelectedFamilyVoice()?.id || 'browser-default',
  );
  const [syncingVoices, setSyncingVoices] = useState(false);

  useEffect(() => {
    fetchFamilyVoices()
      .then((list) => setFamilyVoices(list))
      .catch(() => {});
  }, []);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'Escape') onClose();
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [onClose]);

  const handleUnlock = (e: React.FormEvent) => {
    e.preventDefault();
    const at = Date.now();
    setNow(at);
    if (isGateLocked(gateState, at)) return;
    if (checkParentAnswer(challenge, answer)) {
      setUnlocked(true);
      setGateError(false);
    } else {
      setGateError(true);
      setGateState((prev) => registerGateFailure(prev, at));
      setChallenge(createParentChallenge());
      setAnswer('');
    }
  };

  return (
    <div className="modal-backdrop" onClick={onClose}>
      <div
        className="modal-panel"
        role="dialog"
        aria-modal="true"
        aria-labelledby="parent-corner-title"
        onClick={(e) => e.stopPropagation()}
      >
        <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: 16 }}>
          <h2 id="parent-corner-title" style={{ display: 'flex', alignItems: 'center', gap: 8 }}>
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
              Grown-up check: What is{' '}
              <strong>
                {challenge.a} × {challenge.b}
              </strong>
              ?
            </p>
            <input
              className="input-field"
              inputMode="numeric"
              placeholder="Enter answer..."
              value={answer}
              onChange={(e) => setAnswer(e.target.value)}
              aria-label="Answer to the grown-up check"
              disabled={locked}
              autoFocus
            />
            {locked ? (
              <span role="alert" style={{ color: '#dc2626', fontWeight: 800, fontSize: '0.9rem' }}>
                Too many tries. Please wait {Math.max(1, Math.ceil(((gateState.lockedUntil ?? now) - now) / 1000))} seconds.
              </span>
            ) : (
              gateError && (
                <span role="alert" style={{ color: '#dc2626', fontWeight: 800, fontSize: '0.9rem' }}>
                  Not quite. Here is a new one to try.
                </span>
              )
            )}
            <button type="submit" className="kid-btn" disabled={locked}>
              Unlock Parent Controls
            </button>
          </form>
        ) : (
          <div style={{ display: 'flex', flexDirection: 'column', gap: 22 }}>
            {/* Narration & Audio Test */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: 10, background: '#f8fafc', padding: '12px 14px', borderRadius: 16, border: '2px solid #e2e8f0' }}>
              <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', gap: 12 }}>
                <div>
                  <div style={{ fontWeight: 800 }}>🔊 Auto Read-Aloud (Both Kids)</div>
                  <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                    Automatically reads story slides and quiz questions aloud for both profiles.
                  </div>
                </div>
                <button
                  type="button"
                  className={`kid-btn ${state.settings.autoNarrate ? 'green' : 'soft'}`}
                  style={{ minHeight: 42, padding: '8px 16px', fontSize: '0.92rem' }}
                  onClick={onToggleAutoNarrate}
                >
                  {state.settings.autoNarrate ? 'ON' : 'OFF'}
                </button>
              </div>

              <div style={{ display: 'flex', alignItems: 'center', gap: 10, flexWrap: 'wrap' }}>
                <select
                  className="input-field"
                  style={{ width: 'auto', minWidth: 190, padding: '6px 12px', fontSize: '0.88rem' }}
                  value={selectedVoiceId}
                  onChange={(e) => {
                    const id = e.target.value;
                    setSelectedVoiceId(id);
                    const match = familyVoices.find((v) => v.id === id) ?? null;
                    setSelectedFamilyVoice(match);
                  }}
                >
                  <option value="browser-default">Device Narrator (Offline)</option>
                  {familyVoices
                    .filter((v) => v.provider !== 'browser')
                    .map((v) => (
                      <option key={v.id} value={v.id}>
                        {v.provider === 'gemini-replicated' ? `❤️ ${v.displayName}` : v.displayName}
                      </option>
                    ))}
                </select>
                <button
                  type="button"
                  className="kid-btn soft"
                  style={{ minHeight: 40, padding: '6px 14px', fontSize: '0.88rem' }}
                  disabled={syncingVoices}
                  onClick={async () => {
                    setSyncingVoices(true);
                    try {
                      const res = await syncFamilyVoicesFromGoogle();
                      setFamilyVoices(res.voices);
                      const active = getSelectedFamilyVoice();
                      if (active) setSelectedVoiceId(active.id);
                      setAudioDiag(`✅ Synced ${res.totalRemote} parent voice(s) from Google!`);
                    } catch (err) {
                      setAudioDiag(err instanceof Error ? err.message : 'Could not sync voices.');
                    } finally {
                      setSyncingVoices(false);
                    }
                  }}
                >
                  <RefreshCw size={15} />
                  <span>{syncingVoices ? 'Syncing...' : 'Sync Voices from Google'}</span>
                </button>
                <button
                  type="button"
                  className="kid-btn soft"
                  style={{ minHeight: 40, padding: '6px 14px', fontSize: '0.88rem' }}
                  onClick={() => {
                    unlockAudio();
                    playFanfare(true);
                    speak('Hello Time Hoppers! Sound and voice are working!');
                    window.setTimeout(() => {
                      const speechInfo = getSpeechDebugInfo();
                      setAudioDiag(
                        `Chime: ${getAudioDebugState()} • Voice: ${speechInfo.status} (${speechInfo.voiceCount} voices)`,
                      );
                    }, 300);
                  }}
                >
                  <Volume2 size={16} />
                  <span>Test Sound & Voice</span>
                </button>
                {audioDiag && (
                  <span style={{ fontSize: '0.8rem', fontWeight: 800, color: 'var(--text-muted)' }}>
                    {audioDiag}
                  </span>
                )}
              </div>
            </section>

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

                    <div style={{ fontSize: '0.88rem', color: 'var(--text-muted)', fontWeight: 700, marginBottom: 10 }}>
                      {segments.map((seg) => {
                        const m = getSegmentMastery(seg, p.reviews);
                        return (
                          <div key={seg.id}>
                            {seg.emoji} {seg.title}: <strong>{m.percent}%</strong> mastery ({m.masteredCount}/{m.totalCards} cards in Box 4–5, {m.dueCount} due)
                          </div>
                        );
                      })}
                    </div>

                    {confirmResetId !== p.id ? (
                      <button
                        type="button"
                        className="kid-btn soft"
                        style={{ minHeight: 36, padding: '6px 12px', fontSize: '0.84rem', color: '#b45309' }}
                        onClick={() => setConfirmResetId(p.id)}
                      >
                        <RotateCcw size={14} />
                        <span>Reset Only {p.name.split(' ')[0]}’s Progress</span>
                      </button>
                    ) : (
                      <div style={{ display: 'flex', gap: 8, alignItems: 'center', flexWrap: 'wrap' }}>
                        <span style={{ fontSize: '0.84rem', fontWeight: 800, color: '#dc2626' }}>
                          Clear {p.name.split(' ')[0]}’s badges & cards?
                        </span>
                        <button
                          type="button"
                          className="kid-btn"
                          style={{ minHeight: 36, padding: '6px 12px', fontSize: '0.84rem', background: '#dc2626', boxShadow: '0 3px 0 #991b1b' }}
                          onClick={() => {
                            onResetProfile(p.id);
                            setConfirmResetId(null);
                          }}
                        >
                          Confirm
                        </button>
                        <button
                          type="button"
                          className="kid-btn soft"
                          style={{ minHeight: 36, padding: '6px 12px', fontSize: '0.84rem' }}
                          onClick={() => setConfirmResetId(null)}
                        >
                          Cancel
                        </button>
                      </div>
                    )}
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

            {/* Backup & Restore */}
            <section style={{ display: 'flex', flexDirection: 'column', gap: 10 }}>
              <div style={{ fontWeight: 800 }}>💾 Backup Progress</div>
              <div style={{ fontSize: '0.84rem', color: 'var(--text-muted)' }}>
                Progress lives only in this browser. Save a backup file now and then so it can be restored on any device.
              </div>
              <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap' }}>
                <button type="button" className="kid-btn soft" onClick={handleSaveBackup}>
                  Save Backup File
                </button>
                <button type="button" className="kid-btn soft" onClick={() => restoreInputRef.current?.click()}>
                  Restore From Backup
                </button>
                <input
                  ref={restoreInputRef}
                  type="file"
                  accept="application/json,.json"
                  aria-label="Choose a backup file to restore"
                  style={{ display: 'none' }}
                  onChange={(e) => {
                    void handleRestoreFile(e.target.files?.[0]);
                    e.target.value = '';
                  }}
                />
              </div>
              {pendingRestore && (
                <div style={{ display: 'flex', gap: 10, flexWrap: 'wrap', alignItems: 'center' }}>
                  <span style={{ fontWeight: 700 }}>
                    Replace current progress with this backup ({pendingRestore.profiles.map((p) => p.name).join(', ')})?
                  </span>
                  <button
                    type="button"
                    className="kid-btn green"
                    onClick={() => {
                      onRestoreBackup(pendingRestore);
                      setPendingRestore(null);
                      setBackupMessage('Backup restored.');
                    }}
                  >
                    Yes, Restore
                  </button>
                  <button type="button" className="kid-btn soft" onClick={() => setPendingRestore(null)}>
                    Cancel
                  </button>
                </div>
              )}
              {backupMessage && (
                <span role="status" style={{ fontWeight: 700, fontSize: '0.9rem' }}>
                  {backupMessage}
                </span>
              )}
            </section>

            {/* Reset All Progress */}
            <section style={{ borderTop: '2px solid #e2e8f0', paddingTop: 14 }}>
              {!confirmResetAll ? (
                <button
                  type="button"
                  className="kid-btn soft"
                  style={{ color: '#dc2626', borderColor: '#fecaca' }}
                  onClick={() => setConfirmResetAll(true)}
                >
                  <RotateCcw size={18} />
                  <span>Factory Reset Entire App</span>
                </button>
              ) : (
                <div style={{ display: 'flex', gap: 10, alignItems: 'center', flexWrap: 'wrap' }}>
                  <span style={{ fontWeight: 800, color: '#dc2626' }}>Erase all profiles, streaks, badges & settings?</span>
                  <button
                    type="button"
                    className="kid-btn"
                    style={{ background: '#dc2626', boxShadow: '0 4px 0 #991b1b' }}
                    onClick={() => {
                      onResetAll();
                      setConfirmResetAll(false);
                      onClose();
                    }}
                  >
                    Yes, Reset All
                  </button>
                  <button type="button" className="kid-btn soft" onClick={() => setConfirmResetAll(false)}>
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
