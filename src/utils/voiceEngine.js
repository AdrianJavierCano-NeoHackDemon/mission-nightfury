// Motor de lectura en voz alta (Web Speech API) para niños de 1.º a 3.º grado (ES / EN)
import { isSoundEnabled } from './soundEngine.js';

export function speakText(text, lang = 'es') {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  if (!isSoundEnabled() || !text) return;

  try {
    window.speechSynthesis.cancel();
    const utterance = new SpeechSynthesisUtterance(text);
    utterance.lang = lang === 'en' ? 'en-US' : 'es-AR';
    utterance.rate = 0.94; // Ritmo claro y cálido para niños
    utterance.pitch = 1.08;
    window.speechSynthesis.speak(utterance);
  } catch {
    // Ignorar si el navegador no soporta speechSynthesis
  }
}

export function stopSpeaking() {
  if (typeof window === 'undefined' || !('speechSynthesis' in window)) return;
  try {
    window.speechSynthesis.cancel();
  } catch {
    // ignore
  }
}
