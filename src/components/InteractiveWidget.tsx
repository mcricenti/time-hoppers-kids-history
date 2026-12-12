import { useEffect, useRef, useState } from 'react';
import type { AgeMode, InteractiveWidgetId } from '../types/history';
import { playCorrect, playMorseBeep, playTap } from '../utils/sound';

interface InteractiveWidgetProps {
  widgetId: InteractiveWidgetId;
  ageMode: AgeMode;
  childName: string;
  soundEnabled: boolean;
}

const HIEROGLYPH_MAP: Record<string, { glyph: string; name: string }> = {
  A: { glyph: '🦅', name: 'Vulture' },
  B: { glyph: '🦵', name: 'Foot' },
  C: { glyph: '🧺', name: 'Basket' },
  D: { glyph: '✋', name: 'Hand' },
  E: { glyph: '🪶', name: 'Reed' },
  F: { glyph: '🐍', name: 'Viper' },
  G: { glyph: '🏺', name: 'Jar' },
  H: { glyph: '🪢', name: 'Twisted Rope' },
  I: { glyph: '🪶', name: 'Reed Leaf' },
  J: { glyph: '🐍', name: 'Cobra' },
  K: { glyph: '🥣', name: 'Cup' },
  L: { glyph: '🦁', name: 'Lion' },
  M: { glyph: '🦉', name: 'Owl' },
  N: { glyph: '🌊', name: 'Water Ripple' },
  O: { glyph: '☀️', name: 'Sun Lasso' },
  P: { glyph: '🟧', name: 'Reed Mat' },
  Q: { glyph: '⛰️', name: 'Hill Slope' },
  R: { glyph: '👄', name: 'Mouth' },
  S: { glyph: '🧣', name: 'Folded Cloth' },
  T: { glyph: '🍞', name: 'Bread Loaf' },
  U: { glyph: '🐤', name: 'Quail Chick' },
  V: { glyph: '🐍', name: 'Horned Viper' },
  W: { glyph: '🐤', name: 'Quail Chick' },
  X: { glyph: '🧺', name: 'Basket' },
  Y: { glyph: '🪶', name: 'Double Reed' },
  Z: { glyph: '🔑', name: 'Door Bolt' },
};

