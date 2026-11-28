import React from 'react';
import { UI_TEXT } from '../i18n/translations.js';

/**
 * Widget lúdico para 1.º a 3.º grado:
 * Cada 3 aciertos el huevo de dragón se agrieta y ¡eclosiona un dragón bebé!
 */
export default function DragonEggWidget({ correctCount = 0, lang = 'es' }) {
  const t = UI_TEXT[lang] || UI_TEXT.es;
  const target = 3;
  const hatchedCount = Math.floor(correctCount / target);
  const progressInEgg = correctCount % target;
  const justHatched = correctCount > 0 && progressInEgg === 0;

  return (
    <div className="rounded-2xl bg-gradient-to-r from-fuchsia-950/80 via-violet-950/80 to-indigo-950/80 border-2 border-fuchsia-400/40 px-4 py-3 text-white flex items-center justify-between gap-3 shadow-lg">
      <div className="flex items-center gap-3">
        <div
          className={`w-12 h-12 rounded-2xl bg-white/15 flex items-center justify-center text-3xl ${
            justHatched ? 'toothless-jump' : 'animate-float'
          }`}
        >
          {justHatched ? '🐣' : progressInEgg === 2 ? '🥚' : '🥚'}
        </div>
        <div>
          <div className="font-display text-sm sm:text-base font-bold text-amber-200">
            {justHatched ? t.eggHatched : t.eggTitle}
          </div>
          <div className="text-xs font-bold text-fuchsia-200">
            {t.eggProgress(justHatched ? target : progressInEgg, target)}
          </div>
        </div>
      </div>

      {/* Colección de dragones bebés nacidos en esta ronda */}
      <div className="flex items-center gap-1.5">
        {Array.from({ length: Math.min(hatchedCount, 5) }).map((_, i) => (
          <span key={i} className="text-xl animate-pop" title="Mini dragón">
            🐲
          </span>
        ))}
        {hatchedCount === 0 && (
          <div className="flex gap-1">
            {[0, 1, 2].map((dot) => (
              <span
                key={dot}
                className={`w-3 h-3 rounded-full border ${
                  dot < progressInEgg
                    ? 'bg-emerald-400 border-emerald-200 scale-110'
                    : 'bg-white/15 border-white/30'
                }`}
              />
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
