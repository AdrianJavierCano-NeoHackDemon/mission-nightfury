import React, { useState } from 'react';
import { playDragonPurr } from '../../utils/soundEngine.js';

const DRAGON_QUIPS = [
  '¡Grrr-purr! ¡Sos genial, jinete! 💚',
  '¡Dame un pescadito y volamos! 🐟',
  '¡Fuego de plasma recargado! 💜⚡',
  '¡Nadie vuela más rápido que nosotros!',
  '¡Choca esos cinco con mi aleta! 🐉',
  '¡Cada cuenta te hace más fuerte! ⭐',
];

/**
 * Ilustración SVG animada e interactiva estilo Chimuelo (Furia Nocturna)
 * - Aleteo suave (rápido al festejar)
 * - Parpadeo natural de ojos verde esmeralda
 * - Meneo de la aleta caudal roja y movimiento de orejitas
 * - Clic/toque interactivo: salta feliz, lanza chispas de plasma y dice una frase motivadora
 */
export default function ToothlessAvatar({
  mood = 'happy',
  size = 112,
  className = '',
  interactive = true,
}) {
  const [jumping, setJumping] = useState(false);
  const [quip, setQuip] = useState('');

  const isCelebrating = mood === 'celebrating' || jumping;
  const isThinking = mood === 'thinking' && !jumping;
  const isEncouraging = mood === 'encouraging' && !jumping;

  const handlePetDragon = () => {
    if (!interactive) return;
    playDragonPurr();
    setJumping(true);
    const randomQuip = DRAGON_QUIPS[Math.floor(Math.random() * DRAGON_QUIPS.length)];
    setQuip(randomQuip);
    setTimeout(() => setJumping(false), 700);
    setTimeout(() => setQuip(''), 2400);
  };

  return (
    <div
      className={`relative inline-flex items-center justify-center select-none ${
        interactive ? 'cursor-pointer group' : ''
      } ${className}`}
      onClick={handlePetDragon}
      title={interactive ? '¡Tocá a Chimuelo para saludarlo!' : undefined}
    >
      {/* Globito divertido al tocar a Chimuelo */}
      {quip && (
        <div className="absolute -top-11 left-1/2 -translate-x-1/2 z-20 whitespace-nowrap px-3.5 py-1.5 rounded-2xl bg-slate-900 text-emerald-200 border-2 border-emerald-400 text-xs sm:text-sm font-extrabold shadow-xl animate-pop pointer-events-none">
          {quip}
          <span className="absolute -bottom-1.5 left-1/2 -translate-x-1/2 w-3 h-3 bg-slate-900 border-r-2 border-b-2 border-emerald-400 rotate-45" />
        </div>
      )}

      <svg
        width={size}
        height={size}
        viewBox="0 0 180 180"
        fill="none"
        xmlns="http://www.w3.org/2000/svg"
        className={`overflow-visible transition-transform duration-200 ${
          interactive ? 'group-hover:scale-105' : ''
        } ${jumping ? 'toothless-jump' : ''}`}
        role="img"
        aria-label="Chimuelo, tu dragón guía"
      >
        <defs>
          <radialGradient id="plasmaAura" cx="50%" cy="50%" r="50%">
            <stop offset="0%" stopColor={isCelebrating ? '#34D399' : '#8B5CF6'} stopOpacity={isCelebrating ? '0.62' : '0.45'} />
            <stop offset="60%" stopColor={isCelebrating ? '#2DD4BF' : '#6366F1'} stopOpacity="0.18" />
            <stop offset="100%" stopColor="#8B5CF6" stopOpacity="0" />
          </radialGradient>
          <linearGradient id="dragonSkin" x1="35" y1="25" x2="145" y2="155" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#2A2F45" />
            <stop offset="55%" stopColor="#171A29" />
            <stop offset="100%" stopColor="#0E101B" />
          </linearGradient>
          <linearGradient id="wingSkin" x1="20" y1="90" x2="160" y2="150" gradientUnits="userSpaceOnUse">
            <stop offset="0%" stopColor="#252A40" />
            <stop offset="100%" stopColor="#111320" />
          </linearGradient>
          <radialGradient id="emeraldEye" cx="45%" cy="42%" r="55%">
            <stop offset="0%" stopColor="#A7F3D0" />
            <stop offset="45%" stopColor="#10B981" />
            <stop offset="100%" stopColor="#047857" />
          </radialGradient>
        </defs>

        {/* Halo de plasma vibrante */}
        <circle cx="90" cy="95" r="78" fill="url(#plasmaAura)" />

        {/* Destellos de festejo y chispas de plasma */}
        {isCelebrating && (
          <g>
            <path
              className="toothless-sparkle"
              d="M22 36 L26 24 L30 36 L42 40 L30 44 L26 56 L22 44 L10 40 Z"
              fill="#FBBF24"
            />
            <path
              className="toothless-sparkle"
              style={{ animationDelay: '0.35s' }}
              d="M148 32 L151 22 L154 32 L164 35 L154 38 L151 48 L148 38 L138 35 Z"
              fill="#2DD4BF"
            />
            <circle cx="42" cy="20" r="4.5" fill="#C084FC" className="toothless-sparkle" />
            <circle cx="138" cy="18" r="4" fill="#FBBF24" className="toothless-sparkle" />
            <circle cx="20" cy="112" r="3.5" fill="#34D399" className="toothless-sparkle" />
            <circle cx="164" cy="108" r="3.5" fill="#A78BFA" className="toothless-sparkle" />
          </g>
        )}

        {isThinking && (
          <g>
            <circle cx="145" cy="40" r="5" fill="#A78BFA" opacity="0.9" className="star-twinkle" />
            <circle cx="157" cy="26" r="8" fill="#C4B5FD" opacity="0.95" />
            <text x="153" y="30" fontSize="11" fontWeight="900" fill="#1E1B4B">?</text>
          </g>
        )}

        {/* Alitas con aleteo animado */}
        <g className={isCelebrating ? 'toothless-wing-fast-l' : 'toothless-wing-l'}>
          <path
            d={
              isCelebrating
                ? 'M46 112 C8 84, 10 52, 36 68 C26 84, 34 98, 48 128 Z'
                : 'M46 116 C16 100, 14 76, 38 86 C30 98, 36 110, 50 132 Z'
            }
            fill="url(#wingSkin)"
            stroke="#3B4363"
            strokeWidth="2.2"
          />
        </g>
        <g className={isCelebrating ? 'toothless-wing-fast-r' : 'toothless-wing-r'}>
          <path
            d={
              isCelebrating
                ? 'M134 112 C172 84, 170 52, 144 68 C154 84, 146 98, 132 128 Z'
                : 'M134 116 C164 100, 166 76, 142 86 C150 98, 144 110, 130 132 Z'
            }
            fill="url(#wingSkin)"
            stroke="#3B4363"
            strokeWidth="2.2"
          />
        </g>

        {/* Aleta caudal roja con meneo simpático */}
        <g className="toothless-tail">
          <path
            d="M124 140 C145 142, 160 130, 164 118 C168 134, 158 153, 132 153 Z"
            fill="#DC2626"
            stroke="#991B1B"
            strokeWidth="2"
          />
          <path d="M138 145 L155 133" stroke="#FCA5A5" strokeWidth="1.6" strokeLinecap="round" opacity="0.75" />
        </g>

        {/* Cuerpo tierno */}
        <ellipse cx="90" cy="140" rx="34" ry="26" fill="url(#dragonSkin)" stroke="#333A54" strokeWidth="2" />
        <path d="M74 138 Q90 144 106 138" stroke="#3B4363" strokeWidth="2" strokeLinecap="round" opacity="0.6" />
        <path d="M78 148 Q90 153 102 148" stroke="#3B4363" strokeWidth="2" strokeLinecap="round" opacity="0.5" />

        {/* Patitas */}
        <ellipse cx="68" cy="158" rx="11" ry="8" fill="#181C2C" stroke="#333A54" strokeWidth="2" />
        <ellipse cx="112" cy="158" rx="11" ry="8" fill="#181C2C" stroke="#333A54" strokeWidth="2" />

        {/* Orejitas principales con movimiento sutil */}
        <g className="toothless-ear-l">
          <path
            d="M52 60 C34 24, 48 15, 68 44 Z"
            fill="url(#dragonSkin)"
            stroke="#3B4363"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>
        <g className="toothless-ear-r">
          <path
            d="M128 60 C146 24, 132 15, 112 44 Z"
            fill="url(#dragonSkin)"
            stroke="#3B4363"
            strokeWidth="2.5"
            strokeLinejoin="round"
          />
        </g>

        {/* Aletitas laterales */}
        <path d="M40 82 C20 74, 20 88, 38 96 Z" fill="#1D2236" stroke="#3B4363" strokeWidth="2" />
        <path d="M140 82 C160 74, 160 88, 142 96 Z" fill="#1D2236" stroke="#3B4363" strokeWidth="2" />
        <path d="M44 98 C28 96, 30 107, 46 108 Z" fill="#1D2236" stroke="#3B4363" strokeWidth="1.8" />
        <path d="M136 98 C152 96, 150 107, 134 108 Z" fill="#1D2236" stroke="#3B4363" strokeWidth="1.8" />

        {/* Cabeza */}
        <path
          d="M42 86 C42 54, 62 42, 90 42 C118 42, 138 54, 138 86 C138 114, 118 128, 90 128 C62 128, 42 114, 42 86 Z"
          fill="url(#dragonSkin)"
          stroke="#3B4363"
          strokeWidth="2.5"
        />

        {/* Escamas de la frente */}
        <ellipse cx="90" cy="54" rx="8" ry="3.5" fill="#2E3552" opacity="0.7" />
        <ellipse cx="76" cy="58" rx="5" ry="2.5" fill="#2E3552" opacity="0.55" />
        <ellipse cx="104" cy="58" rx="5" ry="2.5" fill="#2E3552" opacity="0.55" />

        {/* Ojos verde esmeralda (con parpadeo vivo) */}
        {isCelebrating ? (
          <g>
            <path d="M56 88 Q68 72 80 88" stroke="#34D399" strokeWidth="5.5" strokeLinecap="round" fill="none" />
            <path d="M100 88 Q112 72 124 88" stroke="#34D399" strokeWidth="5.5" strokeLinecap="round" fill="none" />
            {/* Mejillitas tiernas al festejar */}
            <ellipse cx="55" cy="99" rx="6" ry="3.5" fill="#F472B6" opacity="0.45" />
            <ellipse cx="125" cy="99" rx="6" ry="3.5" fill="#F472B6" opacity="0.45" />
          </g>
        ) : (
          <g className="toothless-eyes">
            <ellipse cx="68" cy="86" rx="15" ry="16" fill="url(#emeraldEye)" stroke="#064E3B" strokeWidth="1.8" />
            <ellipse
              cx={isThinking ? 71 : 69}
              cy={isThinking ? 82 : 86}
              rx={isEncouraging ? 10 : 8.5}
              ry={isEncouraging ? 12 : 10.5}
              fill="#090D16"
            />
            <circle cx="63" cy="79" r="4.2" fill="#FFFFFF" />
            <circle cx="74" cy="92" r="2.1" fill="#FFFFFF" opacity="0.85" />

            <ellipse cx="112" cy="86" rx="15" ry="16" fill="url(#emeraldEye)" stroke="#064E3B" strokeWidth="1.8" />
            <ellipse
              cx={isThinking ? 115 : 111}
              cy={isThinking ? 82 : 86}
              rx={isEncouraging ? 10 : 8.5}
              ry={isEncouraging ? 12 : 10.5}
              fill="#090D16"
            />
            <circle cx="107" cy="79" r="4.2" fill="#FFFFFF" />
            <circle cx="118" cy="92" r="2.1" fill="#FFFFFF" opacity="0.85" />

            {isThinking && (
              <path d="M98 66 Q112 61 126 69" stroke="#64748B" strokeWidth="3" strokeLinecap="round" />
            )}
          </g>
        )}

        {/* Naricitas */}
        <circle cx="84" cy="103" r="2" fill="#475569" />
        <circle cx="96" cy="103" r="2" fill="#475569" />

        {/* Boca */}
        {isCelebrating ? (
          <g>
            <path d="M73 109 Q90 126 107 109 Z" fill="#F43F5E" stroke="#0F172A" strokeWidth="2" />
            <path d="M81 117 Q90 122 99 117" stroke="#FDA4AF" strokeWidth="2.8" strokeLinecap="round" />
          </g>
        ) : isThinking ? (
          <path d="M80 113 Q90 110 100 114" stroke="#64748B" strokeWidth="3" strokeLinecap="round" fill="none" />
        ) : (
          <path d="M74 111 Q90 122 106 111" stroke="#64748B" strokeWidth="3" strokeLinecap="round" fill="none" />
        )}
      </svg>
    </div>
  );
}
