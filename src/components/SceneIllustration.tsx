import type { IllustrationId } from '../types/history';

interface SceneIllustrationProps {
  id: IllustrationId;
  animate?: boolean;
  className?: string;
}

export function SceneIllustration({
  id,
  animate = true,
  className = '',
}: SceneIllustrationProps) {
  const animClass = animate ? 'scene-anim-active' : '';

  switch (id) {
    case 'titanic-shipyard':
      return (
        <svg viewBox="0 0 640 340" className={`scene-svg ${animClass} ${className}`} role="img" aria-label="RMS Titanic sailing with four funnels">
          <defs>
            <linearGradient id="skyShip" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#bae6fd" />
            </linearGradient>
            <linearGradient id="seaShip" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0284c7" />
              <stop offset="100%" stopColor="#0f3d75" />
            </linearGradient>
          </defs>
          <rect width="640" height="235" fill="url(#skyShip)" />
          <circle cx="545" cy="70" r="34" fill="#fde047" />
          <g className="anim-float-slow">
            <ellipse cx="120" cy="72" rx="45" ry="18" fill="#ffffff" opacity="0.9" />
            <ellipse cx="155" cy="68" rx="34" ry="15" fill="#ffffff" opacity="0.9" />
            <ellipse cx="380" cy="54" rx="50" ry="16" fill="#ffffff" opacity="0.85" />
          </g>
          {/* Smoke puffs from first 3 funnels only */}
          <g className="anim-smoke">
            <circle cx="242" cy="74" r="14" fill="#e2e8f0" opacity="0.85" />
            <circle cx="222" cy="58" r="18" fill="#cbd5e1" opacity="0.65" />
            <circle cx="302" cy="74" r="14" fill="#e2e8f0" opacity="0.85" />
            <circle cx="282" cy="56" r="18" fill="#cbd5e1" opacity="0.65" />
            <circle cx="362" cy="74" r="14" fill="#e2e8f0" opacity="0.85" />
            <circle cx="342" cy="58" r="17" fill="#cbd5e1" opacity="0.6" />
          </g>
          {/* Ship group */}
          <g className="anim-bob">
            {/* 4 Funnels */}
            {[242, 302, 362, 422].map((x, idx) => (
              <g key={x}>
                <rect x={x - 14} y="90" width="28" height="58" rx="3" fill="#f59e0b" />
                <rect x={x - 14} y="90" width="28" height="14" rx="2" fill="#1e293b" />
                {idx === 3 && (
                  <text x={x} y="130" textAnchor="middle" fontSize="11" fontWeight="bold" fill="#78350f">
                    AIR
                  </text>
                )}
              </g>
            ))}
            {/* Masts */}
            <line x1="168" y1="68" x2="168" y2="170" stroke="#78350f" strokeWidth="5" />
            <line x1="485" y1="78" x2="485" y2="170" stroke="#78350f" strokeWidth="5" />
            {/* White Superstructure */}
            <rect x="178" y="146" width="290" height="32" rx="6" fill="#f8fafc" />
            {/* Portholes */}
            {[200, 230, 260, 290, 320, 350, 380, 410, 440].map((px) => (
              <circle key={px} cx={px} cy="162" r="5" fill="#38bdf8" />
            ))}
            {/* Hull */}
            <path d="M95 176 L545 176 L515 245 L130 245 Z" fill="#0f172a" />
            <path d="M120 226 L525 226 L515 245 L130 245 Z" fill="#dc2626" />
            <line x1="108" y1="184" x2="538" y2="184" stroke="#facc15" strokeWidth="3" />
          </g>
          {/* Ocean Waves */}
          <rect y="232" width="640" height="108" fill="url(#seaShip)" />
          <path className="anim-wave" d="M-20 242 Q 40 228 100 242 T 220 242 T 340 242 T 460 242 T 580 242 T 700 242 L 700 265 L -20 265 Z" fill="#0ea5e9" opacity="0.7" />
          <path d="M0 268 Q 60 255 120 268 T 240 268 T 360 268 T 480 268 T 600 268 T 720 268 L 720 340 L 0 340 Z" fill="#0369a1" opacity="0.55" />
        </svg>
      );

    case 'titanic-palace':
      return (
        <svg viewBox="0 0 640 340" className={`scene-svg ${animClass} ${className}`} role="img" aria-label="Inside the grand rooms of Titanic">
          <defs>
            <linearGradient id="palaceWall" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#fef3c7" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <rect width="640" height="340" fill="url(#palaceWall)" />
          {/* Glass Dome */}
          <path d="M190 110 A130 95 0 0 1 450 110 Z" fill="#7dd3fc" stroke="#b45309" strokeWidth="8" />
          <line x1="320" y1="15" x2="320" y2="110" stroke="#b45309" strokeWidth="4" />
          <path d="M235 110 A85 75 0 0 1 405 110" fill="none" stroke="#b45309" strokeWidth="4" />
          {/* Chandelier */}
          <g className="anim-pulse-glow">
            <line x1="320" y1="50" x2="320" y2="118" stroke="#92400e" strokeWidth="4" />
            <ellipse cx="320" cy="128" rx="44" ry="14" fill="#fde047" stroke="#b45309" strokeWidth="3" />
            <circle cx="290" cy="126" r="6" fill="#fffbeb" />
            <circle cx="320" cy="130" r="7" fill="#fffbeb" />
            <circle cx="350" cy="126" r="6" fill="#fffbeb" />
          </g>
          {/* Wood paneling & Clock */}
          <rect x="70" y="130" width="500" height="190" rx="12" fill="#92400e" />
          <rect x="95" y="150" width="450" height="150" rx="8" fill="#b45309" />
          <circle cx="320" cy="192" r="28" fill="#fef3c7" stroke="#f59e0b" strokeWidth="6" />
          <line x1="320" y1="192" x2="320" y2="174" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          <line x1="320" y1="192" x2="334" y2="196" stroke="#1e293b" strokeWidth="3" strokeLinecap="round" />
          {/* Grand Staircase */}
          <polygon points="150,320 265,230 375,230 490,320" fill="#dc2626" />
          {[0, 1, 2, 3, 4].map((step) => (
            <rect
              key={step}
              x={160 + step * 18}
              y={305 - step * 16}
              width={320 - step * 36}
              height="10"
              rx="3"
              fill="#fef3c7"
              opacity="0.85"
            />
          ))}
          {/* Morse Radio Badge */}
          <g className="anim-float-slow">
            <rect x="470" y="34" width="142" height="58" rx="14" fill="#0f172a" stroke="#38bdf8" strokeWidth="3" />
            <text x="541" y="58" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#38bdf8">
              MORSE RADIO
            </text>
            <text x="541" y="79" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#fde047">
              • • •  — — —  • • •
            </text>
          </g>
        </svg>
      );

    case 'titanic-iceberg':
      return (
        <svg viewBox="0 0 640 340" className={`scene-svg ${animClass} ${className}`} role="img" aria-label="Starry night with iceberg mostly hidden underwater">
          <defs>
            <linearGradient id="nightSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#020617" />
              <stop offset="100%" stopColor="#0f172a" />
            </linearGradient>
            <linearGradient id="deepWater" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0369a1" />
              <stop offset="100%" stopColor="#082f49" />
            </linearGradient>
          </defs>
          <rect width="640" height="190" fill="url(#nightSky)" />
          <rect y="190" width="640" height="150" fill="url(#deepWater)" />
          {/* Stars */}
          {[
            [70, 45], [135, 80], [210, 35], [295, 65], [380, 40], [490, 75], [575, 42], [605, 105],
          ].map(([cx, cy], idx) => (
            <circle key={idx} cx={cx} cy={cy} r={idx % 2 === 0 ? 3 : 2} fill="#fde047" className="anim-pulse-glow" />
          ))}
          {/* Iceberg underwater 90% */}
          <polygon points="390,190 585,190 555,275 485,326 395,290 365,225" fill="#7dd3fc" opacity="0.55" />
          <polygon points="435,190 545,190 520,285 450,310" fill="#bae6fd" opacity="0.4" />
          {/* Iceberg tip above water */}
          <polygon points="420,190 465,86 510,122 535,96 575,190" fill="#e0f2fe" />
          <polygon points="465,86 502,190 420,190" fill="#ffffff" />
          {/* Ship Bow */}
          <g className="anim-bob">
            <rect x="115" y="132" width="120" height="24" rx="4" fill="#f8fafc" />
            <rect x="155" y="90" width="22" height="42" fill="#f59e0b" />
            <rect x="155" y="90" width="22" height="10" fill="#1e293b" />
            <line x1="215" y1="68" x2="215" y2="132" stroke="#94a3b8" strokeWidth="4" />
            {/* Crow's Nest */}
            <rect x="205" y="84" width="20" height="14" rx="3" fill="#b45309" />
            <path d="M55 154 L270 154 L245 202 L70 202 Z" fill="#0f172a" />
          </g>
          {/* Waterline */}
          <line x1="0" y1="190" x2="640" y2="190" stroke="#38bdf8" strokeWidth="4" strokeDasharray="10 6" />
          <rect x="415" y="242" width="165" height="32" rx="10" fill="#0f172a" opacity="0.78" />
          <text x="498" y="263" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#e0f2fe">
            90% HIDDEN ICE!
          </text>
        </svg>
      );

    case 'titanic-rescue':
      return (
        <svg viewBox="0 0 640 340" className={`scene-svg ${animClass} ${className}`} role="img" aria-label="RMS Carpathia arriving at sunrise to rescue lifeboats">
          <defs>
            <linearGradient id="dawnSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#312e81" />
              <stop offset="55%" stopColor="#db2777" />
              <stop offset="100%" stopColor="#fdba74" />
            </linearGradient>
          </defs>
          <rect width="640" height="225" fill="url(#dawnSky)" />
          <circle cx="520" cy="215" r="55" fill="#fde047" opacity="0.9" />
          {/* Rescue ship Carpathia */}
          <g className="anim-bob">
            <rect x="355" y="135" width="22" height="45" fill="#dc2626" />
            <rect x="355" y="135" width="22" height="10" fill="#0f172a" />
            <rect x="315" y="168" width="120" height="22" rx="4" fill="#f8fafc" />
            <path d="M295 190 L460 190 L442 225 L312 225 Z" fill="#1e293b" />
          </g>
          {/* SOS Sparkle */}
          <g className="anim-pulse-glow">
            <circle cx="155" cy="70" r="8" fill="#ffffff" />
            <line x1="155" y1="48" x2="155" y2="92" stroke="#fde047" strokeWidth="3" />
            <line x1="133" y1="70" x2="177" y2="70" stroke="#fde047" strokeWidth="3" />
            <text x="155" y="114" textAnchor="middle" fontSize="16" fontWeight="bold" fill="#fef08a">
              SOS RESCUE!
            </text>
          </g>
          {/* Ocean */}
          <rect y="220" width="640" height="120" fill="#0369a1" />
          {/* Lifeboats */}
          <g className="anim-bob">
            <path d="M90 250 L200 250 L184 278 L106 278 Z" fill="#fef3c7" stroke="#92400e" strokeWidth="3" />
            <circle cx="126" cy="242" r="8" fill="#fb7185" />
            <circle cx="150" cy="242" r="8" fill="#38bdf8" />
            <circle cx="172" cy="242" r="8" fill="#fde047" />
          </g>
          <path className="anim-wave" d="M-20 278 Q 40 264 100 278 T 220 278 T 340 278 T 460 278 T 580 278 T 700 278 L 700 340 L -20 340 Z" fill="#0284c7" opacity="0.65" />
        </svg>
      );

    case 'titanic-wreck':
      return (
        <svg viewBox="0 0 640 340" className={`scene-svg ${animClass} ${className}`} role="img" aria-label="Deep sea robot submarine shining a light on Titanic on the ocean floor">
          <defs>
            <linearGradient id="abyss" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#082f49" />
              <stop offset="100%" stopColor="#020617" />
            </linearGradient>
          </defs>
          <rect width="640" height="340" fill="url(#abyss)" />
          {/* Sandy Ocean Floor */}
          <path d="M0 275 Q 180 258 360 276 T 640 268 L 640 340 L 0 340 Z" fill="#1e293b" />
          {/* Sunken Bow */}
          <path d="M275 215 L520 232 L505 292 L310 292 Z" fill="#475569" stroke="#334155" strokeWidth="4" />
          <line x1="290" y1="216" x2="515" y2="232" stroke="#94a3b8" strokeWidth="4" strokeDasharray="8 6" />
          {/* Submersible Searchlight Cone */}
          <polygon points="185,125 460,215 340,290" fill="#fde047" opacity="0.24" className="anim-pulse-glow" />
          {/* Submersible Robot */}
          <g className="anim-float-slow">
            <rect x="95" y="92" width="96" height="46" rx="22" fill="#facc15" stroke="#ca8a04" strokeWidth="4" />
            <circle cx="164" cy="115" r="13" fill="#7dd3fc" stroke="#0284c7" strokeWidth="3" />
            <rect x="80" y="106" width="18" height="18" rx="4" fill="#ef4444" />
            <text x="140" y="80" textAnchor="middle" fontSize="13" fontWeight="bold" fill="#fde047">
              1985: ARGO ROBOT
            </text>
          </g>
          {/* Little fish */}
          <ellipse cx="520" cy="120" rx="14" ry="8" fill="#38bdf8" />
          <polygon points="534,120 546,112 546,128" fill="#38bdf8" />
        </svg>
      );

    case 'egypt-nile':
      return (
        <svg viewBox="0 0 640 340" className={`scene-svg ${animClass} ${className}`} role="img" aria-label="Nile River flowing past green farms and papyrus boats in Egypt">
          <defs>
            <linearGradient id="egyptSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#0ea5e9" />
              <stop offset="100%" stopColor="#fef08a" />
            </linearGradient>
          </defs>
          <rect width="640" height="200" fill="url(#egyptSky)" />
          <circle cx="520" cy="75" r="38" fill="#f59e0b" className="anim-pulse-glow" />
          {/* Desert hills */}
          <path d="M0 190 Q 140 130 290 190 T 640 175 L 640 240 L 0 240 Z" fill="#fbbf24" />
          {/* Green riverbanks */}
          <rect y="196" width="640" height="30" fill="#22c55e" />
          {/* Nile River */}
          <rect y="220" width="640" height="120" fill="#0284c7" />
          <path className="anim-wave" d="M-20 250 Q 40 238 100 250 T 220 250 T 340 250 T 460 250 T 580 250 T 700 250 L 700 272 L -20 272 Z" fill="#38bdf8" opacity="0.55" />
          {/* Palm trees */}
          {[95, 535].map((tx) => (
            <g key={tx}>
              <rect x={tx - 6} y="145" width="12" height="62" rx="4" fill="#92400e" />
              <ellipse cx={tx - 20} cy="142" rx="24" ry="8" fill="#16a34a" transform={`rotate(-20 ${tx - 20} 142)`} />
              <ellipse cx={tx + 20} cy="142" rx="24" ry="8" fill="#16a34a" transform={`rotate(20 ${tx + 20} 142)`} />
              <ellipse cx={tx} cy="134" rx="10" ry="22" fill="#22c55e" />
            </g>
          ))}
          {/* Papyrus boat */}
          <g className="anim-bob">
            <path d="M235 236 Q 320 282 405 236 L 385 262 Q 320 288 255 262 Z" fill="#d97706" stroke="#78350f" strokeWidth="3" />
            <line x1="320" y1="168" x2="320" y2="255" stroke="#78350f" strokeWidth="4" />
            <polygon points="324,174 390,224 324,232" fill="#fffbeb" />
          </g>
        </svg>
      );

    case 'egypt-pharaoh':
      return (
        <svg viewBox="0 0 640 340" className={`scene-svg ${animClass} ${className}`} role="img" aria-label="Golden Pharaoh mask of King Tut with royal stripes">
          <defs>
            <linearGradient id="royalBg" x1="0" y1="0" x2="1" y2="1">
              <stop offset="0%" stopColor="#1e1b4b" />
              <stop offset="100%" stopColor="#312e81" />
            </linearGradient>
          </defs>
          <rect width="640" height="340" fill="url(#royalBg)" />
          {/* Sparkles */}
          {[[110, 75], [530, 80], [140, 265], [500, 255]].map(([x, y], idx) => (
            <circle key={idx} cx={x} cy={y} r="6" fill="#fde047" className="anim-pulse-glow" />
          ))}
          {/* Nemes Headdress */}
          <path d="M210 275 L235 120 Q 320 55 405 120 L430 275 Z" fill="#eab308" stroke="#1d4ed8" strokeWidth="8" />
          {[140, 170, 200, 230].map((y) => (
            <line key={y} x1="224" y1={y} x2="416" y2={y} stroke="#1d4ed8" strokeWidth="7" opacity="0.85" />
          ))}
          {/* Golden Face */}
          <ellipse cx="320" cy="175" rx="58" ry="70" fill="#facc15" stroke="#b45309" strokeWidth="4" />
          {/* Eyes */}
          <ellipse cx="297" cy="164" rx="11" ry="6" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <circle cx="297" cy="164" r="4" fill="#0f172a" />
          <ellipse cx="343" cy="164" rx="11" ry="6" fill="#ffffff" stroke="#0f172a" strokeWidth="3" />
          <circle cx="343" cy="164" r="4" fill="#0f172a" />
          {/* Smile & Royal Beard */}
          <path d="M304 205 Q 320 218 336 205" fill="none" stroke="#78350f" strokeWidth="4" strokeLinecap="round" />
          <rect x="311" y="236" width="18" height="44" rx="6" fill="#1d4ed8" stroke="#fde047" strokeWidth="3" />
          {/* Crown Cobra & Vulture */}
          <circle cx="320" cy="100" r="14" fill="#ef4444" stroke="#fde047" strokeWidth="4" />
          {/* Collar */}
          <path d="M232 275 Q 320 322 408 275 L392 318 Q 320 342 248 318 Z" fill="#0ea5e9" stroke="#fde047" strokeWidth="5" />
        </svg>
      );

    case 'egypt-pyramids':
      return (
        <svg viewBox="0 0 640 340" className={`scene-svg ${animClass} ${className}`} role="img" aria-label="Great Pyramids of Giza and the Sphinx under a golden sun">
          <defs>
            <linearGradient id="pyrSky" x1="0" y1="0" x2="0" y2="1">
              <stop offset="0%" stopColor="#38bdf8" />
              <stop offset="100%" stopColor="#fde68a" />
            </linearGradient>
          </defs>
          <rect width="640" height="245" fill="url(#pyrSky)" />
          <circle cx="110" cy="82" r="40" fill="#fde047" className="anim-pulse-glow" />
          {/* Back Pyramid */}
          <polygon points="340,245 485,82 615,245" fill="#d97706" />
          <polygon points="485,82 540,245 615,245" fill="#b45309" />
          {/* Great Pyramid */}
          <polygon points="105,255 290,55 465,255" fill="#f59e0b" />
          <polygon points="290,55 375,255 465,255" fill="#d97706" />
          {/* Golden Capstone */}
          <polygon points="262,85 290,55 316,85" fill="#fef08a" />
          {/* Desert Sand */}
          <path d="M0 242 Q 200 225 410 245 T 640 238 L 640 340 L 0 340 Z" fill="#fcd34d" />
          {/* Great Sphinx silhouette */}
          <g transform="translate(415,212)">
            <rect x="20" y="42" width="120" height="36" rx="14" fill="#d97706" />
            <rect x="0" y="62" width="52" height="16" rx="6" fill="#b45309" />
            <circle cx="48" cy="30" r="22" fill="#f59e0b" />
            <polygon points="26,22 48,4 70,22 62,48 34,48" fill="#b45309" />
            <circle cx="48" cy="28" r="14" fill="#fbbf24" />
          </g>
        </svg>
      );

    case 'egypt-mummies':
      return (
        <svg viewBox="0 0 640 340" className={`scene-svg ${animClass} ${className}`} role="img" aria-label="Decorated Egyptian sarcophagus and a sacred Egyptian cat">
          <rect width="640" height="340" fill="#451a03" />
          {/* Temple Pillars */}
          <rect x="40" y="20" width="56" height="300" fill="#78350f" />
          <rect x="544" y="20" width="56" height="300" fill="#78350f" />
          {/* Sarcophagus */}
          <path d="M180 65 Q 230 35 280 65 L300 295 L160 295 Z" fill="#eab308" stroke="#38bdf8" strokeWidth="6" />
          {[140, 175, 210, 245].map((y) => (
            <line key={y} x1="172" y1={y} x2="288" y2={y} stroke="#1d4ed8" strokeWidth="8" />
          ))}
          <circle cx="230" cy="96" r="26" fill="#fde047" stroke="#0f172a" strokeWidth="3" />
          {/* Sacred Egyptian Cat */}
          <g className="anim-bob" transform="translate(385,118)">
            <ellipse cx="70" cy="128" rx="34" ry="54" fill="#1e293b" />
            <circle cx="70" cy="58" r="28" fill="#1e293b" />
            <polygon points="46,42 52,12 68,36" fill="#1e293b" />
            <polygon points="72,36 88,12 94,42" fill="#1e293b" />
            <circle cx="60" cy="56" r="5" fill="#fde047" />
            <circle cx="80" cy="56" r="5" fill="#fde047" />
            {/* Gold Collar */}
            <path d="M48 82 Q 70 96 92 82" fill="none" stroke="#facc15" strokeWidth="8" strokeLinecap="round" />
            <circle cx="70" cy="92" r="7" fill="#38bdf8" />
            {/* Tail */}
            <path d="M98 160 Q 138 140 125 96" fill="none" stroke="#1e293b" strokeWidth="12" strokeLinecap="round" />
          </g>
        </svg>
      );

    case 'egypt-hieroglyphs':
      return (
        <svg viewBox="0 0 640 340" className={`scene-svg ${animClass} ${className}`} role="img" aria-label="Glowing Egyptian hieroglyphics and the Rosetta Stone">
          <rect width="640" height="340" fill="#fef3c7" />
          {/* Papyrus Scroll */}
          <rect x="65" y="42" width="510" height="256" rx="18" fill="#fde68a" stroke="#b45309" strokeWidth="6" />
          {/* Cartouche Oval */}
          <rect x="115" y="82" width="410" height="110" rx="52" fill="#fffbeb" stroke="#d97706" strokeWidth="7" />
          {/* Hieroglyph Symbols */}
          <g className="anim-pulse-glow">
            {/* Eye of Horus */}
            <ellipse cx="195" cy="136" rx="28" ry="15" fill="#ffffff" stroke="#0f172a" strokeWidth="4" />
            <circle cx="195" cy="136" r="8" fill="#0284c7" />
            {/* Ankh */}
            <circle cx="285" cy="118" r="14" fill="none" stroke="#b45309" strokeWidth="6" />
            <line x1="285" y1="132" x2="285" y2="168" stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
            <line x1="265" y1="145" x2="305" y2="145" stroke="#b45309" strokeWidth="6" strokeLinecap="round" />
            {/* Sun Disk */}
            <circle cx="372" cy="136" r="20" fill="#f59e0b" />
            <circle cx="372" cy="136" r="8" fill="#fef08a" />
            {/* Wavy Water */}
            <path d="M425 126 Q 440 116 455 126 T 485 126" fill="none" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
            <path d="M425 148 Q 440 138 455 148 T 485 148" fill="none" stroke="#0284c7" strokeWidth="6" strokeLinecap="round" />
          </g>
          {/* Rosetta Stone Banner */}
          <rect x="145" y="216" width="350" height="52" rx="12" fill="#334155" />
          <text x="320" y="248" textAnchor="middle" fontSize="18" fontWeight="bold" fill="#fde047">
            ROSETTA STONE: CODE CRACKED!
          </text>
        </svg>
      );
  }
}
