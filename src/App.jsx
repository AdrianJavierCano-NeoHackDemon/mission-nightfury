import React, { useState, useEffect } from 'react';
import {
  Star,
  Award,
  Flame,
  ArrowLeft,
  BookOpen,
  Swords,
  Trophy,
  Volume2,
  VolumeX,
  Globe,
} from 'lucide-react';
import { GRADES, getIslandsForGrade } from './data/curriculum.js';
import { UI_TEXT, loadLanguage, saveLanguage } from './i18n/translations.js';
import { isSoundEnabled, setSoundEnabled, playClick } from './utils/soundEngine.js';
import IslandMap from './components/IslandMap.jsx';
import TheoryView from './components/TheoryView.jsx';
import PracticeArena from './components/PracticeArena.jsx';
import RevanchaMode from './components/RevanchaMode.jsx';
import ExamSimulator from './components/ExamSimulator.jsx';
import Scratchpad from './components/Scratchpad.jsx';

const STORAGE_KEY = 'mission_nightfury_grades_v2';

const EMPTY_GRADE_PROGRESS = {
  stars: 0,
  badges: {},
  roundsByIsland: {},
  mistakes: [],
};

function loadAllProgress() {
  try {
    const raw = localStorage.getItem(STORAGE_KEY);
    if (raw) {
      const parsed = JSON.parse(raw);
      return parsed && typeof parsed === 'object' ? parsed : {};
    }
    // Migración suave desde v1 (4.º grado)
    const legacy = localStorage.getItem('mission_nightfury_v1');
    if (legacy) {
      return { grade4: JSON.parse(legacy) };
    }
    return {};
  } catch {
    return {};
  }
}

