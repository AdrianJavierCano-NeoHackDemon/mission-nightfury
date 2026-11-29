import React from 'react';
import { BookOpen, Sparkles, ArrowRight, Volume2 } from 'lucide-react';
import { THEORY_DATA } from '../data/theoryData.js';
import { GRADE1_THEORY, GRADE2_THEORY } from '../data/curriculum.js';
import { UI_TEXT } from '../i18n/translations.js';
import { speakText } from '../utils/voiceEngine.js';
import ToothlessAvatar from './svg/ToothlessAvatar.jsx';
import GeometryShapes from './svg/GeometryShapes.jsx';
import RectangularGrid from './svg/RectangularGrid.jsx';
import BarChartSvg from './svg/BarChartSvg.jsx';

const PARALLELOGRAMS_LIST = [
  {
    key: 'cuadrado',
    name: 'Cuadrado',
    bullets: ['4 lados iguales', '4 ángulos iguales (rectos)'],
  },
  {
    key: 'rectangulo',
    name: 'Rectángulo',
    bullets: ['Lados iguales dos a dos', '4 ángulos iguales (rectos)'],
  },
  {
    key: 'rombo',
    name: 'Rombo',
    bullets: ['4 lados iguales', 'Ángulos iguales dos a dos'],
  },
  {
    key: 'romboide',
    name: 'Romboide',
    bullets: ['Lados iguales dos a dos', 'Ángulos iguales dos a dos'],
  },
];

const NON_PARALLELOGRAMS_LIST = [
  {
    key: 'trapecio',
    name: 'Trapecio',
    bullets: ['2 lados paralelos', 'Los otros 2 lados no son paralelos'],
  },
  {
    key: 'trapezoide',
    name: 'Trapezoide',
    bullets: ['0 lados paralelos', 'Ningún lado es paralelo a otro'],
  },
];

const POLYHEDRA_LIST = [
  { key: 'cubo', name: 'Cubo', stats: '6 caras · 8 vértices · 12 aristas' },
  { key: 'prisma_rectangular', name: 'Prisma rectangular', stats: '6 caras · 8 vértices · 12 aristas' },
  { key: 'prisma_triangular', name: 'Prisma triangular', stats: '5 caras · 6 vértices · 9 aristas' },
  { key: 'piramide_cuadrada', name: 'Pirámide de base cuadrada', stats: '5 caras · 5 vértices · 8 aristas' },
];

