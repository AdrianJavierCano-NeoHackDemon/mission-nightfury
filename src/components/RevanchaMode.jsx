import React, { useState } from 'react';
import { Flame, ArrowLeft, CheckCircle2 } from 'lucide-react';
import ToothlessAvatar from './svg/ToothlessAvatar.jsx';
import QuestionCard from './QuestionCard.jsx';
import PlasmaBurst from './PlasmaBurst.jsx';
import { playStreak, playWrong, playVictory } from '../utils/soundEngine.js';

export default function RevanchaMode({
  mistakes,
  onResolveMistake,
  onRotateMistake,
  onEarnStar,
  onOpenScratchpad,
  onBackToMap,
}) {
  const [feedback, setFeedback] = useState(null);
  const [resolvedSession, setResolvedSession] = useState(0);
  const [burstKey, setBurstKey] = useState(0);

  const currentQuestion = mistakes[0] || null;

  const handleSubmit = (isCorrect, userValue) => {
    setFeedback({ isCorrect, userValue });
    if (isCorrect) {
      onEarnStar(2);
      setBurstKey((k) => k + 1);
      if (mistakes.length === 1) playVictory();
      else playStreak();
    } else {
      playWrong();
    }
  };

  const handleNext = () => {
    if (!currentQuestion || !feedback) return;
    if (feedback.isCorrect) {
      onResolveMistake(currentQuestion.id);
      setResolvedSession((c) => c + 1);
    } else {
      onRotateMistake(currentQuestion.id);
    }
    setFeedback(null);
  };

  if (!currentQuestion) {
    return (
      <div className="max-w-2xl mx-auto berk-card rounded-3xl p-7 text-center animate-pop">
        <ToothlessAvatar mood="celebrating" size={140} className="mx-auto animate-float" />
        <h2 className="font-display text-3xl font-bold text-slate-900 mt-3">
          ¡Bolsa de Errores vacía! 🎉
        </h2>
        <p className="text-lg font-bold text-slate-700 mt-2">
          {resolvedSession > 0
            ? `¡Increíble! Acabás de dominar ${resolvedSession} ejercicio(s) que te habían costado.`
            : 'No tenés ningún error pendiente para repasar. ¡Sos parte del equipo de Jinetes de Dragones!'}
        </p>
        <button
          onClick={onBackToMap}
          className="btn-tactile mt-6 px-8 py-4 rounded-2xl font-display text-xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow-lg cursor-pointer"
        >
          Volver al Mapa de Islas
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5 animate-pop">
      <PlasmaBurst burstKey={burstKey} />
      <div className="flex flex-wrap items-center justify-between gap-3 bg-gradient-to-r from-rose-900/85 to-orange-900/85 border-2 border-orange-400/40 rounded-3xl px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <button
            onClick={onBackToMap}
            className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25 transition cursor-pointer"
            aria-label="Volver al mapa"
          >
            <ArrowLeft className="w-5 h-5" />
          </button>
          <div>
            <h2 className="font-display text-2xl font-bold flex items-center gap-2">
              <Flame className="w-6 h-6 text-amber-300 fill-amber-300" />
              Modo Revancha
            </h2>
            <p className="text-sm font-semibold text-orange-100">
              Un ejercicio sale de la bolsa cuando lo respondés bien. ¡Vos podés!
            </p>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <span className="px-3.5 py-1.5 rounded-full bg-white/20 font-extrabold text-sm">
            Pendientes: {mistakes.length}
          </span>
          {resolvedSession > 0 && (
            <span className="px-3.5 py-1.5 rounded-full bg-emerald-500/30 border border-emerald-300/40 font-extrabold text-sm flex items-center gap-1">
              <CheckCircle2 className="w-4 h-4" />
              Superados hoy: {resolvedSession}
            </span>
          )}
        </div>
      </div>

      <div className="flex items-center gap-3 bg-white/10 backdrop-blur-md border border-white/15 rounded-2xl px-4 py-2.5 text-white">
        <ToothlessAvatar
          mood={feedback ? (feedback.isCorrect ? 'celebrating' : 'encouraging') : 'thinking'}
          size={60}
          className="shrink-0"
        />
        <p className="text-sm sm:text-base font-bold text-slate-100">
          {feedback
            ? feedback.isCorrect
              ? '¡Toma eso! +2 Estrellas bonus y este ejercicio sale de la Bolsa de Errores.'
              : '¡No pasa nada! Lo guardamos al final de la fila para intentarlo de nuevo en un ratito.'
            : 'Mirá con calma la consigna y usá la Pista de Chimuelo o la Hoja Borrador si necesitás.'}
        </p>
      </div>

      <QuestionCard
        question={{ ...currentQuestion, allowScratchpad: true }}
        feedback={feedback}
        onSubmitAnswer={handleSubmit}
        onNext={handleNext}
        onOpenScratchpad={onOpenScratchpad}
        nextLabel={feedback?.isCorrect ? '¡Sacar de la bolsa y seguir!' : 'Dejar para después y seguir'}
      />
    </div>
  );
}
