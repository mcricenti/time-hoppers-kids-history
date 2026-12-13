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
  'texas-caddo': 'Peaceful historic Caddo village in East Texas beside a river and blooming bluebonnets',
  'texas-alamo': 'Iconic limestone Alamo mission chapel in San Antonio under a golden Texas sky',
  'texas-cowboys': 'Vaqueros and Texas cowboys herding wide-horned Longhorn cattle across a sunset prairie',
  'texas-spindletop': '1901 Spindletop wooden oil derrick gushing high into the sunlit Texas sky',
  'texas-space': '1960s NASA Mission Control in Houston cheering as a rocket flies to the Moon',
  'apollo-saturnv': 'Giant Saturn V moon rocket lifting off from Florida on July 16, 1969',
  'apollo-crew': 'Three Apollo 11 astronauts floating weightlessly inside the spacecraft overlooking Earth',
  'apollo-lander': 'Golden spider-legged Eagle Lunar Module descending toward the Sea of Tranquility',
  'apollo-moonwalk': 'Two Apollo 11 astronauts bouncing in low Moon gravity with Earth glowing above',
  'apollo-splashdown': 'Apollo 11 capsule descending under three giant orange-and-white parachutes over the Pacific',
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
        {id.startsWith('titanic')
          ? '🚢'
          : id.startsWith('egypt')
            ? '🐪'
            : id.startsWith('texas')
              ? '🤠'
              : '🚀'}
      </span>
      <span className="scene-fallback-text">{SCENE_LABELS[id]}</span>
    </div>
  );
}
