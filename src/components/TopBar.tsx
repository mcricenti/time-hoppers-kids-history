import { Flame, Clock, Volume2, VolumeX, Settings } from 'lucide-react';
import type { ChildProfile } from '../types/history';

interface TopBarProps {
  profiles: ChildProfile[];
  activeProfile: ChildProfile;
  soundEnabled: boolean;
  onSelectProfile: (profileId: string) => void;
  onToggleSound: () => void;
  onOpenParent: () => void;
  onGoHome: () => void;
}

export function TopBar({
  profiles,
  activeProfile,
  soundEnabled,
  onSelectProfile,
  onToggleSound,
  onOpenParent,
  onGoHome,
}: TopBarProps) {
  return (
    <header className="topbar">
      <button type="button" className="brand-btn" onClick={onGoHome}>
        <span className="brand-logo" aria-hidden="true">
          🧭
        </span>
        <span>
          <span className="brand-title" style={{ display: 'block' }}>
            Time Hoppers
          </span>
          <span className="brand-sub">Daily History Adventure</span>
        </span>
      </button>

      <div className="topbar-controls">
        <div className="profile-switch" role="group" aria-label="Switch kid profile">
          {profiles.map((p) => (
            <button
              key={p.id}
              type="button"
              className={`profile-pill ${p.id === activeProfile.id ? 'active' : ''}`}
              onClick={() => onSelectProfile(p.id)}
            >
              <span>{p.avatar}</span>
              <span>{p.name.split(' ')[0]}</span>
              <span style={{ fontSize: '0.75rem', opacity: 0.7 }}>
                {p.ageMode === 'age5' ? '5y' : '8y'}
              </span>
            </button>
          ))}
        </div>

        <div className="stat-chip" title="Daily learning streak">
          <Flame size={18} />
          <span>{activeProfile.streakDays}d streak</span>
        </div>

        <div className="stat-chip time" title="Goal: 8–10 minutes today">
          <Clock size={18} />
          <span>{activeProfile.minutesToday}/10m</span>
        </div>

        <button
          type="button"
          className="icon-btn"
          onClick={onToggleSound}
          aria-label={soundEnabled ? 'Mute sound effects' : 'Enable sound effects'}
          title={soundEnabled ? 'Sound On' : 'Sound Off'}
        >
          {soundEnabled ? <Volume2 size={20} /> : <VolumeX size={20} />}
        </button>

        <button
          type="button"
          className="icon-btn"
          onClick={onOpenParent}
          aria-label="Open Parent Corner"
          title="Parent Corner"
        >
          <Settings size={20} />
        </button>
      </div>
    </header>
  );
}
