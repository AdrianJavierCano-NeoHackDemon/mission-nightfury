import React, { useEffect, useState } from 'react';
import { Award, Star, RotateCw, ArrowRight, Printer, CheckCircle2, AlertTriangle } from 'lucide-react';
import { getIslandsForGrade } from '../data/curriculum.js';
import ToothlessAvatar from './svg/ToothlessAvatar.jsx';
import PlasmaBurst from './PlasmaBurst.jsx';
import { playVictory } from '../utils/soundEngine.js';

export default function DiplomaModal({
  results,
  gradeId = 'grade4',
  lang = 'es',
  onReviewIsland,
  onRetakeExam,
  onBackToMap,
}) {
  const ISLANDS = getIslandsForGrade(gradeId);
  const [studentName, setStudentName] = useState(lang === 'en' ? 'Dragon Rider' : 'Jinete de Dragones');

  useEffect(() => {
    playVictory();
  }, []);
  const pctTotal = Math.round((results.correct / Math.max(results.total, 1)) * 100);
  const dateStr = new Date().toLocaleDateString('es-AR', {
    day: 'numeric',
    month: 'long',
    year: 'numeric',
  });

  const getRank = () => {
    if (pctTotal >= 90) return 'Leyenda Suprema de Dragones';
    if (pctTotal >= 75) return 'Jinete Oficial de Furia Nocturna';
    if (pctTotal >= 60) return 'Jinete Valiente en Ascenso';
    return 'Aprendiz de Dragones';
  };

  const weakAxes = ISLANDS.filter((isl) => {
    const stat = results.byAxis[isl.id];
    if (!stat || stat.total === 0) return false;
    return stat.correct / stat.total < 0.75;
  });

  return (
    <div className="space-y-6 animate-pop max-w-4xl mx-auto">
      <PlasmaBurst burstKey={results.correct + '-' + results.total} />
      <div className="relative rounded-3xl bg-gradient-to-b from-[#FFFDF5] via-[#FFF9E6] to-[#FEF3C7] border-4 border-amber-400 shadow-2xl p-6 sm:p-9 text-slate-900 overflow-hidden">
        <div className="absolute top-3 left-3 w-8 h-8 border-t-4 border-l-4 border-amber-500 rounded-tl-xl" />
        <div className="absolute top-3 right-3 w-8 h-8 border-t-4 border-r-4 border-amber-500 rounded-tr-xl" />
        <div className="absolute bottom-3 left-3 w-8 h-8 border-b-4 border-l-4 border-amber-500 rounded-bl-xl" />
        <div className="absolute bottom-3 right-3 w-8 h-8 border-b-4 border-r-4 border-amber-500 rounded-br-xl" />

        <div className="text-center">
          <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-amber-200/80 border border-amber-400 text-amber-950 font-extrabold text-xs uppercase tracking-widest mb-3">
            <Award className="w-4 h-4 text-amber-700" />
            Academia de Dragones · Certificación Oficial
          </div>

          <h2 className="font-display text-3xl sm:text-5xl font-bold text-indigo-950">
            Diploma Oficial de Jinete de Dragones
          </h2>

          <p className="text-base sm:text-lg font-bold text-slate-600 mt-3">
            Se otorga con orgullo y fuego de plasma a:
          </p>

          <div className="my-3 inline-block px-6 py-2 rounded-2xl bg-gradient-to-r from-emerald-600 via-teal-600 to-indigo-600 shadow-lg">
            <input
              type="text"
              value={studentName}
              onChange={(e) => setStudentName(e.target.value)}
              placeholder="Escribí tu nombre"
              aria-label="Nombre para el diploma"
              className="font-display text-3xl sm:text-4xl font-bold text-white bg-transparent text-center outline-none w-full max-w-md placeholder:text-white/70"
            />
          </div>
          <p className="text-xs font-semibold text-slate-500 -mt-1 print:hidden">
            Tocá arriba para escribir tu nombre antes de imprimir
          </p>

          <p className="text-lg sm:text-xl font-extrabold text-amber-900 mt-2">
            Rango alcanzado: <span className="underline decoration-amber-500">{getRank()}</span>
          </p>

          <div className="flex flex-col sm:flex-row items-center justify-center gap-5 my-5">
            <ToothlessAvatar mood="celebrating" size={120} className="animate-float" />
            <div className="bg-white/90 border-2 border-amber-300 rounded-2xl px-6 py-4 text-left space-y-1.5 shadow-xs">
              <div className="text-sm font-bold text-slate-600">
                Gran Prueba de Vuelo ({results.mode === 'full' ? 'Completo · 20 preguntas' : 'Corto · 10 preguntas'})
              </div>
              <div className="text-3xl font-black text-emerald-700">
                {results.correct} / {results.total} correctas ({pctTotal}%)
              </div>
              <div className="flex items-center gap-1.5 text-amber-700 font-extrabold text-sm">
                <Star className="w-4 h-4 fill-amber-400 text-amber-500" />+{results.correct * 2} Estrellas de Dragón ganadas
              </div>
              <div className="text-xs font-bold text-slate-500">Emitido el {dateStr} · Firmado por Chimuelo 🐉</div>
            </div>
          </div>
        </div>
      </div>

      <div className="berk-card rounded-3xl p-5 sm:p-7">
        <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
          <div>
            <h3 className="font-display text-2xl font-bold text-slate-900">
              📊 Tabla de Rendimiento por Eje
            </h3>
            <p className="text-sm font-bold text-slate-600">
              Mirá cómo te fue en cada tema para saber qué isla conviene repasar un poquito más.
            </p>
          </div>
          <button
            onClick={() => window.print()}
            className="btn-tactile px-4 py-2 rounded-xl bg-slate-100 hover:bg-slate-200 text-slate-800 border border-slate-300 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
          >
            <Printer className="w-4 h-4" />
            Imprimir diploma
          </button>
        </div>

        <div className="overflow-x-auto">
          <table className="w-full text-left border-collapse">
            <thead>
              <tr className="border-b-2 border-slate-200 text-xs uppercase tracking-wider text-slate-500">
                <th className="py-3 pr-3 font-extrabold">Eje / Isla</th>
                <th className="py-3 px-3 font-extrabold text-center">Aciertos</th>
                <th className="py-3 px-3 font-extrabold">Porcentaje</th>
                <th className="py-3 pl-3 font-extrabold text-right">Recomendación</th>
              </tr>
            </thead>
            <tbody className="divide-y divide-slate-200">
              {ISLANDS.map((isl) => {
                const stat = results.byAxis[isl.id] || { correct: 0, total: 0 };
                const pct = stat.total > 0 ? Math.round((stat.correct / stat.total) * 100) : 0;
                const isStrong = pct >= 75;
                const isMid = pct >= 50 && pct < 75;

                return (
                  <tr key={isl.id} className="hover:bg-slate-50/70">
                    <td className="py-3.5 pr-3">
                      <div className="font-extrabold text-slate-900 text-base">
                        Isla {isl.number}: {isl.shortName}
                      </div>
                      <div className="text-xs font-bold text-slate-500">{isl.subtitle}</div>
                    </td>
                    <td className="py-3.5 px-3 text-center font-black text-lg text-slate-800">
                      {stat.correct} / {stat.total}
                    </td>
                    <td className="py-3.5 px-3 min-w-[150px]">
                      <div className="flex items-center gap-2">
                        <div className="flex-1 h-3 rounded-full bg-slate-200 overflow-hidden">
                          <div
                            className={`h-full rounded-full ${
                              isStrong ? 'bg-emerald-500' : isMid ? 'bg-amber-500' : 'bg-rose-500'
                            }`}
                            style={{ width: `${pct}%` }}
                          />
                        </div>
                        <span className="font-black text-sm w-11 text-right text-slate-800">{pct}%</span>
                      </div>
                    </td>
                    <td className="py-3.5 pl-3 text-right">
                      {isStrong ? (
                        <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-extrabold text-xs">
                          <CheckCircle2 className="w-3.5 h-3.5" />
                          ¡Dominado!
                        </span>
                      ) : (
                        <button
                          onClick={() => onReviewIsland(isl.id)}
                          className="btn-tactile inline-flex items-center gap-1 px-3 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-950 border border-amber-300 font-extrabold text-xs cursor-pointer"
                        >
                          <AlertTriangle className="w-3.5 h-3.5 text-amber-700" />
                          Repasar Isla {isl.number}
                          <ArrowRight className="w-3.5 h-3.5" />
                        </button>
                      )}
                    </td>
                  </tr>
                );
              })}
            </tbody>
          </table>
        </div>

        {weakAxes.length > 0 ? (
          <div className="mt-4 p-4 rounded-2xl bg-amber-50 border-2 border-amber-200 text-amber-950 text-sm font-bold">
            💡 <strong>Consejo de Chimuelo:</strong> Conviene repasar un poquito{' '}
            {weakAxes.map((w) => w.name).join(' y ')}. Además, las preguntas que fallaste ya se guardaron en el{' '}
            <strong>Modo Revancha</strong>.
          </div>
        ) : (
          <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 text-sm font-bold">
            🌟 <strong>¡Impresionante!</strong> Dominás los 5 ejes para tu evaluación integradora.
          </div>
        )}

        <div className="flex flex-col sm:flex-row items-center justify-center gap-3 mt-6">
          <button
            onClick={onRetakeExam}
            className="btn-tactile w-full sm:w-auto px-7 py-3.5 rounded-2xl font-display text-lg font-bold text-white bg-gradient-to-r from-violet-600 to-indigo-600 shadow flex items-center justify-center gap-2 cursor-pointer"
          >
            <RotateCw className="w-5 h-5" />
            Hacer otro simulacro nuevo
          </button>
          <button
            onClick={onBackToMap}
            className="btn-tactile w-full sm:w-auto px-7 py-3.5 rounded-2xl font-display text-lg font-bold text-slate-800 bg-slate-200 hover:bg-slate-300 cursor-pointer"
          >
            Volver al Mapa de Islas
          </button>
        </div>
      </div>
    </div>
  );
}