export default function App() {
  const [allProgress, setAllProgress] = useState(loadAllProgress);
  const [activeGradeId, setActiveGradeId] = useState('grade1');
  const [view, setView] = useState('map');
  const [activeIslandId, setActiveIslandId] = useState('g1_counting');
  const [islandTab, setIslandTab] = useState('theory');
  const [scratchpadOpen, setScratchpadOpen] = useState(false);
  const [soundOn, setSoundOn] = useState(isSoundEnabled);
  const [lang, setLang] = useState(loadLanguage);

  const t = UI_TEXT[lang] || UI_TEXT.es;
  const activeGrade = GRADES.find((g) => g.id === activeGradeId) || GRADES[0];
  const gradeIslands = getIslandsForGrade(activeGrade.id);
  const progress = {
    ...EMPTY_GRADE_PROGRESS,
    ...(allProgress[activeGrade.id] || {}),
    badges: allProgress[activeGrade.id]?.badges || {},
    roundsByIsland: allProgress[activeGrade.id]?.roundsByIsland || {},
    mistakes: Array.isArray(allProgress[activeGrade.id]?.mistakes)
      ? allProgress[activeGrade.id].mistakes
      : [],
  };

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(allProgress));
    } catch {
      // ignore quota errors
    }
  }, [allProgress]);

  const updateGradeProgress = (updater) => {
    setAllProgress((prev) => {
      const current = {
        ...EMPTY_GRADE_PROGRESS,
        ...(prev[activeGrade.id] || {}),
        badges: prev[activeGrade.id]?.badges || {},
        roundsByIsland: prev[activeGrade.id]?.roundsByIsland || {},
        mistakes: Array.isArray(prev[activeGrade.id]?.mistakes)
          ? prev[activeGrade.id].mistakes
          : [],
      };
      return {
        ...prev,
        [activeGrade.id]: updater(current),
      };
    });
  };

  const toggleSound = () => {
    const next = !soundOn;
    setSoundOn(next);
    setSoundEnabled(next);
    if (next) playClick();
  };

  const toggleLanguage = () => {
    playClick();
    const next = lang === 'es' ? 'en' : 'es';
    setLang(next);
    saveLanguage(next);
  };

  const activeIsland = gradeIslands.find((i) => i.id === activeIslandId) || gradeIslands[0];
  const earnedBadgesCount = gradeIslands.filter((isl) => progress.badges?.[isl.id]).length;

  const handleEarnStar = (amount = 1) => {
    updateGradeProgress((prev) => ({ ...prev, stars: (prev.stars || 0) + amount }));
  };

  const handleRecordMistake = (question) => {
    if (!question) return;
    updateGradeProgress((prev) => {
      const already = prev.mistakes.some(
        (m) =>
          m.id === question.id ||
          (m.prompt === question.prompt &&
            m.subPrompt === question.subPrompt &&
            m.answer === question.answer)
      );
      if (already) return prev;
      return { ...prev, mistakes: [...prev.mistakes, question].slice(-40) };
    });
  };

  const handleResolveMistake = (questionId) => {
    updateGradeProgress((prev) => ({
      ...prev,
      mistakes: prev.mistakes.filter((m) => m.id !== questionId),
    }));
  };

  const handleRotateMistake = (questionId) => {
    updateGradeProgress((prev) => {
      const idx = prev.mistakes.findIndex((m) => m.id === questionId);
      if (idx === -1 || prev.mistakes.length <= 1) return prev;
      const item = prev.mistakes[idx];
      const rest = prev.mistakes.filter((_, i) => i !== idx);
      return { ...prev, mistakes: [...rest, item] };
    });
  };

  const handleCompleteRound = (islandId, level, correct, total) => {
    const pct = (correct / Math.max(total, 1)) * 100;
    updateGradeProgress((prev) => ({
      ...prev,
      roundsByIsland: {
        ...prev.roundsByIsland,
        [islandId]: (prev.roundsByIsland?.[islandId] || 0) + 1,
      },
      badges: pct >= 70 ? { ...prev.badges, [islandId]: true } : prev.badges,
    }));
  };

  const handleResetProgress = () => {
    updateGradeProgress(() => EMPTY_GRADE_PROGRESS);
  };

  const handleSelectGrade = (gradeId) => {
    playClick();
    setActiveGradeId(gradeId);
    const nextIslands = getIslandsForGrade(gradeId);
    if (nextIslands.length > 0) setActiveIslandId(nextIslands[0].id);
    setView('map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const openIsland = (islandId, tab = 'theory') => {
    playClick();
    setActiveIslandId(islandId);
    setIslandTab(tab);
    setView('island');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const goHome = () => {
    playClick();
    setView('map');
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  return (
    <div className="min-h-screen berk-sky text-slate-900 flex flex-col">
      <header className="sticky top-0 z-30 bg-[#0B1026]/85 backdrop-blur-md border-b border-white/15">
        <div className="max-w-5xl mx-auto px-4 py-3 flex flex-wrap items-center justify-between gap-3">
          <button
            onClick={goHome}
            className="flex items-center gap-2.5 text-left group cursor-pointer"
          >
            <div className="w-10 h-10 rounded-2xl bg-gradient-to-br from-emerald-400 to-violet-600 flex items-center justify-center text-xl shadow-md group-hover:scale-105 transition">
              🐉
            </div>
            <div>
              <div className="font-display text-lg sm:text-xl font-bold text-white leading-none">
                {t.appName}
              </div>
              <div className="text-[11px] font-bold text-teal-300">
                {lang === 'en' ? activeGrade.nameEn : activeGrade.nameEs}
              </div>
            </div>
          </button>

          <div className="flex items-center gap-1.5 sm:gap-2.5">
            {/* Botón de Idioma ES / EN */}
            <button
              onClick={toggleLanguage}
              title={lang === 'es' ? 'Switch to English' : 'Cambiar a Español'}
              className="btn-tactile px-2.5 py-1.5 rounded-full font-black text-xs sm:text-sm flex items-center gap-1 cursor-pointer border bg-indigo-500/25 hover:bg-indigo-500/40 text-indigo-100 border-indigo-300/40"
            >
              <Globe className="w-4 h-4 text-cyan-300" />
              <span>{lang === 'es' ? 'ES' : 'EN'}</span>
            </button>

            {/* Botón de Sonido */}
            <button
              onClick={toggleSound}
              title={soundOn ? t.soundOff : t.soundOn}
              aria-label={soundOn ? t.soundOff : t.soundOn}
              className={`btn-tactile px-2.5 py-1.5 rounded-full font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer border ${
                soundOn
                  ? 'bg-teal-400/15 hover:bg-teal-400/25 text-teal-200 border-teal-300/35'
                  : 'bg-slate-800/80 hover:bg-slate-700 text-slate-400 border-white/15'
              }`}
            >
              {soundOn ? <Volume2 className="w-4 h-4" /> : <VolumeX className="w-4 h-4" />}
              <span className="hidden md:inline">{soundOn ? t.soundOn : t.soundOff}</span>
            </button>

            <div
              className="px-3 py-1.5 rounded-full bg-amber-400/15 border border-amber-300/35 text-amber-200 font-extrabold text-sm flex items-center gap-1.5"
              title={t.starsLabel}
            >
              <Star className="w-4 h-4 fill-amber-400 text-amber-400" />
              <span>{progress.stars}</span>
            </div>

            <div
              className="hidden sm:flex px-3 py-1.5 rounded-full bg-emerald-400/15 border border-emerald-300/35 text-emerald-200 font-extrabold text-sm items-center gap-1.5"
              title={t.badgesLabel}
            >
              <Award className="w-4 h-4 text-emerald-400" />
              <span>
                {earnedBadgesCount}/{gradeIslands.length || 0}
              </span>
            </div>

            {activeGrade.ready && (
              <>
                <button
                  onClick={() => {
                    playClick();
                    setView('revancha');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`btn-tactile px-3 py-1.5 rounded-full font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer border ${
                    view === 'revancha'
                      ? 'bg-orange-500 text-white border-orange-300'
                      : 'bg-rose-500/20 hover:bg-rose-500/35 text-rose-100 border-rose-400/40'
                  }`}
                >
                  <Flame className="w-4 h-4 text-amber-300" />
                  <span className="hidden sm:inline">{t.mistakes}</span> ({progress.mistakes.length})
                </button>

                <button
                  onClick={() => {
                    playClick();
                    setView('exam');
                    window.scrollTo({ top: 0, behavior: 'smooth' });
                  }}
                  className={`btn-tactile px-3 py-1.5 rounded-full font-extrabold text-xs sm:text-sm flex items-center gap-1.5 cursor-pointer border ${
                    view === 'exam'
                      ? 'bg-violet-500 text-white border-violet-300'
                      : 'bg-violet-500/25 hover:bg-violet-500/40 text-violet-100 border-violet-400/40'
                  }`}
                >
                  <Trophy className="w-4 h-4 text-amber-300" />
                  <span className="hidden sm:inline">{t.examBtn}</span>
                </button>
              </>
            )}
          </div>
        </div>
      </header>

      <main className="flex-1 w-full max-w-5xl mx-auto px-4 py-6 sm:py-8">
        {view === 'map' && (
          <IslandMap
            activeGrade={activeGrade}
            onSelectGrade={handleSelectGrade}
            progress={progress}
            lang={lang}
            onSelectIsland={openIsland}
            onOpenRevancha={() => {
              playClick();
              setView('revancha');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onOpenExam={() => {
              playClick();
              setView('exam');
              window.scrollTo({ top: 0, behavior: 'smooth' });
            }}
            onResetProgress={handleResetProgress}
          />
        )}

        {view === 'island' && activeIsland && (
          <div className="space-y-5">
            <div className="flex flex-col sm:flex-row sm:items-center justify-between gap-4 bg-white/10 backdrop-blur-md border border-white/20 rounded-3xl p-4 text-white">
              <div className="flex items-center gap-3">
                <button
                  onClick={goHome}
                  className="p-2.5 rounded-xl bg-white/15 hover:bg-white/25 transition cursor-pointer"
                  aria-label={t.backToMap}
                >
                  <ArrowLeft className="w-5 h-5" />
                </button>
                <div>
                  <span className="text-xs font-extrabold uppercase tracking-wider text-teal-300">
                    {t.islandLabel(activeIsland.number, gradeIslands.length)}
                  </span>
                  <h1 className="font-display text-2xl sm:text-3xl font-bold leading-tight">
                    {lang === 'en' && activeIsland.nameEn ? activeIsland.nameEn : activeIsland.name}
                  </h1>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-2 bg-slate-950/60 p-1.5 rounded-2xl border border-white/15">
                <button
                  onClick={() => {
                    playClick();
                    setIslandTab('theory');
                  }}
                  className={`btn-tactile px-4 py-2.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
                    islandTab === 'theory'
                      ? 'bg-amber-400 text-slate-950 shadow'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <BookOpen className="w-4 h-4" />
                  {t.bookTab}
                </button>
                <button
                  onClick={() => {
                    playClick();
                    setIslandTab('practice');
                  }}
                  className={`btn-tactile px-4 py-2.5 rounded-xl font-extrabold text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
                    islandTab === 'practice'
                      ? 'bg-emerald-400 text-slate-950 shadow'
                      : 'text-slate-200 hover:bg-white/10'
                  }`}
                >
                  <Swords className="w-4 h-4" />
                  {t.practiceTab}
                </button>
              </div>
            </div>

            {islandTab === 'theory' ? (
              <TheoryView
                island={activeIsland}
                lang={lang}
                playfulMode={activeGrade.playfulMode}
                onStartPractice={() => {
                  playClick();
                  setIslandTab('practice');
                  window.scrollTo({ top: 0, behavior: 'smooth' });
                }}
              />
            ) : (
              <PracticeArena
                island={activeIsland}
                playfulMode={activeGrade.playfulMode}
                lang={lang}
                onEarnStar={handleEarnStar}
                onRecordMistake={handleRecordMistake}
                onCompleteRound={handleCompleteRound}
                onOpenScratchpad={() => setScratchpadOpen(true)}
                onBackToMap={goHome}
              />
            )}
          </div>
        )}

        {view === 'revancha' && (
          <RevanchaMode
            mistakes={progress.mistakes}
            onResolveMistake={handleResolveMistake}
            onRotateMistake={handleRotateMistake}
            onEarnStar={handleEarnStar}
            onOpenScratchpad={() => setScratchpadOpen(true)}
            onBackToMap={goHome}
          />
        )}

        {view === 'exam' && (
          <ExamSimulator
            gradeId={activeGrade.id}
            lang={lang}
            playfulMode={activeGrade.playfulMode}
            onEarnStar={handleEarnStar}
            onRecordMistake={handleRecordMistake}
            onOpenScratchpad={() => setScratchpadOpen(true)}
            onReviewIsland={(islId) => openIsland(islId, 'theory')}
            onBackToMap={goHome}
          />
        )}
      </main>

      <Scratchpad isOpen={scratchpadOpen} onClose={() => setScratchpadOpen(false)} />
    </div>
  );
}
