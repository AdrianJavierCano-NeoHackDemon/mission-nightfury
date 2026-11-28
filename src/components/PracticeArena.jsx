import React, { useState, useEffect } from 'react';
import { Flame, RotateCw, Star, Award, ShieldCheck } from 'lucide-react';
import { generateRoundForIsland } from '../generators/index.js';
import ToothlessAvatar from './svg/ToothlessAvatar.jsx';
import QuestionCard from './QuestionCard.jsx';
import PlasmaBurst from './PlasmaBurst.jsx';
import DragonEggWidget from './DragonEggWidget.jsx';
import { playCorrect, playStreak, playWrong, playVictory, playClick } from '../utils/soundEngine.js';
import { UI_TEXT } from '../i18n/translations.js';

const DRAGON_WIN_LINES = {
  es: [
    '¡Vuelo perfecto! ¡Chimuelo está aleteando feliz!',
    '¡Rayo de plasma directo al blanco! ⚡',
    '¡Increíble! ¡Ganaste una Estrella de Dragón!',
    '¡Así se entrena un Jinete de Berk! 🐉',
  ],
  en: [
    'Perfect flight! Toothless is flapping happily!',
    'Plasma blast right on target! ⚡',
    'Awesome! You earned a Dragon Star!',
    'That is how a Dragon Rider trains! 🐉',
  ],
};

const DRAGON_RETRY_LINES = {
  es: [
    '¡Tranqui! Hasta Chimuelo practicó mil veces para volar.',
    '¡Casi! Mirá la explicación paso a paso y en la Revancha la rompés.',
    '¡No pasa nada! Equivocarse también es entrenar.',
  ],
  en: [
    'No worries! Even Toothless practiced many times to fly.',
    'Almost! Check the step-by-step tip and crush it in Rematch.',
    'Keep going! Mistakes help our dragon brain grow.',
  ],
};