export default function TheoryView({ island, onStartPractice, lang = 'es', playfulMode = false }) {
  const t = UI_TEXT[lang] || UI_TEXT.es;
  const g1Raw = GRADE1_THEORY[island.id] || GRADE2_THEORY[island.id];
  const theory = g1Raw
    ? {
        intro: lang === 'en' ? g1Raw.introEn : g1Raw.introEs,
        sections: g1Raw.sections.map((s) => ({
          title: lang === 'en' ? s.titleEn : s.titleEs,
          description: lang === 'en' ? s.descriptionEn : s.descriptionEs,
          highlights: lang === 'en' ? s.highlightsEn : s.highlightsEs,
          tip: lang === 'en' ? s.tipEn : s.tipEs,
        })),
      }
    : THEORY_DATA[island.id];
  if (!theory) return null;

  const renderSectionVisual = (visualType) => {
    switch (visualType) {
      case 'place-value-table':
        return (
          <div className="mt-4 overflow-x-auto">
            <div className="grid grid-cols-4 gap-2 sm:gap-3 min-w-[300px]">
              {[
                { col: 'Unidad de Mil', short: 'UM', digit: '4', val: '4.000', bg: 'bg-emerald-100 border-emerald-400 text-emerald-950' },
                { col: 'Centena', short: 'C', digit: '5', val: '500', bg: 'bg-violet-100 border-violet-400 text-violet-950' },
                { col: 'Decena', short: 'D', digit: '2', val: '20', bg: 'bg-sky-100 border-sky-400 text-sky-950' },
                { col: 'Unidad', short: 'U', digit: '8', val: '8', bg: 'bg-amber-100 border-amber-400 text-amber-950' },
              ].map((cell) => (
                <div key={cell.short} className={`rounded-2xl border-2 p-3 text-center ${cell.bg}`}>
                  <div className="text-xs font-extrabold uppercase tracking-wide opacity-80">{cell.col}</div>
                  <div className="text-4xl font-black my-1">{cell.digit}</div>
                  <div className="text-sm font-extrabold bg-white/75 rounded-lg py-0.5 px-2 inline-block">
                    Vale {cell.val}
                  </div>
                </div>
              ))}
            </div>
            <div className="text-center font-extrabold text-slate-700 mt-3 space-y-1 text-base">
              <div>
                <span className="text-emerald-700">4 UM</span> +{' '}
                <span className="text-violet-700">5 C</span> +{' '}
                <span className="text-sky-700">2 D</span> +{' '}
                <span className="text-amber-700">8 U</span>
              </div>
              <div>
                4.000 + 500 + 20 + 8 = <span className="text-indigo-700 text-xl">4.528</span>
              </div>
            </div>
          </div>
        );

      case 'rectangular-grid-example':
        return (
          <div className="mt-4">
            <RectangularGrid rows={3} cols={5} icon="fish" showGuides={true} />
            <p className="text-center font-extrabold text-indigo-900 mt-2 text-lg">
              3 filas × 5 columnas = <span className="text-emerald-700 text-2xl">15 peces</span>
            </p>
          </div>
        );

      case 'vertical-mult-example':
        return (
          <div className="mt-4 flex flex-col sm:flex-row items-center justify-center gap-6 bg-slate-50 border-2 border-slate-200 rounded-2xl p-5">
            <div className="font-mono text-2xl font-black bg-white px-6 py-4 rounded-2xl border-2 border-indigo-200 shadow-xs text-right leading-relaxed">
              <div className="text-rose-600 text-base tracking-widest pr-4">+1 &nbsp;+2</div>
              <div className="text-slate-900 tracking-widest">&nbsp; 1 4 7</div>
              <div className="text-violet-700 tracking-widest border-b-4 border-slate-800 pb-1">× &nbsp;&nbsp;&nbsp; 3</div>
              <div className="text-emerald-700 tracking-widest pt-1">&nbsp; 4 4 1</div>
            </div>
            <ol className="text-sm sm:text-base font-bold text-slate-800 space-y-2 list-decimal list-inside">
              <li>
                Unidades: <span className="text-indigo-700">7 × 3 = 21</span> → pongo el <strong>1</strong> y me llevo <strong className="text-rose-600">2</strong>.
              </li>
              <li>
                Decenas: <span className="text-indigo-700">4 × 3 = 12</span>, más 2 = <strong>14</strong> → pongo el <strong>4</strong> y me llevo <strong className="text-rose-600">1</strong>.
              </li>
              <li>
                Centenas: <span className="text-indigo-700">1 × 3 = 3</span>, más 1 = <strong>4</strong> → resultado final: <strong className="text-emerald-700">441</strong>.
              </li>
            </ol>
          </div>
        );

      case 'quadrilaterals-gallery':
        return (
          <div className="mt-4 space-y-5">
            {/* Cabecera del árbol */}
            <div className="text-center">
              <div className="inline-block px-5 py-2 rounded-2xl bg-cyan-700 text-white font-display text-xl font-bold shadow-xs">
                CUADRILÁTEROS · Polígonos de 4 lados
              </div>
            </div>

            {/* Rama 1: PARALELOGRAMOS */}
            <div className="rounded-3xl bg-teal-50/80 border-2 border-teal-300 p-4">
              <div className="text-center mb-3">
                <span className="inline-block px-4 py-1 rounded-xl bg-teal-700 text-white font-display text-lg font-bold tracking-wide">
                  PARALELOGRAMOS
                </span>
                <p className="text-sm font-extrabold text-teal-900 mt-1">
                  • Tienen lados paralelos dos a dos (2 pares de lados paralelos)
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-3">
                {PARALLELOGRAMS_LIST.map((item) => (
                  <div
                    key={item.key}
                    className="bg-white rounded-2xl border-2 border-teal-200 p-3 flex flex-col items-center text-center shadow-xs"
                  >
                    <GeometryShapes shape={item.key} showLabels={false} size={145} />
                    <h4 className="w-full py-1 px-2 rounded-lg bg-amber-200/80 font-display text-base font-bold text-slate-900 mt-1">
                      {item.name}
                    </h4>
                    <ul className="text-xs font-bold text-slate-700 mt-2 space-y-1 text-left w-full px-1">
                      {item.bullets.map((b, i) => (
                        <li key={i}>• {b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>

            {/* Rama 2: NO PARALELOGRAMOS */}
            <div className="rounded-3xl bg-rose-50/80 border-2 border-rose-300 p-4">
              <div className="text-center mb-3">
                <span className="inline-flex items-center overflow-hidden rounded-xl font-display text-lg font-bold tracking-wide shadow-xs">
                  <span className="bg-rose-600 text-white px-3 py-1">NO</span>
                  <span className="bg-teal-700 text-white px-3 py-1">PARALELOGRAMOS</span>
                </span>
                <p className="text-sm font-extrabold text-rose-900 mt-1">
                  • No tienen lados paralelos dos a dos
                </p>
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 max-w-2xl mx-auto">
                {NON_PARALLELOGRAMS_LIST.map((item) => (
                  <div
                    key={item.key}
                    className="bg-white rounded-2xl border-2 border-rose-200 p-3 flex flex-col items-center text-center shadow-xs"
                  >
                    <GeometryShapes shape={item.key} showLabels={false} size={160} />
                    <h4 className="w-full py-1 px-2 rounded-lg bg-amber-200/80 font-display text-base font-bold text-slate-900 mt-1">
                      {item.name}
                    </h4>
                    <ul className="text-xs font-bold text-slate-700 mt-2 space-y-1 text-left w-full px-2">
                      {item.bullets.map((b, i) => (
                        <li key={i}>• {b}</li>
                      ))}
                    </ul>
                  </div>
                ))}
              </div>
            </div>
          </div>
        );

      case 'polyhedra-gallery':
        return (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-4">
            {POLYHEDRA_LIST.map((item) => (
              <div key={item.key} className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-col items-center text-center shadow-xs">
                <GeometryShapes shape={item.key} showLabels={true} size={220} />
                <h4 className="font-display text-lg font-bold text-slate-900 mt-1">{item.name}</h4>
                <span className="mt-1 inline-block px-3 py-1 rounded-full text-xs font-extrabold bg-indigo-50 text-indigo-800 border border-indigo-200">
                  {item.stats}
                </span>
              </div>
            ))}
          </div>
        );

      case 'measure-table':
        return (
          <div className="mt-4 grid grid-cols-1 sm:grid-cols-3 gap-3">
            {[
              { left: '1 km', right: '1.000 m', sub: 'Kilómetro a metros (× 1.000)', color: 'bg-amber-100 border-amber-400 text-amber-950' },
              { left: '1 m', right: '100 cm', sub: 'Metro a centímetros (× 100)', color: 'bg-emerald-100 border-emerald-400 text-emerald-950' },
              { left: '1 cm', right: '10 mm', sub: 'Centímetro a milímetros (× 10)', color: 'bg-sky-100 border-sky-400 text-sky-950' },
            ].map((row) => (
              <div key={row.left} className={`rounded-2xl border-2 p-4 text-center ${row.color}`}>
                <div className="text-2xl font-black">
                  {row.left} = {row.right}
                </div>
                <div className="text-xs font-extrabold mt-1 opacity-85">{row.sub}</div>
              </div>
            ))}
          </div>
        );

      case 'barchart-example':
        return (
          <div className="mt-4">
            <BarChartSvg
              title="Ejemplo: Peces que comió Chimuelo"
              yLabel="Peces"
              step={2}
              maxVal={12}
              showValuesOnBars={true}
              data={[
                { label: 'Lunes', value: 6 },
                { label: 'Martes', value: 10 },
                { label: 'Miércoles', value: 4 },
                { label: 'Jueves', value: 8 },
              ]}
            />
            <p className="text-center text-sm font-bold text-slate-700 mt-1">
              El martes comió más (10 peces). Entre el martes (10) y el miércoles (4) hay <strong>10 − 4 = 6 peces</strong> de diferencia.
            </p>
          </div>
        );

      default:
        return null;
    }
  };

  return (
    <div className="space-y-5 animate-pop">
      <div className="berk-card rounded-3xl p-5 sm:p-6 flex flex-col sm:flex-row items-center gap-4">
        <ToothlessAvatar mood="happy" size={102} className="shrink-0 animate-float" />
        <div className="flex-1">
          <div className="flex flex-wrap items-center gap-2 mb-2">
            <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full bg-amber-100 text-amber-900 font-extrabold text-xs uppercase tracking-wide">
              <BookOpen className="w-3.5 h-3.5" />
              {t.bookBadge}
            </span>
            {playfulMode && (
              <button
                type="button"
                onClick={() => speakText(theory.intro, lang)}
                className="btn-tactile px-3 py-1 rounded-full bg-sky-100 hover:bg-sky-200 text-sky-900 border border-sky-300 font-extrabold text-xs flex items-center gap-1 cursor-pointer"
              >
                <Volume2 className="w-3.5 h-3.5" />
                {t.listenBtn}
              </button>
            )}
          </div>
          <h2 className="font-display text-2xl sm:text-3xl font-bold text-slate-900">
            {lang === 'en' && island.nameEn ? island.nameEn : island.name}
          </h2>
          <p className="text-base sm:text-lg font-semibold text-slate-700 mt-1 leading-relaxed">{theory.intro}</p>
        </div>
      </div>

      {theory.sections.map((sec, idx) => (
        <div key={idx} className="berk-card rounded-3xl p-5 sm:p-6">
          <h3 className="font-display text-xl sm:text-2xl font-bold text-indigo-950 mb-2">{sec.title}</h3>
          <p className="text-base sm:text-lg font-semibold text-slate-700 leading-relaxed">{sec.description}</p>

          {sec.highlights && (
            <div className="mt-4 grid grid-cols-1 sm:grid-cols-2 gap-3">
              {sec.highlights.map((h, i) => (
                <div key={i} className="bg-white rounded-2xl border-2 border-slate-200 p-4 flex flex-col gap-1">
                  <span className="inline-block self-start px-3 py-1 rounded-xl bg-indigo-100 text-indigo-900 font-black text-base">
                    {h.label}
                  </span>
                  <p className="text-base font-bold text-slate-800 mt-1">{h.detail}</p>
                </div>
              ))}
            </div>
          )}

          {sec.visualType && renderSectionVisual(sec.visualType)}

          {sec.tip && (
            <div className="mt-4 p-4 rounded-2xl bg-emerald-50 border-2 border-emerald-300 text-emerald-950 flex items-start gap-3">
              <Sparkles className="w-5 h-5 text-emerald-600 shrink-0 mt-0.5" />
              <p className="text-sm sm:text-base font-bold leading-relaxed">{sec.tip}</p>
            </div>
          )}
        </div>
      ))}

      <div className="flex justify-center pt-2 pb-6">
        <button
          onClick={onStartPractice}
          className="btn-tactile w-full sm:w-auto px-10 py-5 rounded-3xl font-display text-2xl font-bold text-white bg-gradient-to-r from-emerald-500 via-teal-500 to-cyan-500 hover:brightness-110 shadow-xl shadow-emerald-950/40 flex items-center justify-center gap-3 cursor-pointer"
        >
          {t.understoodBtn}
          <ArrowRight className="w-7 h-7" />
        </button>
      </div>
    </div>
  );
}
