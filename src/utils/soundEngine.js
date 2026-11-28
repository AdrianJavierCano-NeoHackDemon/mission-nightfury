// Motor de sonidos 100% frontend (Web Audio API) — Misión Berk
// Sin archivos externos: funciona offline y respeta la preferencia de silencio en localStorage.

const SOUND_PREF_KEY = 'mision_berk_sound_enabled';

let audioCtx = null;

function getCtx() {
  if (typeof window === 'undefined') return null;
  if (!audioCtx) {
    const AudioContextClass = window.AudioContext || window.webkitAudioContext;
    if (!AudioContextClass) return null;
    audioCtx = new AudioContextClass();
  }
  if (audioCtx.state === 'suspended') {
    audioCtx.resume().catch(() => {});
  }
  return audioCtx;
}

export function isSoundEnabled() {
  try {
    const raw = localStorage.getItem(SOUND_PREF_KEY);
    return raw === null ? true : raw === 'true';
  } catch {
    return true;
  }
}

export function setSoundEnabled(enabled) {
  try {
    localStorage.setItem(SOUND_PREF_KEY, String(Boolean(enabled)));
  } catch {
    // ignore storage errors
  }
}

function playTone(freq, { startOffset = 0, duration = 0.18, type = 'triangle', volume = 0.14, endFreq = null } = {}) {
  if (!isSoundEnabled()) return;
  const ctx = getCtx();
  if (!ctx) return;

  const now = ctx.currentTime + startOffset;
  const osc = ctx.createOscillator();
  const gain = ctx.createGain();

  osc.type = type;
  osc.frequency.setValueAtTime(freq, now);
  if (endFreq !== null) {
    osc.frequency.exponentialRampToValueAtTime(Math.max(40, endFreq), now + duration);
  }

  gain.gain.setValueAtTime(0.0001, now);
  gain.gain.linearRampToValueAtTime(volume, now + 0.015);
  gain.gain.exponentialRampToValueAtTime(0.0001, now + duration);

  osc.connect(gain);
  gain.connect(ctx.destination);

  osc.start(now);
  osc.stop(now + duration + 0.02);
}

// Acierto normal: campanita brillante ascendente
export function playCorrect() {
  playTone(523.25, { startOffset: 0, duration: 0.14, type: 'triangle', volume: 0.15 }); // C5
  playTone(659.25, { startOffset: 0.09, duration: 0.15, type: 'triangle', volume: 0.16 }); // E5
  playTone(783.99, { startOffset: 0.18, duration: 0.24, type: 'sine', volume: 0.17 }); // G5
}

// Racha o logro especial (Modo Furia Nocturna / Revancha superada)
export function playStreak() {
  const notes = [523.25, 659.25, 783.99, 1046.5];
  notes.forEach((n, i) => {
    playTone(n, {
      startOffset: i * 0.075,
      duration: i === notes.length - 1 ? 0.34 : 0.13,
      type: 'triangle',
      volume: 0.16,
    });
  });
}

// Error suave y amable (nada brusco ni frustrante)
export function playWrong() {
  playTone(349.23, { startOffset: 0, duration: 0.18, type: 'sine', volume: 0.11, endFreq: 311.13 });
  playTone(293.66, { startOffset: 0.15, duration: 0.24, type: 'sine', volume: 0.1, endFreq: 261.63 });
}

// Pista de plasma de Chimuelo
export function playHint() {
  playTone(587.33, { startOffset: 0, duration: 0.12, type: 'sine', volume: 0.11, endFreq: 880 });
  playTone(880, { startOffset: 0.1, duration: 0.18, type: 'sine', volume: 0.1, endFreq: 1174.66 });
}

// Ronroneo / chirrido adorable al tocar a Chimuelo
export function playDragonPurr() {
  playTone(310, { startOffset: 0, duration: 0.12, type: 'triangle', volume: 0.13, endFreq: 490 });
  playTone(460, { startOffset: 0.11, duration: 0.15, type: 'sine', volume: 0.14, endFreq: 690 });
  playTone(620, { startOffset: 0.23, duration: 0.18, type: 'sine', volume: 0.11, endFreq: 780 });
}

// Clic táctil suave
export function playClick() {
  playTone(440, { startOffset: 0, duration: 0.055, type: 'sine', volume: 0.07, endFreq: 520 });
}

// Fanfarria épica de Berk (fin de ronda, bolsa vacía o Diploma Oficial)
export function playVictory() {
  const melody = [
    { f: 523.25, t: 0, d: 0.14 },
    { f: 659.25, t: 0.12, d: 0.14 },
    { f: 783.99, t: 0.24, d: 0.16 },
    { f: 1046.5, t: 0.38, d: 0.42 },
    { f: 783.99, t: 0.38, d: 0.42 },
  ];
  melody.forEach((m) => {
    playTone(m.f, { startOffset: m.t, duration: m.d, type: 'triangle', volume: 0.14 });
  });
}