export default function PracticeArena({
  island,
  playfulMode = false,
  lang = 'es',
  onEarnStar,
  onRecordMistake,
  onCompleteRound,
  onOpenScratchpad,
  onBackToMap,
}) {
  const t = UI_TEXT[lang] || UI_TEXT.es;
  const LEVELS = t.levels;

  const [level, setLevel] = useState(1);
  const [questions, setQuestions] = useState([]);
  const [currentIdx, setCurrentIdx] = useState(0);
  const [feedback, setFeedback] = useState(null);
  const [correctCount, setCorrectCount] = useState(0);
  const [streak, setStreak] = useState(0);
  const [roundFinished, setRoundFinished] = useState(false);
  const [burstKey, setBurstKey] = useState(0);
  const [dragonLine, setDragonLine] = useState(
    lang === 'en'
      ? 'Focus! Tap Toothless Hint anytime you need help.'
      : '¡Concentrate! Si necesitás ayuda, pedime una pista de plasma.'
  );

  const startNewRound = (targetLevel = level) => {
    const newSet = generateRoundForIsland(island.id, targetLevel, 10, lang);
    setQuestions(newSet);
    setCurrentIdx(0);
    setFeedback(null);
    setCorrectCount(0);
    setStreak(0);
    setRoundFinished(false);
    setDragonLine(
      lang === 'en'
        ? 'Fresh round ready! Let’s fly together 🐉'
        : '¡Nueva ronda lista! A volar juntos por Berk 🐉'
    );
  };

  useEffect(() => {
    startNewRound(level);
  }, [island.id, level, lang]);

  const currentQuestion = questions[currentIdx];

  const handleSubmit = (isCorrect, userValue) => {
    setFeedback({ isCorrect, userValue });
    if (isCorrect) {
      const nextStreak = streak + 1;
      setCorrectCount((c) => c + 1);
      setStreak(nextStreak);
      setBurstKey((k) => k + 1);
      onEarnStar(1);
      if (nextStreak >= 3) {
        playStreak();
        setDragonLine(
          lang === 'en'
            ? `🔥 NIGHT FURY MODE! ${nextStreak} right in a row!`
            : `🔥 ¡MODO FURIA NOCTURNA! ¡Llevás ${nextStreak} aciertos seguidos!`
        );
      } else {
        playCorrect();
        const pool = DRAGON_WIN_LINES[lang] || DRAGON_WIN_LINES.es;
        setDragonLine(pool[Math.floor(Math.random() * pool.length)]);
      }
    } else {
      playWrong();
      setStreak(0);
      onRecordMistake(currentQuestion);
      const pool = DRAGON_RETRY_LINES[lang] || DRAGON_RETRY_LINES.es;
      setDragonLine(pool[Math.floor(Math.random() * pool.length)]);
    }
  };

  const handleNext = () => {
    if (currentIdx + 1 >= questions.length) {
      setRoundFinished(true);
      setBurstKey((k) => k + 1);
      playVictory();
      onCompleteRound(island.id, level, correctCount, questions.length);
    } else {
      playClick();
      setCurrentIdx((i) => i + 1);
      setFeedback(null);
      setDragonLine(
        lang === 'en'
          ? 'Next challenge! Tap Toothless for a cheer.'
          : '¡Vamos con el próximo desafío! Tocá a Chimuelo si querés ánimo.'
      );
    }
  };

  const dragonMood = feedback
    ? feedback.isCorrect
      ? 'celebrating'
      : 'encouraging'
    : 'thinking';

  if (roundFinished) {
    const pct = Math.round((correctCount / Math.max(questions.length, 1)) * 100);
    const earnedBadge = pct >= 70;
    const badgeLabel = lang === 'en' && island.badgeNameEn ? island.badgeNameEn : island.badgeName;
    return (
      <div className="berk-card rounded-3xl p-6 sm:p-8 text-center animate-pop max-w-2xl mx-auto">
        <PlasmaBurst burstKey={burstKey} />
        <ToothlessAvatar mood={earnedBadge ? 'celebrating' : 'happy'} size={135} className="mx-auto animate-float" />
        <h2 className="font-display text-3xl sm:text-4xl font-bold text-slate-900 mt-2">
          {lang === 'en'
            ? pct === 100
              ? 'Legendary flight! 🏆'
              : pct >= 70
              ? 'Awesome training!'
              : 'Great effort! Every flight makes you stronger'
            : pct === 100
            ? '¡Vuelo legendario! 🏆'
            : pct >= 70
            ? '¡Excelente entrenamiento!'
            : '¡Buen vuelo! Cada intento te hace más fuerte'}
        </h2>
        <p className="text-lg font-bold text-slate-700 mt-2">
          {lang === 'en' ? (
            <>
              You got <span className="text-emerald-700 text-2xl font-black">{correctCount}</span> out of{' '}
              <span className="font-black">{questions.length}</span> ({pct}%) in{' '}
              <strong>{LEVELS[level - 1].label}</strong>.
            </>
          ) : (
            <>
              Respondiste bien <span className="text-emerald-700 text-2xl font-black">{correctCount}</span> de{' '}
              <span className="font-black">{questions.length}</span> ejercicios ({pct}%) en{' '}
              <strong>{LEVELS[level - 1].label}</strong>.
            </>
          )}
        </p>

        <div className="flex flex-wrap justify-center gap-3 my-5">
          <div className="px-4 py-2.5 rounded-2xl bg-amber-100 border-2 border-amber-300 text-amber-950 font-extrabold flex items-center gap-2">
            <Star className="w-5 h-5 fill-amber-400 text-amber-600" />+{correctCount} {t.starsLabel}
          </div>
          {earnedBadge && (
            <div className="px-4 py-2.5 rounded-2xl bg-emerald-100 border-2 border-emerald-400 text-emerald-950 font-extrabold flex items-center gap-2">
              <Award className="w-5 h-5 text-emerald-600" />
              {badgeLabel}
            </div>
          )}
        </div>

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
          <button
            onClick={() => startNewRound(level)}
            className="btn-tactile w-full sm:w-auto px-7 py-4 rounded-2xl font-display text-xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:brightness-110 shadow-lg flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCw className="w-5 h-5" />
            {t.keepPracticing}
          </button>

          {level < 3 && (
            <button
              onClick={() => setLevel((l) => Math.min(3, l + 1))}
              className="btn-tactile w-full sm:w-auto px-6 py-4 rounded-2xl font-display text-lg font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 hover:brightness-110 shadow flex items-center justify-center gap-2 cursor-pointer"
            >
              <ShieldCheck className="w-5 h-5" />
              {t.levelUp(level + 1)}
            </button>
          )}
        </div>

        <button
          onClick={onBackToMap}
          className="mt-5 text-sm font-extrabold text-indigo-700 hover:underline cursor-pointer"
        >
          {t.backToMap}
        </button>
      </div>
    );
  }

  return (
    <div className="space-y-5">
      <div className="bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-3 sm:p-4">
        <div className="grid grid-cols-3 gap-2 sm:gap-3">
          {LEVELS.map((lv) => {
            const active = level === lv.id;
            return (
              <button
                key={lv.id}
                onClick={() => {
                  playClick();
                  setLevel(lv.id);
                }}
                className={`btn-tactile rounded-2xl p-2.5 sm:p-3 text-left transition cursor-pointer border-2 ${
                  active
                    ? 'bg-gradient-to-br from-emerald-400 to-teal-500 text-slate-950 border-emerald-200 shadow-lg'
                    : 'bg-slate-900/55 text-slate-100 border-white/15 hover:bg-slate-800/75'
                }`}
              >
                <div className="font-display text-sm sm:text-base font-bold leading-tight">
                  {lv.name}: {lv.label}
                </div>
                <div className={`text-xs font-bold mt-0.5 ${active ? 'text-emerald-950/80' : 'text-slate-300'}`}>
                  {lv.desc}
                </div>
              </button>
            );
          })}
        </div>
      </div>

      {/* Huevo de dragón animado exclusivo para 1.º a 3.º grado */}
      {playfulMode && <DragonEggWidget correctCount={correctCount} lang={lang} />}

      <PlasmaBurst burstKey={burstKey} />

      <div className="flex items-center gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl px-4 py-3 text-white">
        <ToothlessAvatar
          mood={dragonMood}
          size={78}
          className={`shrink-0 ${feedback?.isCorrect ? 'toothless-jump' : ''}`}
        />
        <div className="flex-1 min-w-0">
          <p className="text-xs sm:text-sm font-extrabold text-emerald-200 mb-1.5 leading-snug">
            🐉 {lang === 'en' ? 'Toothless' : 'Chimuelo'}: “{dragonLine}”
          </p>
          <div className="flex flex-wrap items-center justify-between gap-2 text-xs sm:text-sm font-extrabold mb-1.5">
            <span>
              {lang === 'en'
                ? `Challenge ${currentIdx + 1} of ${questions.length}`
                : `Ejercicio ${currentIdx + 1} de ${questions.length}`}
            </span>
            <div className="flex items-center gap-3">
              {streak >= 2 && (
                <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full bg-amber-400/20 text-amber-300 border border-amber-400/40 text-xs animate-pop">
                  <Flame className="w-3.5 h-3.5 fill-amber-400 text-amber-400" />
                  {lang === 'en' ? `Streak ×${streak}` : `Racha ×${streak}`}
                </span>
              )}
              <span className="text-emerald-300">
                {lang === 'en' ? `Correct: ${correctCount}` : `Aciertos: ${correctCount}`}
              </span>
            </div>
          </div>
          <div className="w-full h-3.5 bg-slate-900/70 rounded-full overflow-hidden border border-white/15">
            <div
              className="h-full bg-gradient-to-r from-emerald-400 via-teal-400 to-violet-400 transition-all duration-300 rounded-full"
              style={{
                width: `${((currentIdx + (feedback ? 1 : 0)) / Math.max(questions.length, 1)) * 100}%`,
              }}
            />
          </div>
        </div>
      </div>

      <QuestionCard
        question={currentQuestion}
        feedback={feedback}
        playfulMode={playfulMode}
        lang={lang}
        onSubmitAnswer={handleSubmit}
        onNext={handleNext}
        onOpenScratchpad={onOpenScratchpad}
        nextLabel={currentIdx + 1 >= questions.length ? t.seeRoundResult : t.nextExercise}
      />
    </div>
  );
}
