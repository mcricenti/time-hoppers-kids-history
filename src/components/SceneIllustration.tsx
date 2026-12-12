import { useEffect, useState } from 'react';
import type { IllustrationId } from '../types/history';

interface SceneIllustrationProps {
  id: IllustrationId;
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
  animate = true,
  kenBurns = false,
  className = '',
  alt,
}: SceneIllustrationProps) {
  const [failed, setFailed] = useState(false);
  const [loaded, setLoaded] = useState(false);

  useEffect(() => {
    setFailed(false);
    setLoaded(false);
  }, [id]);

  if (!failed) {
    return (
      <div className={`scene-media-wrap ${loaded ? 'is-loaded' : ''} ${className}`}>
        <img
          src={`/scenes/${id}.jpg`}
          alt={alt ?? SCENE_LABELS[id]}
          className={`scene-img ${animate ? 'scene-img-gentle' : ''} ${kenBurns ? 'scene-img-kenburns' : ''}`}
          loading="eager"
          decoding="async"
          onLoad={() => setLoaded(true)}
          onError={() => setFailed(true)}
        />
      </div>
    );
  }

  // Graceful fallback graphic if an image ever fails to load offline
  return (
    <div className={`scene-fallback ${className}`} role="img" aria-label={alt ?? SCENE_LABELS[id]}>
      <span className="scene-fallback-emoji" aria-hidden="true">
        {id.startsWith('titanic') ? '🚢' : '🐪'}
      </span>
      <span className="scene-fallback-text">{SCENE_LABELS[id]}</span>
    </div>
  );
}
