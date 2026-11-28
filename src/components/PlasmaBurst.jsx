import React from 'react';

const PARTICLES = [
  { tx: '-95px', ty: '-85px', emoji: '⭐', delay: '0s', size: 'text-2xl' },
  { tx: '-55px', ty: '-110px', emoji: '⚡', delay: '0.05s', size: 'text-xl' },
  { tx: '0px', ty: '-120px', emoji: '🐉', delay: '0.02s', size: 'text-2xl' },
  { tx: '60px', ty: '-105px', emoji: '✨', delay: '0.06s', size: 'text-2xl' },
  { tx: '100px', ty: '-80px', emoji: '⭐', delay: '0.04s', size: 'text-xl' },
  { tx: '-115px', ty: '-35px', emoji: '💜', delay: '0.08s', size: 'text-lg' },
  { tx: '115px', ty: '-30px', emoji: '💚', delay: '0.09s', size: 'text-lg' },
  { tx: '-35px', ty: '-75px', emoji: '✨', delay: '0.1s', size: 'text-xl' },
  { tx: '40px', ty: '-75px', emoji: '⚡', delay: '0.07s', size: 'text-xl' },
  { tx: '-75px', ty: '-125px', emoji: '🌟', delay: '0.12s', size: 'text-xl' },
  { tx: '80px', ty: '-120px', emoji: '🌟', delay: '0.11s', size: 'text-xl' },
];

/**
 * Explosión breve de chispas de plasma y estrellitas al acertar o conquistar un reto.
 * Cambiar `burstKey` dispara una nueva animación.
 */
export default function PlasmaBurst({ burstKey }) {
  if (!burstKey) return null;

  return (
    <div
      key={burstKey}
      className="fixed inset-x-0 top-1/3 z-50 pointer-events-none flex justify-center"
      aria-hidden="true"
    >
      <div className="relative">
        {PARTICLES.map((p, idx) => (
          <span
            key={idx}
            className={`plasma-particle absolute left-0 top-0 ${p.size}`}
            style={{
              '--tx': p.tx,
              '--ty': p.ty,
              animationDelay: p.delay,
            }}
          >
            {p.emoji}
          </span>
        ))}
      </div>
    </div>
  );
}