export function InteractiveWidget({
  widgetId,
  ageMode,
  childName,
  soundEnabled,
}: InteractiveWidgetProps) {
  const isAge5 = ageMode === 'age5';

  // Shared sub-states for interactive widgets
  const [selectedIdx, setSelectedIdx] = useState(0);
  const [toggled, setToggled] = useState(false);
  const [crownState, setCrownState] = useState<'white' | 'red' | 'double'>('double');
  const [morseBuffer, setMorseBuffer] = useState('');
  const [cartoucheName, setCartoucheName] = useState(() => {
    const first = childName.split(' ')[0]?.replace(/[^a-zA-Z]/g, '') || 'EXPLORER';
    return first.slice(0, 8).toUpperCase();
  });
  const morseTimersRef = useRef<number[]>([]);

  useEffect(() => {
    setSelectedIdx(0);
    setToggled(false);
    setMorseBuffer('');
    return () => {
      morseTimersRef.current.forEach((t) => window.clearTimeout(t));
      morseTimersRef.current = [];
    };
  }, [widgetId]);

  switch (widgetId) {
    case 'titanic-size-compare': {
      const items = [
        { label: 'RMS Titanic (882 ft)', pct: 100, color: '#2563eb', emoji: '🚢', note: 'Longest movable object on Earth in 1912!' },
        { label: '3 Football Fields (900 ft)', pct: 100, color: '#16a34a', emoji: '🏈', note: 'Almost the exact same length end-to-end!' },
        { label: 'Statue of Liberty (305 ft)', pct: 35, color: '#0d9488', emoji: '🗽', note: 'Titanic was nearly 3 Statues of Liberty long!' },
        { label: 'Blue Whale (98 ft)', pct: 12, color: '#0284c7', emoji: '🐋', note: 'Nine giant blue whales could line up along her deck!' },
        { label: 'School Bus (35 ft)', pct: 5, color: '#f59e0b', emoji: '🚌', note: 'It took 25 yellow school buses to match Titanic!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">📏 Interactive Size Lab — Tap to Compare!</div>
          <div className="bar-compare-list">
            {items.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                className={`bar-compare-row ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                <div className="bar-compare-head">
                  <span>
                    {item.emoji} {item.label}
                  </span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${item.pct}%`, background: item.color }} />
                </div>
              </button>
            ))}
          </div>
          <div className="widget-caption">✨ {items[selectedIdx]?.note}</div>
        </div>
      );
    }

    case 'titanic-funnels-cutaway': {
      const funnels = [
        { num: 1, real: true, note: 'Funnel 1: Connected to forward coal boilers — puffed real dark smoke!' },
        { num: 2, real: true, note: 'Funnel 2: Connected to middle steam boilers — real coal smoke!' },
        { num: 3, real: true, note: 'Funnel 3: Connected to aft steam boilers — real coal smoke!' },
        { num: 4, real: false, note: 'Funnel 4 (SECRET!): No boiler smoke! Used as a giant fresh-air & kitchen vent so Titanic looked extra mighty!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">🏭 Tap Each of Titanic’s 4 Funnels!</div>
          <div className="funnel-row">
            {funnels.map((f, idx) => (
              <button
                key={f.num}
                type="button"
                className={`funnel-btn ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                <span className="funnel-smoke">{f.real ? '💨' : '🌬️'}</span>
                <span className="funnel-stack">#{f.num}</span>
                <span className="funnel-tag">{f.real ? 'Smoke' : 'Vent!'}</span>
              </button>
            ))}
          </div>
          <div className="widget-caption">🔎 {funnels[selectedIdx]?.note}</div>
        </div>
      );
    }

    case 'titanic-voyage-map': {
      const stops = [
        { city: '1. Belfast', emoji: '🔨', detail: 'Built in Northern Ireland by 15,000 shipyard workers (1909–1912).' },
        { city: '2. Southampton', emoji: '⚓', detail: 'Departed England on April 10, 1912 at noon!' },
        { city: '3. Cherbourg & Queenstown', emoji: '🛳️', detail: 'Picked up passengers & mail in France and Ireland.' },
        { city: '4. North Atlantic', emoji: '🧊', detail: 'Hit the iceberg late at night on April 14, 1912.' },
        { city: '5. New York City', emoji: '🗽', detail: 'Planned finish line — where Carpathia safely brought the 705 survivors!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">🗺️ 1912 Atlantic Route — Tap Each Stop!</div>
          <div className="pill-tabs">
            {stops.map((s, idx) => (
              <button
                key={s.city}
                type="button"
                className={`pill-tab ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                {s.emoji} {s.city}
              </button>
            ))}
          </div>
          <div className="widget-caption">🧭 {stops[selectedIdx]?.detail}</div>
        </div>
      );
    }

    case 'titanic-decks-cutaway': {
      const decks = [
        { name: 'Boat Deck (Top)', emoji: '📡', info: 'Wheelhouse bridge, lifeboats, gymnasium & Marconi Morse radio room!' },
        { name: 'A–C Decks (1st Class)', emoji: '👑', info: 'Carved oak Grand Staircase under a glass dome, reading lounges & suites.' },
        { name: 'F Deck Pool & Baths', emoji: '🏊', info: 'Heated saltwater indoor swimming pool — super rare in 1912!' },
        { name: 'Lower Decks (3rd Class)', emoji: '🧳', info: 'Clean bunk cabins & dining halls for hopeful families moving to America.' },
        { name: 'Bottom Boiler Rooms', emoji: '🔥', info: '29 huge boilers fed by 175 "firemen" shoveling 600 tons of coal a day!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">🚢 Ship Cutaway — Explore Top to Bottom!</div>
          <div className="deck-stack">
            {decks.map((d, idx) => (
              <button
                key={d.name}
                type="button"
                className={`deck-btn ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                <span>{d.emoji}</span>
                <strong>{d.name}</strong>
              </button>
            ))}
          </div>
          <div className="widget-caption">✨ {decks[selectedIdx]?.info}</div>
        </div>
      );
    }

    case 'titanic-morse-sos': {
      const target = '...---...';
      const isSolved = morseBuffer === target;

      const appendSignal = (char: '.' | '-') => {
        playMorseBeep(soundEnabled, char === '-');
        setMorseBuffer((prev) => {
          const next = (prev + char).slice(-9);
          if (next === target) {
            window.setTimeout(() => playCorrect(soundEnabled), 260);
          }
          return next;
        });
      };

      const autoPlaySos = () => {
        morseTimersRef.current.forEach((t) => window.clearTimeout(t));
        morseTimersRef.current = [];
        setMorseBuffer('');
        const pattern: Array<'.' | '-'> = ['.', '.', '.', '-', '-', '-', '.', '.', '.'];
        let delay = 0;
        pattern.forEach((sym) => {
          const timer = window.setTimeout(() => {
            playMorseBeep(soundEnabled, sym === '-');
            setMorseBuffer((prev) => prev + sym);
          }, delay);
          morseTimersRef.current.push(timer);
          delay += sym === '-' ? 360 : 210;
        });
      };

      return (
        <div className="widget-box">
          <div className="widget-title">
            📡 Marconi Wireless Lab — Tap Out SOS (• • •  — — —  • • •)!
          </div>
          <div className="morse-screen">
            <span className="morse-code-readout">
              {morseBuffer
                ? morseBuffer.replace(/\./g, '• ').replace(/-/g, '— ')
                : isAge5
                  ? 'Tap DOT or DASH below!'
                  : 'Tap 3 Dots, 3 Dashes, 3 Dots!'}
            </span>
            {isSolved && <span className="morse-solved">🆘 SOS SENT!</span>}
          </div>
          <div className="morse-controls">
            <button type="button" className="kid-btn" style={{ minHeight: 46, padding: '8px 16px' }} onClick={() => appendSignal('.')}>
              • DOT (Short)
            </button>
            <button type="button" className="kid-btn" style={{ minHeight: 46, padding: '8px 16px' }} onClick={() => appendSignal('-')}>
              — DASH (Long)
            </button>
            <button type="button" className="kid-btn gold" style={{ minHeight: 46, padding: '8px 14px' }} onClick={autoPlaySos}>
              ▶ Hear SOS
            </button>
            {morseBuffer && (
              <button
                type="button"
                className="kid-btn soft"
                style={{ minHeight: 46, padding: '8px 12px' }}
                onClick={() => setMorseBuffer('')}
              >
                Clear
              </button>
            )}
          </div>
        </div>
      );
    }

    case 'titanic-iceberg-depth':
      return (
        <div className="widget-box">
          <div className="widget-title">🧊 Iceberg X-Ray Vision!</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 14, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`kid-btn ${toggled ? 'gold' : ''}`}
              style={{ minHeight: 46 }}
              onClick={() => {
                playTap(soundEnabled);
                setToggled((v) => !v);
              }}
            >
              {toggled ? '🌊 Looking Underwater (90%!)' : '👀 Tap to Peek Underwater!'}
            </button>
            <div style={{ flex: 1, minWidth: 200, fontWeight: 800, fontSize: '0.93rem' }}>
              {toggled
                ? 'WHOA! 90% of an iceberg hides underwater like a giant shelf of solid ice rock!'
                : 'Above the dark waves, lookouts could only see the top 10% tip of the iceberg.'}
            </div>
          </div>
        </div>
      );

    case 'titanic-compartments':
      return (
        <div className="widget-box">
          <div className="widget-title">🚪 Watertight Compartments Test</div>
          <div className="pill-tabs" style={{ marginBottom: 10 }}>
            <button
              type="button"
              className={`pill-tab ${!toggled ? 'active' : ''}`}
              onClick={() => {
                playTap(soundEnabled);
                setToggled(false);
              }}
            >
              ✅ Safe Design (Up to 4 Flooded)
            </button>
            <button
              type="button"
              className={`pill-tab ${toggled ? 'active' : ''}`}
              onClick={() => {
                playTap(soundEnabled);
                setToggled(true);
              }}
            >
              ⚠️ April 14 Night (6 Flooded)
            </button>
          </div>
          <div style={{ display: 'grid', gridTemplateColumns: 'repeat(12, 1fr)', gap: 4, marginBottom: 8 }}>
            {Array.from({ length: 12 }).map((_, i) => {
              const floodedCount = toggled ? 6 : 4;
              const isFlooded = i < floodedCount;
              return (
                <div
                  key={i}
                  style={{
                    height: 28,
                    borderRadius: 6,
                    background: isFlooded ? '#0284c7' : '#e2e8f0',
                    color: isFlooded ? '#fff' : '#475569',
                    fontSize: '0.7rem',
                    fontWeight: 800,
                    display: 'grid',
                    placeItems: 'center',
                  }}
                >
                  {i + 1}
                </div>
              );
            })}
          </div>
          <div className="widget-caption">
            {toggled
              ? 'With 6 front compartments flooded, water spilled over the tops of the walls like an ice-cube tray.'
              : 'Engineers built Titanic so she could stay floating even if 4 front compartments filled with water!'}
          </div>
        </div>
      );

    case 'titanic-lifeboats-math':
      return (
        <div className="widget-box">
          <div className="widget-title">🛟 How Titanic Changed Ship Safety Forever</div>
          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: 10 }}>
            <div style={{ background: '#fff7ed', border: '2px solid #fdba74', borderRadius: 14, padding: 10 }}>
              <div style={{ fontWeight: 800, color: '#9a3412', fontSize: '0.86rem' }}>1912 Old Rule</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#c2410c' }}>20 Lifeboats</div>
              <div style={{ fontSize: '0.82rem', color: '#7c2d12', fontWeight: 700 }}>
                Seats for only ~53% of the 2,224 people aboard.
              </div>
            </div>
            <div style={{ background: '#f0fdf4', border: '2px solid #86efac', borderRadius: 14, padding: 10 }}>
              <div style={{ fontWeight: 800, color: '#166534', fontSize: '0.86rem' }}>Today’s SOLAS Rule</div>
              <div style={{ fontSize: '1.25rem', fontWeight: 800, color: '#15803d' }}>100%+ Seats!</div>
              <div style={{ fontSize: '0.82rem', color: '#14532d', fontWeight: 700 }}>
                Every person gets a seat PLUS extra inflatable rafts & 24/7 radio!
              </div>
            </div>
          </div>
        </div>
      );

    case 'titanic-ocean-zones': {
      const zones = [
        { depth: '0 – 650 ft', name: '☀️ Sunlight Zone', detail: 'Dolphins, sea turtles, and bright blue water!' },
        { depth: '650 – 3,300 ft', name: '🦑 Twilight Zone', detail: 'Sunlight fades out; sperm whales dive here to hunt squid.' },
        { depth: '12,500 ft (2.4 miles!)', name: '🤿 Midnight Zone: TITANIC', detail: 'Pitch-black & freezing! Dr. Ballard’s robot Argo found Titanic here in 1985!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">🌊 Deep-Sea Dive Meter — Tap to Dive 2.4 Miles Down!</div>
          <div className="deck-stack">
            {zones.map((z, idx) => (
              <button
                key={z.name}
                type="button"
                className={`deck-btn ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                <strong>{z.name}</strong>
                <span style={{ marginLeft: 'auto', fontSize: '0.82rem', opacity: 0.8 }}>{z.depth}</span>
              </button>
            ))}
          </div>
          <div className="widget-caption">🔦 {zones[selectedIdx]?.detail}</div>
        </div>
      );
    }

    case 'egypt-nile-seasons': {
      const seasons = [
        { name: '1. Akhet (Flooding)', emoji: '🌊', desc: 'Summer floodwaters covered the fields and dropped rich black mud ("Kemet")!' },
        { name: '2. Peret (Planting)', emoji: '🌱', desc: 'Cooler months when farmers plowed the soft dark soil and planted wheat, barley & figs.' },
        { name: '3. Shemu (Harvest)', emoji: '🌾', desc: 'Sunny spring harvest! Grain was stored safely in barns before the next flood.' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">📅 Egypt’s 3 Nile Seasons — Tap Through the Year!</div>
          <div className="pill-tabs">
            {seasons.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                className={`pill-tab ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                {s.emoji} {s.name}
              </button>
            ))}
          </div>
          <div className="widget-caption">✨ {seasons[selectedIdx]?.desc}</div>
        </div>
      );
    }

    case 'egypt-double-crown': {
      const info = {
        white: '🤍 White Crown (Hedjet): Symbol of Upper Egypt in the south!',
        red: '❤️ Red Crown (Deshret): Symbol of Lower Egypt & the Nile Delta in the north!',
        double: '👑 Double Crown (Pschent): Red + White combined — showing one Pharaoh ruled ALL of united Egypt!',
      };
      return (
        <div className="widget-box">
          <div className="widget-title">👑 Royal Crown Combiner — Tap to Fuse!</div>
          <div className="pill-tabs">
            <button
              type="button"
              className={`pill-tab ${crownState === 'white' ? 'active' : ''}`}
              onClick={() => {
                playTap(soundEnabled);
                setCrownState('white');
              }}
            >
              🤍 White Crown
            </button>
            <button
              type="button"
              className={`pill-tab ${crownState === 'red' ? 'active' : ''}`}
              onClick={() => {
                playTap(soundEnabled);
                setCrownState('red');
              }}
            >
              ❤️ Red Crown
            </button>
            <button
              type="button"
              className={`pill-tab ${crownState === 'double' ? 'active' : ''}`}
              onClick={() => {
                playCorrect(soundEnabled);
                setCrownState('double');
              }}
            >
              👑 Combine Both!
            </button>
          </div>
          <div className="widget-caption">{info[crownState]}</div>
        </div>
      );
    }

    case 'egypt-pyramid-scale': {
      const items = [
        { label: 'Great Pyramid of Giza (481 ft)', pct: 100, color: '#d97706', emoji: '🔺', note: 'Tallest human-made structure on Earth for 3,800 years!' },
        { label: 'Statue of Liberty (305 ft)', pct: 63, color: '#0d9488', emoji: '🗽', note: 'Khufu’s pyramid stood 176 feet taller than Lady Liberty!' },
        { label: 'Great Sphinx (66 ft)', pct: 15, color: '#f59e0b', emoji: '🦁', note: 'Carved from one giant limestone ridge guarding Giza!' },
        { label: 'T. rex Dinosaur (13 ft)', pct: 5, color: '#16a34a', emoji: '🦖', note: 'You would need 37 T. rexes stacked up to reach the top!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">📐 Pyramid Height Compare — Tap Each Bar!</div>
          <div className="bar-compare-list">
            {items.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                className={`bar-compare-row ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                <div className="bar-compare-head">
                  <span>
                    {item.emoji} {item.label}
                  </span>
                </div>
                <div className="bar-track">
                  <div className="bar-fill" style={{ width: `${item.pct}%`, background: item.color }} />
                </div>
              </button>
            ))}
          </div>
          <div className="widget-caption">✨ {items[selectedIdx]?.note}</div>
        </div>
      );
    }

    case 'egypt-wet-sand-lab':
      return (
        <div className="widget-box">
          <div className="widget-title">🪣 Pyramid Builder Physics Lab!</div>
          <div style={{ display: 'flex', alignItems: 'center', gap: 12, flexWrap: 'wrap' }}>
            <button
              type="button"
              className={`kid-btn ${toggled ? 'green' : 'gold'}`}
              style={{ minHeight: 46 }}
              onClick={() => {
                playTap(soundEnabled);
                setToggled((v) => !v);
              }}
            >
              {toggled ? '💧 Wet Sand: Smooth Glide!' : '🏜️ Dry Sand: Pour Water!'}
            </button>
            <div style={{ flex: 1, minWidth: 200, fontWeight: 800, fontSize: '0.92rem' }}>
              {toggled
                ? 'SPLASH! Wet sand packs firm and cuts friction in HALF — only half as many pullers needed!'
                : 'On dry desert sand, loose sand piles up in front of the wooden sled runners and gets stuck.'}
            </div>
          </div>
        </div>
      );

    case 'egypt-canopic-cats': {
      const treasures = [
        { name: 'Scarab Amulet', emoji: '🪲', fact: 'Tucked into mummy wraps as a symbol of sunrise and new life!' },
        { name: '4 Canopic Jars', emoji: '🏺', fact: 'Special carved jars with animal/human lids that guarded organs safely.' },
        { name: 'Feather of Truth', emoji: '🪶', fact: 'Egyptians believed a kind heart should weigh lighter than Ma’at’s feather!' },
        { name: 'Royal Cat ("Miu")', emoji: '🐈‍⬛', fact: 'Protected grain silos from mice — so treasured they wore gold jewelry!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">✨ Tap Inside the Temple Chest!</div>
          <div className="pill-tabs">
            {treasures.map((t, idx) => (
              <button
                key={t.name}
                type="button"
                className={`pill-tab ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                {t.emoji} {t.name}
              </button>
            ))}
          </div>
          <div className="widget-caption">🔎 {treasures[selectedIdx]?.fact}</div>
        </div>
      );
    }

    case 'egypt-cartouche-maker': {
      const letters = cartoucheName.split('').filter((c) => HIEROGLYPH_MAP[c]);
      return (
        <div className="widget-box">
          <div className="widget-title">🪶 Royal Cartouche Maker — Spell Your Name in Hieroglyphs!</div>
          <div style={{ display: 'flex', gap: 10, alignItems: 'center', marginBottom: 10, flexWrap: 'wrap' }}>
            <input
              className="input-field"
              style={{ maxWidth: 200, minHeight: 40, padding: '6px 12px', fontWeight: 800 }}
              maxLength={10}
              value={cartoucheName}
              aria-label="Enter a name to see in hieroglyphs"
              placeholder="TYPE NAME..."
              onChange={(e) =>
                setCartoucheName(e.target.value.replace(/[^a-zA-Z]/g, '').toUpperCase())
              }
            />
            <span style={{ fontSize: '0.84rem', fontWeight: 700, color: 'var(--text-muted)' }}>
              Pharaohs circled their royal name inside a golden oval called a <strong>cartouche</strong>!
            </span>
          </div>
          <div className="cartouche-oval" aria-label={`Hieroglyphic cartouche for ${cartoucheName}`}>
            {letters.length > 0 ? (
              letters.map((ch, idx) => (
                <div key={`${ch}-${idx}`} className="cartouche-glyph" title={`${ch} = ${HIEROGLYPH_MAP[ch].name}`}>
                  <span className="glyph-icon">{HIEROGLYPH_MAP[ch].glyph}</span>
                  <span className="glyph-letter">{ch}</span>
                </div>
              ))
            ) : (
              <span style={{ fontWeight: 800, color: '#92400e' }}>Type letters above!</span>
            )}
          </div>
        </div>
      );
    }
  }
}
