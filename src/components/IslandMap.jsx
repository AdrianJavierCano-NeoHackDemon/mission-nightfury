import React, { useState } from 'react';
import {
  Compass,
  Zap,
  Box,
  Ruler,
  BarChart3,
  BookOpen,
  Swords,
  Flame,
  Trophy,
  Star,
  Award,
  RotateCcw,
  CheckCircle2,
  Lock,
} from 'lucide-react';
import { GRADES, getIslandsForGrade } from '../data/curriculum.js';
import { UI_TEXT } from '../i18n/translations.js';
import ToothlessAvatar from './svg/ToothlessAvatar.jsx';

const ICON_MAP = {
  compass: Compass,
  zap: Zap,
  box: Box,
  ruler: Ruler,
  'bar-chart': BarChart3,
};

export default function IslandMap({
  activeGrade,
  onSelectGrade,
  progress,
  lang = 'es',
  onSelectIsland,
  onOpenRevancha,
  onOpenExam,
  onResetProgress,
}) {
  const [confirmReset, setConfirmReset] = useState(false);
  const t = UI_TEXT[lang] || UI_TEXT.es;
  const islands = getIslandsForGrade(activeGrade.id);

  const earnedBadgesCount = islands.filter((isl) => progress.badges?.[isl.id]).length;
  const mistakeCount = progress.mistakes?.length || 0;
  const overallPercent =
    islands.length > 0 ? Math.round((earnedBadgesCount / islands.length) * 100) : 0;

  const gradeTitle = lang === 'en' ? activeGrade.nameEn : activeGrade.nameEs;

  return (
    <div className="space-y-6 animate-pop">
      {/* Hero de bienvenida con Chimuelo */}
      <section className="relative overflow-hidden rounded-3xl bg-gradient-to-br from-indigo-950/90 via-slate-900/90 to-violet-950/90 border-2 border-violet-400/35 p-5 sm:p-7 text-white shadow-2xl">
        <div className="pointer-events-none absolute inset-0 overflow-hidden" aria-hidden="true">
          <span className="star-twinkle absolute top-4 left-12 text-amber-300 text-xs">✦</span>
          <span className="star-twinkle absolute top-10 right-24 text-teal-300 text-sm" style={{ animationDelay: '0.9s' }}>✦</span>
          <span className="star-twinkle absolute bottom-8 left-1/3 text-violet-300 text-xs" style={{ animationDelay: '1.6s' }}>✦</span>
          <span className="star-twinkle absolute top-6 left-1/2 text-emerald-300 text-xs" style={{ animationDelay: '2.1s' }}>✦</span>

          <div className="berk-flyer absolute top-3 left-0 flex items-center gap-1 opacity-80">
            <span className="w-12 h-1 rounded-full bg-gradient-to-r from-transparent via-violet-400 to-teal-300 blur-[1px]" />
            <svg width="46" height="24" viewBox="0 0 60 32" fill="none">
              <path d="M5 17 L13 14 L12 21 Z" fill="#EF4444" />
              <path d="M12 17 Q24 15 36 16 Q46 15 54 13 Q48 19 36 19 Q24 19 12 17 Z" fill="#0F172A" stroke="#38BDF8" strokeWidth="1" />
              <path d="M26 16 Q32 2 44 5 Q38 14 35 16 Z" fill="#1E293B" stroke="#34D399" strokeWidth="1" />
              <path d="M28 18 Q32 29 42 26 Q38 20 35 18 Z" fill="#1E293B" stroke="#34D399" strokeWidth="1" />
              <circle cx="48" cy="14.5" r="1.4" fill="#34D399" />
            </svg>
          </div>
        </div>

        <div className="relative z-10 flex flex-col md:flex-row items-center gap-5">
          <div className="shrink-0 flex flex-col items-center">
            <ToothlessAvatar
              mood={islands.length > 0 && earnedBadgesCount === islands.length ? 'celebrating' : 'happy'}
              size={140}
              className="animate-float"
            />
            <span className="mt-1 px-2.5 py-0.5 rounded-full bg-emerald-500/20 border border-emerald-400/35 text-[11px] font-extrabold text-emerald-200">
              {t.petDragon}
            </span>
          </div>

          <div className="flex-1 text-center md:text-left">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-emerald-400/20 text-emerald-300 border border-emerald-400/30 text-xs font-extrabold uppercase tracking-wider mb-2">
              {t.heroBadge}
            </span>
            <h1 className="font-display text-3xl sm:text-4xl font-bold leading-tight">
              {t.heroGreeting}
            </h1>
            <p className="text-slate-200 text-base sm:text-lg font-semibold mt-1.5 max-w-2xl">
              {t.heroSubtitle}
            </p>

            {activeGrade.ready && (
              <div className="mt-4 max-w-xl mx-auto md:mx-0">
                <div className="flex items-center justify-between text-xs sm:text-sm font-extrabold mb-1.5">
                  <span className="text-teal-300">
                    {t.progressLabel} ({gradeTitle})
                  </span>
                  <span className="text-amber-300">
                    {t.badgesOf(earnedBadgesCount, islands.length)} ({overallPercent}%)
                  </span>
                </div>
                <div className="h-3.5 rounded-full bg-slate-950/70 border border-white/15 overflow-hidden">
                  <div
                    className="h-full rounded-full bg-gradient-to-r from-emerald-400 via-teal-400 to-amber-400 transition-all duration-500"
                    style={{ width: `${Math.max(overallPercent, 4)}%` }}
                  />
                </div>
              </div>
            )}
          </div>

          <div className="grid grid-cols-2 md:grid-cols-1 gap-2.5 w-full md:w-44 shrink-0">
            <div className="rounded-2xl bg-amber-400/15 border border-amber-300/35 px-4 py-3 text-center">
              <div className="flex items-center justify-center gap-1.5 text-amber-300 font-black text-2xl">
                <Star className="w-6 h-6 fill-amber-400 text-amber-400" />
                {progress.stars || 0}
              </div>
              <div className="text-xs font-bold text-amber-100 mt-0.5">{t.starsLabel}</div>
            </div>
            <div className="rounded-2xl bg-emerald-400/15 border border-emerald-300/35 px-4 py-3 text-center">
              <div className="flex items-center justify-center gap-1.5 text-emerald-300 font-black text-2xl">
                <Award className="w-6 h-6 text-emerald-400" />
                {earnedBadgesCount}/{islands.length || 0}
              </div>
              <div className="text-xs font-bold text-emerald-100 mt-0.5">{t.badgesLabel}</div>
            </div>
          </div>
        </div>
      </section>

      {/* Selector de Grado (1.º a 7.º Grado) */}
      <section className="rounded-3xl bg-white/10 backdrop-blur-md border border-white/20 p-4 text-white">
        <div className="flex items-center justify-between mb-3 px-1">
          <h2 className="font-display text-lg sm:text-xl font-bold">{t.gradeSelectorTitle}</h2>
          <span className="text-xs font-bold text-teal-200 hidden sm:inline">
            {lang === 'en' ? activeGrade.topicsEn : activeGrade.topicsEs}
          </span>
        </div>

        <div className="grid grid-cols-2 sm:grid-cols-4 lg:grid-cols-7 gap-2">
          {GRADES.map((g) => {
            const isSelected = g.id === activeGrade.id;
            return (
              <button
                key={g.id}
                onClick={() => onSelectGrade(g.id)}
                className={`btn-tactile rounded-2xl p-2.5 text-center transition cursor-pointer border-2 ${
                  isSelected
                    ? `bg-gradient-to-br ${g.color} text-white border-white shadow-lg scale-[1.02]`
                    : g.ready
                    ? 'bg-slate-900/65 text-white border-emerald-400/40 hover:bg-slate-800/80'
                    : 'bg-slate-950/50 text-slate-300 border-white/10 hover:bg-slate-900/70'
                }`}
              >
                <div className="font-display text-base font-bold leading-tight">
                  {lang === 'en' ? g.nameEn : g.nameEs}
                </div>
                <div className="text-[11px] font-bold opacity-85">
                  {lang === 'en' ? g.ageRangeEn : g.ageRange}
                </div>
                <div className="mt-1">
                  {g.ready ? (
                    <span className="inline-block px-2 py-0.5 rounded-full text-[10px] font-black bg-black/25 text-emerald-200">
                      ✓ {t.gradeActive}
                    </span>
                  ) : (
                    <span className="inline-flex items-center gap-0.5 px-2 py-0.5 rounded-full text-[10px] font-bold bg-white/10 text-slate-300">
                      <Lock className="w-2.5 h-2.5" /> {t.gradeSoon}
                    </span>
                  )}
                </div>
              </button>
            );
          })}
        </div>
      </section>

      {/* Si el grado aún está en construcción */}
      {!activeGrade.ready ? (
        <section className="berk-card rounded-3xl p-7 text-center max-w-2xl mx-auto">
          <ToothlessAvatar mood="thinking" size={126} className="mx-auto animate-float" />
          <h2 className="font-display text-3xl font-bold text-slate-900 mt-2">
            {gradeTitle}: {t.gradeComingSoonTitle}
          </h2>
          <p className="text-base sm:text-lg font-bold text-slate-600 mt-2">
            {lang === 'en' ? activeGrade.topicsEn : activeGrade.topicsEs}
          </p>
          <p className="text-sm sm:text-base font-semibold text-slate-600 mt-2">
            {t.gradeComingSoonDesc}
          </p>
          <div className="flex flex-wrap justify-center gap-3 mt-6">
            <button
              onClick={() => onSelectGrade('grade1')}
              className="btn-tactile px-6 py-3 rounded-2xl font-display text-lg font-bold text-white bg-gradient-to-r from-pink-500 to-rose-500 shadow cursor-pointer"
            >
              {t.goToGrade1}
            </button>
            <button
              onClick={() => onSelectGrade('grade4')}
              className="btn-tactile px-6 py-3 rounded-2xl font-display text-lg font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 shadow cursor-pointer"
            >
              {t.goToGrade4}
            </button>
          </div>
        </section>
      ) : (
        <>
          {/* Acciones principales: Modo Revancha + Gran Prueba de Vuelo */}
          <section className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <button
              onClick={onOpenRevancha}
              className="btn-tactile text-left rounded-3xl p-5 bg-gradient-to-br from-rose-600 via-orange-600 to-amber-600 text-white shadow-xl border-2 border-orange-300/40 flex items-center justify-between gap-4 cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                  <Flame className="w-8 h-8 text-amber-200 fill-amber-300" />
                </div>
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-amber-100">
                    {t.revanchaTag}
                  </div>
                  <h2 className="font-display text-2xl font-bold leading-tight">
                    {t.revanchaTitle(mistakeCount)}
                  </h2>
                  <p className="text-sm font-semibold text-white/90 mt-0.5">
                    {mistakeCount > 0 ? t.revanchaHasErrors : t.revanchaEmpty}
                  </p>
                </div>
              </div>
            </button>

            <button
              onClick={onOpenExam}
              className="btn-tactile plasma-glow text-left rounded-3xl p-5 bg-gradient-to-br from-violet-600 via-indigo-600 to-cyan-600 text-white shadow-xl border-2 border-cyan-300/45 flex items-center justify-between gap-4 cursor-pointer group"
            >
              <div className="flex items-center gap-4">
                <div className="w-14 h-14 rounded-2xl bg-white/20 flex items-center justify-center shrink-0 group-hover:scale-105 transition">
                  <Trophy className="w-8 h-8 text-amber-300" />
                </div>
                <div>
                  <div className="text-xs font-extrabold uppercase tracking-wider text-cyan-100">
                    {t.examTag}
                  </div>
                  <h2 className="font-display text-2xl font-bold leading-tight">{t.examTitle}</h2>
                  <p className="text-sm font-semibold text-white/90 mt-0.5">{t.examSubtitle}</p>
                </div>
              </div>
            </button>
          </section>

          {/* Mapa de Islas del grado activo */}
          <section>
            <div className="flex items-center justify-between mb-3 px-1">
              <h2 className="font-display text-2xl sm:text-3xl font-bold text-white flex items-center gap-2">
                {t.islandsTitle(gradeTitle)}
              </h2>
              <span className="hidden sm:inline text-sm font-bold text-slate-300">
                {t.islandsHint}
              </span>
            </div>

            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-5">
              {islands.map((island) => {
                const Icon = ICON_MAP[island.icon] || Compass;
                const hasBadge = Boolean(progress.badges?.[island.id]);
                const roundsDone = progress.roundsByIsland?.[island.id] || 0;
                const islName = lang === 'en' && island.nameEn ? island.nameEn : island.name;
                const islSub = lang === 'en' && island.subtitleEn ? island.subtitleEn : island.subtitle;
                const badgeLabel = lang === 'en' && island.badgeNameEn ? island.badgeNameEn : island.badgeName;

                return (
                  <div
                    key={island.id}
                    className="berk-card rounded-3xl p-5 flex flex-col justify-between transition hover:-translate-y-1"
                  >
                    <div>
                      <div className="flex items-start justify-between gap-3 mb-3">
                        <div
                          className={`w-14 h-14 rounded-2xl bg-gradient-to-br ${island.color} text-white flex items-center justify-center shadow-md shrink-0`}
                        >
                          <Icon className="w-7 h-7" />
                        </div>
                        <div className="flex flex-col items-end gap-1">
                          <span className="px-2.5 py-0.5 rounded-full text-xs font-black bg-slate-200 text-slate-700">
                            {lang === 'en' ? `ISLAND ${island.number}` : `ISLA ${island.number}`}
                          </span>
                          {hasBadge ? (
                            <span className="inline-flex items-center gap-1 px-2.5 py-0.5 rounded-full text-xs font-extrabold bg-emerald-100 text-emerald-800 border border-emerald-300">
                              <CheckCircle2 className="w-3.5 h-3.5" />
                              {badgeLabel}
                            </span>
                          ) : (
                            <span className="text-xs font-bold text-slate-500">
                              {roundsDone > 0 ? t.roundsDone(roundsDone) : t.pendingMedal}
                            </span>
                          )}
                        </div>
                      </div>

                      <h3 className="font-display text-2xl font-bold text-slate-900 leading-tight">
                        {islName}
                      </h3>
                      <p className="text-sm font-bold text-slate-600 mt-1.5 leading-snug">{islSub}</p>
                    </div>

                    <div className="grid grid-cols-2 gap-2.5 mt-5 pt-4 border-t border-slate-200">
                      <button
                        onClick={() => onSelectIsland(island.id, 'theory')}
                        className="btn-tactile py-3 px-3 rounded-2xl bg-amber-100 hover:bg-amber-200 text-amber-950 border-2 border-amber-300 font-extrabold text-sm flex items-center justify-center gap-1.5 cursor-pointer"
                      >
                        <BookOpen className="w-4 h-4" />
                        {t.theoryBtn}
                      </button>
                      <button
                        onClick={() => onSelectIsland(island.id, 'practice')}
                        className={`btn-tactile py-3 px-3 rounded-2xl bg-gradient-to-r ${island.color} text-white font-extrabold text-sm shadow flex items-center justify-center gap-1.5 cursor-pointer hover:brightness-110`}
                      >
                        <Swords className="w-4 h-4" />
                        {t.practiceBtn}
                      </button>
                    </div>
                  </div>
                );
              })}
            </div>
          </section>

          {/* Medallero del grado */}
          <section className="rounded-3xl bg-white/8 backdrop-blur-md border border-white/15 p-5 text-white">
            <h3 className="font-display text-xl font-bold mb-3 flex items-center gap-2">
              {t.medalsTitle}
            </h3>
            <div className={`grid grid-cols-2 sm:grid-cols-${islands.length} gap-3`}>
              {islands.map((isl) => {
                const unlocked = Boolean(progress.badges?.[isl.id]);
                const badgeLabel = lang === 'en' && isl.badgeNameEn ? isl.badgeNameEn : isl.badgeName;
                const shortLabel = lang === 'en' && isl.shortNameEn ? isl.shortNameEn : isl.shortName;
                return (
                  <div
                    key={isl.id}
                    className={`rounded-2xl p-3 text-center border transition ${
                      unlocked
                        ? 'bg-emerald-500/20 border-emerald-400/50 text-white'
                        : 'bg-slate-900/50 border-white/10 text-slate-400 opacity-70'
                    }`}
                  >
                    <div className="text-2xl mb-1">{unlocked ? '🏅' : '🔒'}</div>
                    <div className="text-xs font-extrabold leading-tight">{badgeLabel}</div>
                    <div className="text-[11px] opacity-80 mt-0.5">{shortLabel}</div>
                  </div>
                );
              })}
            </div>
          </section>
        </>
      )}

      <footer className="flex flex-col sm:flex-row items-center justify-between gap-3 pt-2 pb-6 text-slate-400 text-xs">
        <span>{t.footerText}</span>

        {!confirmReset ? (
          <button
            onClick={() => setConfirmReset(true)}
            className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl text-slate-400 hover:text-rose-300 hover:bg-white/5 transition cursor-pointer"
          >
            <RotateCcw className="w-3.5 h-3.5" />
            {t.resetProgress}
          </button>
        ) : (
          <div className="flex items-center gap-2 bg-rose-950/90 border border-rose-500/50 px-3 py-1.5 rounded-xl text-rose-100">
            <span className="font-bold">{t.confirmResetText}</span>
            <button
              onClick={() => {
                onResetProgress();
                setConfirmReset(false);
              }}
              className="px-2.5 py-0.5 rounded-lg bg-rose-600 hover:bg-rose-500 text-white font-bold cursor-pointer"
            >
              {t.confirmResetYes}
            </button>
            <button
              onClick={() => setConfirmReset(false)}
              className="px-2.5 py-0.5 rounded-lg bg-slate-700 hover:bg-slate-600 text-white font-bold cursor-pointer"
            >
              {t.cancel}
            </button>
          </div>
        )}
      </footer>
    </div>
  );
}
