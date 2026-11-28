import React, { useState } from 'react';
import { Trophy, ArrowLeft, ShieldAlert, Pencil } from 'lucide-react';
import { generateExamQuestions } from '../generators/index.js';
import ToothlessAvatar from './svg/ToothlessAvatar.jsx';
import QuestionCard from './QuestionCard.jsx';
import DiplomaModal from './DiplomaModal.jsx';

import { getIslandsForGrade } from '../data/curriculum.js';

export default function ExamSimulator({
  gradeId = 'grade4',
  lang = 'es',
  playfulMode = false,
  onEarnStar,
  onRecordMistake,
  onOpenScratchpad,
  onReviewIsland,
  onBackToMap,
}) {
  const [phase, setPhase] = useState('setup');
  const [mode, setMode] = useState('short');
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [answersLog, setAnswersLog] = useState([]);
  const [results, setResults] = useState(null);

  const islands = getIslandsForGrade(gradeId);

  const startExam = (selectedMode) => {
    const qs = generateExamQuestions(selectedMode, gradeId, lang);
    setMode(selectedMode);
    setQuestions(qs);
    setCurrentIdx(0);
    setAnswersLog([]);
    setResults(null);
    setPhase('running');
  };

  const handleSubmitExamAnswer = (isCorrect, userValue) => {
    const q = questions[currentIdx];
    const nextLog = [...answersLog, { question: q, isCorrect, userValue }];
    setAnswersLog(nextLog);

    if (!isCorrect) onRecordMistake(q);

    if (currentIdx + 1 >= questions.length) {
      const byAxis = {};
      for (const isl of islands) {
        byAxis[isl.id] = { correct: 0, total: 0 };
      }
      let totalCorrect = 0;
      for (const entry of nextLog) {
        const ax = entry.question.islandId;
        if (byAxis[ax]) {
          byAxis[ax].total += 1;
          if (entry.isCorrect) {
            byAxis[ax].correct += 1;
            totalCorrect += 1;
          }
        }
      }
      onEarnStar(totalCorrect * 2);
      setResults({ total: nextLog.length, correct: totalCorrect, mode, byAxis, gradeId });
      setPhase('finished');
    } else {
      setCurrentIdx((i) => i + 1);
    }
  };

  if (phase === 'finished' && results) {
    return (
      <DiplomaModal
        results={results}
        gradeId={gradeId}
        lang={lang}
        onReviewIsland={onReviewIsland}
        onRetakeExam={() => setPhase('setup')}
        onBackToMap={onBackToMap}
      />
    );
  }

  if (phase === 'setup') {
    return (
      <div className="max-w-3xl mx-auto space-y-5 animate-pop">
        <button
          onClick={onBackToMap}
          className="inline-flex items-center gap-2 text-slate-200 hover:text-white font-bold text-sm cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          Volver al Mapa de Islas
        </button>

        <div className="berk-card rounded-3xl p-6 sm:p-8 text-center">
          <ToothlessAvatar mood="happy" size={124} className="mx-auto animate-float" />
          <div className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-violet-100 text-violet-900 font-extrabold text-xs uppercase tracking-wider mt-2">
            <Trophy className="w-4 h-4 text-violet-700" />
            Simulacro de Evaluación Integradora
          </div>
          <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
            🏆 La Gran Prueba de Vuelo
          </h2>
          <p className="text-base sm:text-lg font-bold text-slate-700 mt-2 max-w-xl mx-auto">
            Preguntas nuevas al azar de los 5 ejes, sin mostrar la teoría ni pistas (¡como en la prueba real!). Podés usar la{' '}
            <strong>Hoja Borrador</strong> cuando quieras.
          </p>

          <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 mt-6">
            <button
              onClick={() => startExam('short')}
              className="btn-tactile text-left p-5 rounded-3xl bg-gradient-to-br from-emerald-50 to-teal-50 hover:from-emerald-100 hover:to-teal-100 border-3 border-emerald-400 cursor-pointer"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-extrabold mb-2">
                SIMULACRO CORTO
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900">10 preguntas</h3>
              <p className="text-sm font-bold text-slate-700 mt-1">
                2 preguntas nuevas por cada uno de los 5 ejes. Ideal para entrar en calor.
              </p>
            </button>

            <button
              onClick={() => startExam('full')}
              className="btn-tactile text-left p-5 rounded-3xl bg-gradient-to-br from-violet-50 to-indigo-50 hover:from-violet-100 hover:to-indigo-100 border-3 border-violet-500 cursor-pointer"
            >
              <span className="inline-block px-3 py-1 rounded-full bg-violet-600 text-white text-xs font-extrabold mb-2">
                SIMULACRO COMPLETO
              </span>
              <h3 className="font-display text-2xl font-bold text-slate-900">20 preguntas</h3>
              <p className="text-sm font-bold text-slate-700 mt-1">
                4 preguntas nuevas por cada eje, incluyendo trampas de Nivel 3. ¡Desafío total!
              </p>
            </button>
          </div>

          <div className="mt-5 p-3.5 rounded-2xl bg-amber-50 border border-amber-200 text-amber-950 text-sm font-bold inline-flex items-center gap-2">
            <ShieldAlert className="w-5 h-5 text-amber-600 shrink-0" />
            Al terminar recibís tu Diploma Oficial de Jinete de Dragones y el detalle de % en cada tema.
          </div>
        </div>
      </div>
    );
  }

  const currentQuestion = questions[currentIdx];

  return (
    <div className="space-y-5 animate-pop">
      <div className="flex flex-wrap items-center justify-between gap-3 bg-indigo-950/90 border-2 border-violet-400/40 rounded-3xl px-5 py-4 text-white">
        <div className="flex items-center gap-3">
          <Trophy className="w-7 h-7 text-amber-300 shrink-0" />
          <div>
            <div className="font-display text-xl font-bold">
              Gran Prueba de Vuelo · {mode === 'full' ? 'Completo' : 'Corto'}
            </div>
            <div className="text-xs font-bold text-violet-200">
              Pregunta {currentIdx + 1} de {questions.length} · Modo examen (sin pistas)
            </div>
          </div>
        </div>

        <div className="flex items-center gap-2">
          <button
            onClick={onOpenScratchpad}
            className="btn-tactile px-3.5 py-2 rounded-xl bg-amber-400 text-slate-950 font-extrabold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Pencil className="w-4 h-4" />
            Hoja Borrador
          </button>
          <button
            onClick={onBackToMap}
            className="px-3.5 py-2 rounded-xl bg-white/10 hover:bg-white/20 text-white font-bold text-sm cursor-pointer"
          >
            Salir
          </button>
        </div>
      </div>

      <div className="w-full h-3.5 bg-slate-900/80 rounded-full overflow-hidden border border-white/15">
        <div
          className="h-full bg-gradient-to-r from-violet-400 via-cyan-400 to-emerald-400 transition-all duration-300"
          style={{ width: `${((currentIdx + 1) / Math.max(questions.length, 1)) * 100}%` }}
        />
      </div>

      <QuestionCard
        question={currentQuestion}
        examMode={true}
        showHintButton={false}
        feedback={null}
        onSubmitAnswer={handleSubmitExamAnswer}
        onOpenScratchpad={onOpenScratchpad}
      />
    </div>
  );
}
