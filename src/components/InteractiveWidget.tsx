import { useEffect, useRef, useState } from 'react';
import type { AgeMode, DeckWidgetId, InteractiveWidgetId } from '../types/history';
import { WIDGET_DECKS } from '../data/widgets';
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

    case 'texas-six-flags': {
      const flags = [
        { name: '1. Spain (1519)', emoji: '🇪🇸', info: 'Spanish explorers mapped the Texas coast and built missions like the Alamo.' },
        { name: '2. France (1685)', emoji: '🇫🇷', info: 'Explorer La Salle built Fort St. Louis on the Texas coast by accident while looking for the Mississippi!' },
        { name: '3. Mexico (1821)', emoji: '🇲🇽', info: 'After winning independence from Spain, Texas became part of Mexico — home to skilled vaquero ranchers!' },
        { name: '4. Republic of Texas (1836)', emoji: '⭐', info: 'For nearly 10 years (1836–1845), Texas was its own independent country with its own president & Lone Star flag!' },
        { name: '5. United States (1845)', emoji: '🇺🇸', info: 'In 1845, Texas joined the USA as the 28th state! (A 6th historic flag flew during the 1861–1865 Civil War.)' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">🏳️ Why Is It Called "Six Flags Over Texas"? Tap Each Era!</div>
          <div className="pill-tabs">
            {flags.map((f, idx) => (
              <button
                key={f.name}
                type="button"
                className={`pill-tab ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                {f.emoji} {f.name}
              </button>
            ))}
          </div>
          <div className="widget-caption">⭐ {flags[selectedIdx]?.info}</div>
        </div>
      );
    }

    case 'texas-timeline-1836': {
      const stops = [
        { title: '1. Gonzales (Oct 1835)', emoji: '🔔', desc: 'Texans stood up for their small town cannon with the famous "Come and Take It" flag!' },
        { title: '2. The Alamo (Feb–Mar 1836)', emoji: '🏛️', desc: 'For 13 days, ~200 defenders at San Antonio’s old stone mission held strong and inspired all of Texas.' },
        { title: '3. Independence Day (Mar 2, 1836)', emoji: '📜', desc: 'Leaders met at Washington-on-the-Brazos and signed the Texas Declaration of Independence!' },
        { title: '4. San Jacinto (Apr 21, 1836)', emoji: '⭐', desc: 'General Sam Houston’s army won a famous 18-minute victory shouting "Remember the Alamo!" — creating the Republic of Texas!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">🗺️ 1836 Texas Independence Trail — Tap Each Stop!</div>
          <div className="deck-stack">
            {stops.map((s, idx) => (
              <button
                key={s.title}
                type="button"
                className={`deck-btn ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                <span>{s.emoji}</span>
                <strong>{s.title}</strong>
              </button>
            ))}
          </div>
          <div className="widget-caption">🤠 {stops[selectedIdx]?.desc}</div>
        </div>
      );
    }

    case 'texas-vaquero-gear': {
      const gear = [
        { item: 'Wide-Brim Hat', emoji: '🤠', use: 'Shielded cowboys from blazing Texas sun and pouring prairie rain!' },
        { item: 'Bandana Scarf', emoji: '🧣', use: 'Pulled up over the nose to block dusty trail clouds kicked up by 2,000 Longhorns!' },
        { item: 'Lariat (Lasso)', emoji: '🪢', use: 'From the Spanish word "la reata" — braided rope vaqueros invented to gently catch stray calves!' },
        { item: 'Leather Chaps & Boots', emoji: '🥾', use: 'Protected riders’ legs from thorny mesquite brush and cactus spines!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">🤠 Vaquero & Cowboy Gear Locker — Tap to Inspect!</div>
          <div className="pill-tabs">
            {gear.map((g, idx) => (
              <button
                key={g.item}
                type="button"
                className={`pill-tab ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                {g.emoji} {g.item}
              </button>
            ))}
          </div>
          <div className="widget-caption">✨ {gear[selectedIdx]?.use}</div>
        </div>
      );
    }

    case 'texas-size-compare': {
      const items = [
        { label: 'Texas (268,596 sq mi)', pct: 100, color: '#b45309', emoji: '⭐', note: 'Second-largest U.S. state — bigger than the entire country of France!' },
        { label: 'France (213,011 sq mi)', pct: 79, color: '#2563eb', emoji: '🇫🇷', note: 'You could fit all of mainland France inside Texas with room to spare!' },
        { label: 'California (163,695 sq mi)', pct: 61, color: '#0d9488', emoji: '🌴', note: 'Driving across Texas east-to-west takes more than 12 hours non-stop!' },
        { label: 'Rhode Island (1,214 sq mi)', pct: 4, color: '#16a34a', emoji: '⚓', note: 'Over 220 Rhode Islands could fit inside the borders of Texas!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">📏 "Everything’s Bigger in Texas!" — Tap to Compare!</div>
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
          <div className="widget-caption">🤠 {items[selectedIdx]?.note}</div>
        </div>
      );
    }

    case 'texas-symbols-explorer': {
      const symbols = [
        { name: 'Bluebonnet (Flower)', emoji: '🪻', fact: 'Blankets Texas highways in bright blue-purple petals every spring!' },
        { name: 'Nine-Banded Armadillo', emoji: '🐾', fact: 'Texas’s small state mammal — wears flexible bony armor plates and can jump straight up when startled!' },
        { name: 'Northern Mockingbird', emoji: '🐦', fact: 'State bird of Texas — can copy over 200 different bird songs!' },
        { name: 'Houston Mission Control', emoji: '🛰️', fact: 'Neil Armstrong’s 1969 landing message began with "Houston"!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">⭐ Lone Star Treasure Box — Tap Each Symbol!</div>
          <div className="pill-tabs">
            {symbols.map((s, idx) => (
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
          <div className="widget-caption">✨ {symbols[selectedIdx]?.fact}</div>
        </div>
      );
    }

    case 'apollo-rocket-stages': {
      const stages = [
        { name: 'Stage 1 (Bottom • 5 F-1 Engines)', emoji: '🔥', info: 'Burned about 14 tons of fuel PER SECOND for about 2.5 minutes to lift 6.5 million pounds off Florida!' },
        { name: 'Stage 2 (Middle • 5 J-2 Engines)', emoji: '🚀', info: 'Took over once Stage 1 dropped away, pushing Apollo 11 almost into Earth orbit!' },
        { name: 'Stage 3 (Moon Slingshot)', emoji: '🌍', info: 'Fired twice — first to enter orbit, then a huge boost ("TLI") shooting them 24,000 mph toward the Moon!' },
        { name: 'Top Spacecraft (Columbia + Eagle)', emoji: '🛸', info: 'Only this tiny top cone & spider-legged lander actually flew all the way to the Moon!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">🚀 Saturn V Stage Separator — Tap Bottom to Top!</div>
          <div className="deck-stack">
            {stages.map((st, idx) => (
              <button
                key={st.name}
                type="button"
                className={`deck-btn ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                <span>{st.emoji}</span>
                <strong>{st.name}</strong>
              </button>
            ))}
          </div>
          <div className="widget-caption">✨ {stages[selectedIdx]?.info}</div>
        </div>
      );
    }

    case 'apollo-crew-roles': {
      const crew = [
        { name: 'Neil Armstrong', emoji: '👨‍🚀', role: 'Commander! Flew the Eagle lander safely past giant boulders and took the very first step on the Moon.' },
        { name: 'Buzz Aldrin', emoji: '🌕', role: 'Lunar Module Pilot! Second person to walk on the Moon — called the view "Magnificent desolation!"' },
        { name: 'Michael Collins', emoji: '🛰️', role: 'Command Module Pilot! Flew Columbia solo around the Moon so his teammates had a ride home!' },
        { name: 'Katherine Johnson & Margaret Hamilton', emoji: '💻', role: 'Brilliant NASA math & software pioneers whose orbital equations and crash-proof code saved the landing!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">🌟 Meet the Apollo 11 Dream Team — Tap Each Hero!</div>
          <div className="pill-tabs">
            {crew.map((c, idx) => (
              <button
                key={c.name}
                type="button"
                className={`pill-tab ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                {c.emoji} {c.name}
              </button>
            ))}
          </div>
          <div className="widget-caption">🚀 {crew[selectedIdx]?.role}</div>
        </div>
      );
    }

    case 'apollo-moon-distance': {
      const legs = [
        { step: 'Day 1: Liftoff (0 mi)', emoji: '🔥', note: 'Blasted off Kennedy Space Center, Florida at 9:32 AM on July 16, 1969!' },
        { step: 'Day 2–3: Deep Space (120,000 mi)', emoji: '🌌', note: 'Halfway to the Moon! Earth shrank to the size of a bright blue marble in the window.' },
        { step: 'Day 4: Lunar Orbit (238,900 mi)', emoji: '🌕', note: 'Entered Moon orbit! Eagle undocked from Columbia and fired its descent engine.' },
        { step: 'Touchdown! (<30s fuel left!)', emoji: '🦅', note: '"Houston, Tranquility Base here. The Eagle has landed!" — July 20, 1969!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">📡 238,900-Mile Flight Tracker — Tap Each Milestone!</div>
          <div className="pill-tabs">
            {legs.map((l, idx) => (
              <button
                key={l.step}
                type="button"
                className={`pill-tab ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                {l.emoji} {l.step}
              </button>
            ))}
          </div>
          <div className="widget-caption">🛰️ {legs[selectedIdx]?.note}</div>
        </div>
      );
    }

    case 'apollo-moon-weight': {
      const presets = [
        { label: '5-Year-Old (42 lbs)', earth: 42, jumpEarth: '1 foot', jumpMoon: '6 feet high!' },
        { label: '8-Year-Old (60 lbs)', earth: 60, jumpEarth: '1.5 feet', jumpMoon: '9 feet high!' },
        { label: 'Grown-Up (168 lbs)', earth: 168, jumpEarth: '1.5 feet', jumpMoon: '9 feet high!' },
        { label: 'Astronaut + Spacesuit (360 lbs)', earth: 360, jumpEarth: 'Barely hop!', jumpMoon: 'Feels like only 60 lbs!' },
      ];
      const pick = presets[selectedIdx] ?? presets[0];
      const moonLbs = Math.round(pick.earth / 6);
      return (
        <div className="widget-box">
          <div className="widget-title">⚖️ Moon Gravity Lab (1/6th Gravity!) — Tap to Test!</div>
          <div className="pill-tabs" style={{ marginBottom: 10 }}>
            {presets.map((p, idx) => (
              <button
                key={p.label}
                type="button"
                className={`pill-tab ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                {p.label}
              </button>
            ))}
          </div>
          <div className="widget-caption">
            🌕 On Earth: <strong>{pick.earth} lbs</strong> → On the Moon: only <strong>~{moonLbs} lbs!</strong> Jump height: <strong>{pick.jumpMoon}</strong>
          </div>
        </div>
      );
    }

    case 'apollo-splashdown-seq': {
      const steps = [
        { name: '1. Moon Liftoff', emoji: '🚀', info: 'Eagle’s top half blasted off the Moon and docked back with Michael Collins in Columbia!' },
        { name: '2. 5,000°F Heat Shield', emoji: '☄️', info: 'Slamming into Earth’s air at 25,000 mph glowed super hot — Columbia’s thick heat shield kept the crew cool inside!' },
        { name: '3. Three Giant Parachutes', emoji: '🪂', info: 'At 10,000 feet, three huge orange-and-white parachutes opened to slow the capsule to a gentle 20 mph!' },
        { name: '4. Pacific Splashdown!', emoji: '🌊', info: 'SPLASH! July 24, 1969 — Navy helicopters from USS Hornet lifted the three heroes safely aboard!' },
      ];
      return (
        <div className="widget-box">
          <div className="widget-title">🪂 Return-to-Earth Sequence — Tap Step 1 to 4!</div>
          <div className="deck-stack">
            {steps.map((s, idx) => (
              <button
                key={s.name}
                type="button"
                className={`deck-btn ${selectedIdx === idx ? 'active' : ''}`}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                <span>{s.emoji}</span>
                <strong>{s.name}</strong>
              </button>
            ))}
          </div>
          <div className="widget-caption">✨ {steps[selectedIdx]?.info}</div>
        </div>
      );
    }

    default: {
      const deck = WIDGET_DECKS[widgetId as DeckWidgetId];
      if (!deck) return null;
      const active = deck.items[selectedIdx] ?? deck.items[0];
      const isPills = deck.layout === 'pills';
      return (
        <div className="widget-box">
          <div className="widget-title">{deck.title}</div>
          <div className={isPills ? 'pill-tabs' : 'deck-stack'}>
            {deck.items.map((item, idx) => (
              <button
                key={item.label}
                type="button"
                className={`${isPills ? 'pill-tab' : 'deck-btn'} ${selectedIdx === idx ? 'active' : ''}`}
                aria-pressed={selectedIdx === idx}
                onClick={() => {
                  playTap(soundEnabled);
                  setSelectedIdx(idx);
                }}
              >
                {isPills ? (
                  <>
                    {item.emoji} {item.label}
                  </>
                ) : (
                  <>
                    <span>{item.emoji}</span>
                    <strong>{item.label}</strong>
                  </>
                )}
              </button>
            ))}
          </div>
          <div className="widget-caption" aria-live="polite">
            ✨ {isAge5 ? active?.infoAge5 : active?.infoAge8}
          </div>
        </div>
      );
    }
  }
}
