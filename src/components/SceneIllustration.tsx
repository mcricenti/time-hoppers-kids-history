import { useEffect, useState } from 'react';
import { Volume2, X } from 'lucide-react';
import type { AgeMode, CameraFocus, IllustrationId, SceneHotspot } from '../types/history';
import { speak } from '../utils/speech';
import { playTap } from '../utils/sound';

interface SceneIllustrationProps {
  id: IllustrationId;
  cameraFocus?: CameraFocus;
  hotspots?: SceneHotspot[];
  ageMode?: AgeMode;
  soundEnabled?: boolean;
  animate?: boolean;
  kenBurns?: boolean;
  className?: string;
  alt?: string;
}

const SCENE_LABELS: Record<IllustrationId, string> = {
  'titanic-shipyard': 'RMS Titanic sailing out from a sunny 1912 harbor with four tall funnels',
  'titanic-palace': 'Inside the Grand Staircase and wireless radio room of RMS Titanic',
  'titanic-iceberg': 'Starry North Atlantic night showing an iceberg mostly hidden underwater',
  'titanic-rescue': 'Lifeboats meeting rescue ship RMS Carpathia at golden sunrise',
  'titanic-wreck': 'Deep-sea yellow robot submersible illuminating Titanic on the ocean floor',
  'egypt-nile': 'Papyrus sailboat gliding down the sparkling blue Nile River in Ancient Egypt',
  'egypt-pharaoh': 'Golden royal mask and treasures of young Pharaoh King Tutankhamun',
  'egypt-pyramids': 'Great Pyramids of Giza, the Great Sphinx, and ancient Egyptian builders',
  'egypt-mummies': 'Painted turquoise-and-gold Egyptian sarcophagus beside a sacred black cat',
  'egypt-hieroglyphs': 'Ancient Egyptian papyrus scroll, reed brushes, and glowing hieroglyphic stone',
};

export function SceneIllustration({
  id,
  cameraFocus = 'wide',
  hotspots,
  ageMode = 'age8',
  soundEnabled = true,
  animate = true,
  kenBurns = false,
  className = '',
  alt,
}: SceneIllustrationProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);
  const [activeHotspotId, setActiveHotspotId] = useState<string | null>(null);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [id]);

  useEffect(() => {
    setActiveHotspotId(null);
  }, [id, cameraFocus, hotspots]);

  const activeHotspot = hotspots?.find((h) => h.id === activeHotspotId) ?? null;

  if (!failed) {
    return (
      <div className={`scene-media-wrap ${loaded ? 'is-loaded' : ''} ${className}`}>
        <img
          src={`/scenes/${id}.jpg`}
          alt={alt ?? SCENE_LABELS[id]}
          className={`scene-img focus-${cameraFocus} ${animate ? 'scene-img-gentle' : ''} ${
            kenBurns ? 'scene-img-kenburns' : ''
          }`}
          loading="eager"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />

        {hotspots && hotspots.length > 0 && (
          <div className="hotspot-layer">
            {hotspots.map((spot) => {
              const isOpen = spot.id === activeHotspotId;
              return (
                <button
                  key={spot.id}
                  type="button"
                  className={`hotspot-pin ${isOpen ? 'active' : ''}`}
                  style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                  aria-label={`Inspect ${spot.label}`}
                  onClick={() => {
                    playTap(soundEnabled);
                    setActiveHotspotId(isOpen ? null : spot.id);
                  }}
                >
                  <span aria-hidden="true">{spot.emoji}</span>
                  <span className="hotspot-pin-label">{spot.label}</span>
                </button>
              );
            })}

            {activeHotspot && (
              <div className="hotspot-popover" role="dialog" aria-label={activeHotspot.label}>
                <div className="hotspot-popover-head">
                  <strong>
                    {activeHotspot.emoji} {activeHotspot.label}
                  </strong>
                  <div style={{ display: 'flex', gap: 6 }}>
                    <button
                      type="button"
                      className="hotspot-mini-btn"
                      aria-label="Read discovery aloud"
                      onClick={() =>
                        speak(
                          `${activeHotspot.label}. ${
                            ageMode === 'age5' ? activeHotspot.detailAge5 : activeHotspot.detailAge8
                          }`,
                        )
                      }
                    >
                      <Volume2 size={15} />
                    </button>
                    <button
                      type="button"
                      className="hotspot-mini-btn"
                      aria-label="Close discovery"
                      onClick={() => setActiveHotspotId(null)}
                    >
                      <X size={15} />
                    </button>
                  </div>
                </div>
                <p>
                  {ageMode === 'age5' ? activeHotspot.detailAge5 : activeHotspot.detailAge8}
                </p>
              </div>
            )}
          </div>
        )}
      </div>
    );
  }

  return (
    <div className={`scene-fallback ${className}`} role="img" aria-label={alt ?? SCENE_LABELS[id]}>
      <span className="scene-fallback-emoji" aria-hidden="true">
        {id.startsWith('titanic') ? '🚢' : '🐪'}
      </span>
      <span className="scene-fallback-text">{SCENE_LABELS[id]}</span>
    </div>
  );
}
