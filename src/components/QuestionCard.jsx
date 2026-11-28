import React, { useState, useEffect } from 'react';
import { Sparkles, CheckCircle2, XCircle, Pencil, ArrowRight, Volume2 } from 'lucide-react';
import RectangularGrid from './svg/RectangularGrid.jsx';
import GeometryShapes from './svg/GeometryShapes.jsx';
import BarChartSvg from './svg/BarChartSvg.jsx';
import { formatAr } from '../generators/numbersGen.js';
import { checkQuestionAnswer } from '../generators/index.js';
import { playHint, playClick } from '../utils/soundEngine.js';
import { speakText } from '../utils/voiceEngine.js';
import { UI_TEXT } from '../i18n/translations.js';

export default function QuestionCard({
  question,
  onSubmitAnswer,
  onOpenScratchpad,
  showHintButton = true,
  examMode = false,
  playfulMode = false,
  lang = 'es',
  feedback = null,
  onNext,
  nextLabel,
}) {
  const t = UI_TEXT[lang] || UI_TEXT.es;
  const [selectedChoice, setSelectedChoice] = useState('');
  const [inputVal, setInputVal] = useState('');
  const [seqValues, setSeqValues] = useState([]);
  const [posValues, setPosValues] = useState(['', '', '', '']);
  const [wpOperation, setWpOperation] = useState('');
  const [wpResult, setWpResult] = useState('');
  const [showHint, setShowHint] = useState(false);
  const [tappedEmojis, setTappedEmojis] = useState({});

  useEffect(() => {
    setSelectedChoice('');
    setInputVal('');
    setShowHint(false);
    setPosValues(['', '', '', '']);
    setWpOperation('');
    setWpResult('');
    setTappedEmojis({});
    if (question?.type === 'sequence-input') {
      const blanks = question.sequence.items.filter((x) => x === null).length;
      setSeqValues(Array(blanks).fill(''));
    } else {
      setSeqValues([]);
    }
  }, [question?.id]);

  if (!question) return null;

  const isAnswered = feedback !== null;

  const canSubmit = () => {
    if (isAnswered) return false;
    if (question.type === 'choice') return selectedChoice !== '';
    if (question.type === 'input') return inputVal.trim() !== '';
    if (question.type === 'sequence-input') {
      return seqValues.length > 0 && seqValues.every((v) => v.trim() !== '');
    }
    if (question.type === 'decompose-pos') {
      return posValues.every((v) => v.trim() !== '');
    }
    if (question.type === 'word-problem') {
      return wpOperation !== '' && wpResult.trim() !== '';
    }
    return false;
  };

  const handleSubmit = (e) => {
    if (e) e.preventDefault();
    if (!canSubmit()) return;
    let userValue;
    if (question.type === 'choice') userValue = selectedChoice;
    else if (question.type === 'input') userValue = inputVal;
    else if (question.type === 'decompose-pos') userValue = posValues;
    else if (question.type === 'word-problem') {
      userValue = { operation: wpOperation, result: wpResult };
    } else userValue = seqValues;

    const isCorrect = checkQuestionAnswer(question, userValue);
    onSubmitAnswer(isCorrect, userValue);
  };

  const renderVisual = () => {
    if (!question.visual) return null;
    const { kind, props } = question.visual;
    if (kind === 'grid') return <RectangularGrid {...props} />;
    if (kind === 'geometry') return <GeometryShapes {...props} />;
    if (kind === 'barchart') return <BarChartSvg {...props} />;

    if (kind === 'emoji-count') {
      return (
        <div className="my-4 p-4 rounded-3xl bg-sky-50 border-2 border-sky-200 flex flex-wrap justify-center gap-3">
          {Array.from({ length: props.count }).map((_, i) => {
            const isTapped = Boolean(tappedEmojis[i]);
            return (
              <button
                key={i}
                type="button"
                onClick={() => {
                  playClick();
                  setTappedEmojis((prev) => ({ ...prev, [i]: !prev[i] }));
                }}
                className={`w-14 h-14 rounded-2xl text-3xl flex items-center justify-center border-2 transition cursor-pointer ${
                  isTapped
                    ? 'bg-emerald-100 border-emerald-400 scale-110 shadow'
                    : 'bg-white border-sky-200 hover:scale-105'
                }`}
                title="Tocá para contar"
              >
                {props.emoji}
              </button>
            );
          })}
        </div>
      );
    }

    if (kind === 'emoji-add') {
      return (
        <div className="my-4 p-4 rounded-3xl bg-amber-50 border-2 border-amber-200 flex flex-wrap items-center justify-center gap-4">
          <div className="flex flex-wrap justify-center gap-1.5 bg-white px-3 py-2 rounded-2xl border border-amber-200">
            {Array.from({ length: props.a }).map((_, i) => (
              <span key={`a-${i}`} className="text-3xl">
                {props.emoji}
              </span>
            ))}
          </div>
          <span className="text-3xl font-black text-amber-600">+</span>
          <div className="flex flex-wrap justify-center gap-1.5 bg-white px-3 py-2 rounded-2xl border border-amber-200">
            {Array.from({ length: props.b }).map((_, i) => (
              <span key={`b-${i}`} className="text-3xl">
                {props.emoji}
              </span>
            ))}
          </div>
        </div>
      );
    }

    if (kind === 'simple-shape') {
      return (
        <div className="my-3 flex justify-center">
          <svg width="190" height="150" viewBox="0 0 190 150" className="select-none">
            {props.shape === 'cuadrado' && (
              <rect x="45" y="25" width="100" height="100" rx="6" fill="#A7F3D0" stroke="#059669" strokeWidth="5" />
            )}
            {props.shape === 'rectangulo' && (
              <rect x="20" y="38" width="150" height="76" rx="6" fill="#BFDBFE" stroke="#2563EB" strokeWidth="5" />
            )}
            {props.shape === 'triangulo' && (
              <polygon points="95,18 165,130 25,130" fill="#FDE68A" stroke="#D97706" strokeWidth="5" strokeLinejoin="round" />
            )}
            {props.shape === 'circulo' && (
              <circle cx="95" cy="75" r="52" fill="#FBCFE8" stroke="#DB2777" strokeWidth="5" />
            )}
            {props.shape === 'esfera' && (
              <g>
                <defs>
                  <radialGradient id="sphereGrad" cx="35%" cy="30%" r="65%">
                    <stop offset="0%" stopColor="#FEF08A" />
                    <stop offset="55%" stopColor="#F59E0B" />
                    <stop offset="100%" stopColor="#B45309" />
                  </radialGradient>
                </defs>
                <circle cx="95" cy="75" r="52" fill="url(#sphereGrad)" stroke="#92400E" strokeWidth="3.5" />
                <ellipse cx="95" cy="75" rx="52" ry="16" fill="none" stroke="#FEF3C7" strokeWidth="2.5" strokeDasharray="6 4" />
              </g>
            )}
            {props.shape === 'cilindro' && (
              <g>
                <path d="M52,38 L52,114 A43,16 0 0,0 138,114 L138,38 Z" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3.5" />
                <ellipse cx="95" cy="38" rx="43" ry="16" fill="#E0F2FE" stroke="#0369A1" strokeWidth="3.5" />
              </g>
            )}
            {props.shape === 'cubo' && (
              <g>
                <polygon points="48,52 78,26 142,26 112,52" fill="#A7F3D0" stroke="#047857" strokeWidth="3.2" strokeLinejoin="round" />
                <polygon points="112,52 142,26 142,92 112,118" fill="#6EE7B7" stroke="#047857" strokeWidth="3.2" strokeLinejoin="round" />
                <polygon points="48,52 112,52 112,118 48,118" fill="#D1FAE5" stroke="#047857" strokeWidth="3.5" strokeLinejoin="round" />
              </g>
            )}
          </svg>
        </div>
      );
    }

    if (kind === 'simple-table') {
      return (
        <div className="my-4 rounded-2xl bg-white border-2 border-indigo-200 overflow-hidden shadow-xs">
          <div className="divide-y divide-slate-200">
            {props.rows.map((row) => (
              <div key={row.label} className="flex items-center justify-between gap-3 px-4 py-3">
                <span className="font-extrabold text-base sm:text-lg text-slate-900 min-w-[95px]">
                  {row.label}
                </span>
                <div className="flex-1 flex flex-wrap gap-1.5">
                  {Array.from({ length: row.count }).map((_, i) => (
                    <span key={i} className="text-2xl sm:text-3xl">
                      {row.emoji}
                    </span>
                  ))}
                </div>
              </div>
            ))}
          </div>
        </div>
      );
    }

    return null;
  };

  const renderHighlightNumber = () => {
    if (!question.highlightNumber) return null;
    const { numStr, highlightIndex } = question.highlightNumber;
    return (
      <div className="flex items-center justify-center gap-1.5 my-4">
        {numStr.split('').map((ch, idx) => {
          if (ch === '.') {
            return (
              <span key={idx} className="text-4xl font-black text-slate-500 self-end pb-1">
                .
              </span>
            );
          }
          const isHL = idx === highlightIndex;
          return (
            <span
              key={idx}
              className={`w-14 h-16 sm:w-16 sm:h-18 rounded-2xl flex items-center justify-center text-4xl font-black border-3 transition ${
                isHL
                  ? 'bg-emerald-100 border-emerald-500 text-emerald-800 scale-110 shadow-md ring-4 ring-emerald-200'
                  : 'bg-slate-100 border-slate-300 text-slate-800'
              }`}
            >
              {ch}
            </span>
          );
        })}
      </div>
    );
  };

  let blankCursor = 0;

  return (
    <div className="berk-card rounded-3xl p-5 sm:p-7 animate-pop">
      <div className="flex flex-wrap items-center justify-between gap-2 mb-4">
        <span className="inline-flex items-center px-3 py-1 rounded-full text-xs font-extrabold uppercase tracking-wide bg-indigo-100 text-indigo-800">
          {question.islandName} · Nivel {question.level}
        </span>

        <div className="flex items-center gap-2">
          {playfulMode && (
            <button
              type="button"
              onClick={() => speakText(question.prompt, lang)}
              className="btn-tactile px-3.5 py-1.5 rounded-xl bg-sky-100 hover:bg-sky-200 text-sky-900 border border-sky-300 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Volume2 className="w-4 h-4 text-sky-600" />
              {t.listenBtn}
            </button>
          )}

          {(question.allowScratchpad || examMode) && onOpenScratchpad && (
            <button
              type="button"
              onClick={onOpenScratchpad}
              className="btn-tactile px-3.5 py-1.5 rounded-xl bg-amber-100 hover:bg-amber-200 text-amber-900 border border-amber-300 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Pencil className="w-4 h-4" />
              {t.scratchpadBtn}
            </button>
          )}

          {showHintButton && !examMode && !isAnswered && (
            <button
              type="button"
              onClick={() => {
                setShowHint((v) => {
                  if (!v) playHint();
                  return !v;
                });
              }}
              className="btn-tactile px-3.5 py-1.5 rounded-xl bg-violet-100 hover:bg-violet-200 text-violet-900 border border-violet-300 font-bold text-sm flex items-center gap-1.5 cursor-pointer"
            >
              <Sparkles className="w-4 h-4 text-violet-600" />
              {showHint ? t.hideHintBtn : t.hintBtn}
            </button>
          )}
        </div>
      </div>

      <h3 className="text-xl sm:text-2xl font-extrabold text-slate-900 leading-snug mb-3">
        {question.prompt}
      </h3>

      {question.subPrompt && (
        <div className="my-4 px-5 py-4 rounded-2xl bg-indigo-50/80 border-2 border-indigo-200 text-center">
          <p className="text-2xl sm:text-3xl font-black text-indigo-950 tracking-wide">
            {question.subPrompt}
          </p>
        </div>
      )}

      {renderHighlightNumber()}
      {renderVisual()}

      {showHint && !isAnswered && (
        <div className="my-4 p-4 rounded-2xl bg-violet-50 border-2 border-violet-300 text-violet-950 text-base font-semibold flex items-start gap-3 animate-pop">
          <span className="text-xl leading-none">🐉</span>
          <div>
            <span className="font-extrabold text-violet-700 block text-xs uppercase tracking-wider mb-0.5">
              Pista de plasma de Chimuelo
            </span>
            {question.hint}
          </div>
        </div>
      )}

      <form onSubmit={handleSubmit} className="mt-5">
        {question.type === 'choice' && (
          <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
            {question.options.map((opt) => {
              const isSelected = selectedChoice === opt;
              const isCorrectOpt = isAnswered && opt === question.answer;
              const isWrongSelected = isAnswered && isSelected && !feedback.isCorrect;

              let btnStyle = 'bg-white hover:bg-indigo-50 border-slate-300 text-slate-900';
              if (isSelected && !isAnswered) {
                btnStyle = 'bg-indigo-600 border-indigo-700 text-white shadow-md ring-3 ring-indigo-200';
              } else if (isCorrectOpt && !examMode) {
                btnStyle = 'bg-emerald-100 border-emerald-500 text-emerald-950 ring-2 ring-emerald-300';
              } else if (isWrongSelected && !examMode) {
                btnStyle = 'bg-rose-100 border-rose-500 text-rose-950';
              }

              return (
                <button
                  key={opt}
                  type="button"
                  disabled={isAnswered}
                  onClick={() => setSelectedChoice(opt)}
                  className={`btn-tactile w-full text-left px-5 py-4 rounded-2xl border-2 font-extrabold text-lg transition cursor-pointer disabled:cursor-default ${btnStyle}`}
                >
                  {opt}
                </button>
              );
            })}
          </div>
        )}

        {question.type === 'input' && (
          <div className="flex flex-col sm:flex-row items-center justify-center gap-3">
            <div className="flex items-center gap-2 w-full sm:w-auto">
              <input
                type="text"
                inputMode="numeric"
                disabled={isAnswered}
                value={inputVal}
                onChange={(e) => setInputVal(e.target.value)}
                placeholder={question.inputPlaceholder || 'Escribí tu respuesta'}
                autoFocus
                className="w-full sm:w-64 px-5 py-4 text-center text-2xl font-black rounded-2xl bg-white border-3 border-indigo-300 text-slate-900 focus:outline-none focus:border-emerald-500 focus:ring-4 focus:ring-emerald-100 disabled:bg-slate-100"
              />
              {question.inputSuffix && (
                <span className="text-2xl font-black text-indigo-800">{question.inputSuffix}</span>
              )}
            </div>
          </div>
        )}

        {question.type === 'word-problem' && question.problem && (
          <div className="space-y-4 my-2">
            {/* 1. DATOS y 2. PREGUNTA */}
            <div className="grid grid-cols-1 sm:grid-cols-2 gap-3">
              <div className="rounded-2xl bg-sky-50 border-2 border-sky-200 p-4">
                <div className="text-xs font-black uppercase tracking-wider text-sky-800 mb-1.5">
                  📌 Datos
                </div>
                <ul className="space-y-1 text-base font-extrabold text-slate-800">
                  {question.problem.datos.map((d, i) => (
                    <li key={i} className="flex items-start gap-2">
                      <span className="text-sky-600">•</span>
                      <span>{d}</span>
                    </li>
                  ))}
                </ul>
              </div>

              <div className="rounded-2xl bg-amber-50 border-2 border-amber-300 p-4 flex flex-col justify-center">
                <div className="text-xs font-black uppercase tracking-wider text-amber-800 mb-1.5">
                  ❓ Pregunta
                </div>
                <p className="text-lg font-black text-amber-950 leading-snug">
                  {question.problem.pregunta}
                </p>
              </div>
            </div>

            {/* 3. OPERACIÓN */}
            <div className="rounded-2xl bg-violet-50/70 border-2 border-violet-200 p-4">
              <div className="text-xs font-black uppercase tracking-wider text-violet-800 mb-2">
                🧮 Operación (elegí qué cuenta resuelve el problema)
              </div>
              <div className="grid grid-cols-1 sm:grid-cols-3 gap-2.5">
                {question.problem.operationOptions.map((op) => {
                  const isSel = wpOperation === op;
                  const isCorrectOp = isAnswered && op === question.problem.operationAnswer;
                  const isWrongSel = isAnswered && isSel && op !== question.problem.operationAnswer;

                  let style = 'bg-white hover:bg-violet-100 border-violet-300 text-slate-900';
                  if (isSel && !isAnswered) {
                    style = 'bg-violet-600 border-violet-700 text-white shadow ring-3 ring-violet-200';
                  } else if (isCorrectOp && !examMode) {
                    style = 'bg-emerald-100 border-emerald-500 text-emerald-950';
                  } else if (isWrongSel && !examMode) {
                    style = 'bg-rose-100 border-rose-500 text-rose-950';
                  }

                  return (
                    <button
                      key={op}
                      type="button"
                      disabled={isAnswered}
                      onClick={() => setWpOperation(op)}
                      className={`btn-tactile px-4 py-3 rounded-xl border-2 font-extrabold text-base transition cursor-pointer disabled:cursor-default ${style}`}
                    >
                      {op}
                    </button>
                  );
                })}
              </div>
            </div>

            {/* 4. RESULTADO */}
            <div className="rounded-2xl bg-emerald-50/80 border-2 border-emerald-300 p-4">
              <div className="text-xs font-black uppercase tracking-wider text-emerald-800 mb-2">
                ✅ Resultado
              </div>
              <div className="flex flex-wrap items-center gap-3">
                <input
                  type="text"
                  inputMode="numeric"
                  disabled={isAnswered}
                  value={wpResult}
                  onChange={(e) => setWpResult(e.target.value)}
                  placeholder={question.inputPlaceholder || 'Escribí el número'}
                  className="w-full sm:w-56 px-5 py-3.5 text-center text-2xl font-black rounded-2xl bg-white border-3 border-emerald-400 text-slate-900 focus:outline-none focus:border-emerald-600 focus:ring-4 focus:ring-emerald-100 disabled:bg-slate-100"
                />
                <span className="text-xl font-black text-emerald-900">
                  {question.problem.unit}
                </span>
              </div>
            </div>
          </div>
        )}

        {question.type === 'decompose-pos' && (
          <div className="my-3">
            <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3">
              {[
                {
                  code: 'UM',
                  label: 'Unidad de Mil',
                  box: 'bg-emerald-50 border-emerald-400 focus:border-emerald-600 text-emerald-950',
                  badge: 'bg-emerald-100 text-emerald-800',
                },
                {
                  code: 'C',
                  label: 'Centena',
                  box: 'bg-violet-50 border-violet-400 focus:border-violet-600 text-violet-950',
                  badge: 'bg-violet-100 text-violet-800',
                },
                {
                  code: 'D',
                  label: 'Decena',
                  box: 'bg-sky-50 border-sky-400 focus:border-sky-600 text-sky-950',
                  badge: 'bg-sky-100 text-sky-800',
                },
                {
                  code: 'U',
                  label: 'Unidad',
                  box: 'bg-amber-50 border-amber-400 focus:border-amber-600 text-amber-950',
                  badge: 'bg-amber-100 text-amber-800',
                },
              ].map((slot, idx) => (
                <React.Fragment key={slot.code}>
                  <div className="flex flex-col items-center gap-1.5">
                    <div className="flex items-center gap-1.5">
                      <input
                        type="text"
                        inputMode="numeric"
                        maxLength={2}
                        disabled={isAnswered}
                        value={posValues[idx] || ''}
                        onChange={(e) => {
                          const clean = e.target.value.replace(/[^0-9]/g, '').slice(-1);
                          const next = [...posValues];
                          next[idx] = clean;
                          setPosValues(next);
                        }}
                        placeholder="0"
                        autoFocus={idx === 0}
                        aria-label={slot.label}
                        className={`w-16 h-16 sm:w-18 sm:h-18 text-center text-3xl font-black rounded-2xl border-3 focus:outline-none focus:ring-4 focus:ring-indigo-100 disabled:opacity-75 ${slot.box}`}
                      />
                      <span className={`px-2.5 py-1.5 rounded-xl font-black text-lg ${slot.badge}`}>
                        {slot.code}
                      </span>
                    </div>
                    <span className="text-xs font-extrabold text-slate-600">{slot.label}</span>
                  </div>
                  {idx < 3 && (
                    <span className="text-2xl font-black text-slate-400 pb-5">+</span>
                  )}
                </React.Fragment>
              ))}
            </div>
            <p className="text-center text-xs sm:text-sm font-bold text-slate-500 mt-3">
              Completá cada casillero con un solo dígito (poné <strong>0</strong> si esa posición está vacía).
            </p>
          </div>
        )}

        {question.type === 'sequence-input' && (
          <div className="flex flex-wrap items-center justify-center gap-2 sm:gap-3 my-3">
            {question.sequence.items.map((val, idx) => {
              const isBlank = val === null;
              const myBlankIndex = isBlank ? blankCursor++ : -1;
              return (
                <React.Fragment key={idx}>
                  {isBlank ? (
                    <input
                      type="text"
                      inputMode="numeric"
                      disabled={isAnswered}
                      value={seqValues[myBlankIndex] || ''}
                      onChange={(e) => {
                        const next = [...seqValues];
                        next[myBlankIndex] = e.target.value;
                        setSeqValues(next);
                      }}
                      placeholder="?"
                      className="w-24 sm:w-28 px-2 py-3 text-center text-xl font-black rounded-2xl bg-amber-50 border-3 border-amber-400 text-slate-900 focus:outline-none focus:border-emerald-500 focus:bg-white disabled:bg-slate-100"
                    />
                  ) : (
                    <div className="px-4 py-3 rounded-2xl bg-slate-100 border-2 border-slate-300 text-xl font-black text-slate-800">
                      {formatAr(val)}
                    </div>
                  )}
                  {idx < question.sequence.items.length - 1 && (
                    <span className="text-xl font-black text-indigo-400">→</span>
                  )}
                </React.Fragment>
              );
            })}
          </div>
        )}

        {!isAnswered && (
          <div className="mt-6 flex justify-center">
            <button
              type="submit"
              disabled={!canSubmit()}
              className="btn-tactile w-full sm:w-auto min-w-[240px] px-8 py-4 rounded-2xl font-display text-xl font-bold text-white bg-gradient-to-r from-emerald-500 to-teal-600 hover:from-emerald-400 hover:to-teal-500 shadow-lg shadow-emerald-900/20 disabled:opacity-45 disabled:cursor-not-allowed cursor-pointer"
            >
              {examMode ? t.saveExamBtn : t.checkAnswerBtn}
            </button>
          </div>
        )}
      </form>

      {isAnswered && !examMode && (
        <div
          className={`mt-6 p-5 rounded-2xl border-2 animate-pop ${
            feedback.isCorrect
              ? 'bg-emerald-50 border-emerald-400 text-emerald-950'
              : 'bg-rose-50 border-rose-300 text-rose-950'
          }`}
        >
          <div className="flex items-start gap-3">
            {feedback.isCorrect ? (
              <CheckCircle2 className="w-7 h-7 text-emerald-600 shrink-0 mt-0.5" />
            ) : (
              <XCircle className="w-7 h-7 text-rose-600 shrink-0 mt-0.5" />
            )}
            <div className="flex-1">
              <p className="font-display text-xl font-bold mb-1">
                {feedback.isCorrect ? t.correctFeedback : t.wrongFeedback}
              </p>
              {!feedback.isCorrect && (
                <p className="text-base font-extrabold text-rose-800 mb-1">
                  {t.correctAnswerLabel} <span className="underline">{question.displayAnswer}</span>
                </p>
              )}
              <p className="text-base font-semibold leading-relaxed text-slate-800">
                {question.explanation}
              </p>
              {!feedback.isCorrect && (
                <p className="text-xs font-bold text-rose-700 mt-2">{t.savedToRevancha}</p>
              )}
            </div>
          </div>

          {onNext && (
            <div className="mt-4 flex justify-end">
              <button
                type="button"
                onClick={onNext}
                className="btn-tactile px-6 py-3 rounded-2xl font-display text-lg font-bold text-white bg-indigo-600 hover:bg-indigo-500 shadow flex items-center gap-2 cursor-pointer"
              >
                {nextLabel || t.nextExercise}
                <ArrowRight className="w-5 h-5" />
              </button>
            </div>
          )}
        </div>
      )}
    </div>
  );
}
