import React, { useRef, useState, useEffect } from 'react';
import { X, Eraser, Trash2, PenTool, Grid3X3 } from 'lucide-react';

export default function Scratchpad({ isOpen, onClose }) {
  const [tab, setTab] = useState('draw');
  const [penColor, setPenColor] = useState('#1E293B');
  const [isEraser, setIsEraser] = useState(false);

  const [operator, setOperator] = useState('×');
  const [carryRow, setCarryRow] = useState(['', '', '', '']);
  const [topRow, setTopRow] = useState(['', '', '', '']);
  const [bottomRow, setBottomRow] = useState(['', '', '', '']);
  const [resultRow, setResultRow] = useState(['', '', '', '', '']);

  const canvasRef = useRef(null);
  const drawingRef = useRef(false);
  const lastPointRef = useRef(null);

  useEffect(() => {
    if (!isOpen || tab !== 'draw') return;
    const canvas = canvasRef.current;
    if (!canvas) return;
    const ctx = canvas.getContext('2d');
    if (!canvas.dataset.inited) {
      drawGrid(ctx, canvas.width, canvas.height);
      canvas.dataset.inited = 'true';
    }
  }, [isOpen, tab]);

  const drawGrid = (ctx, w, h) => {
    ctx.fillStyle = '#FFFDF7';
    ctx.fillRect(0, 0, w, h);
    ctx.strokeStyle = '#E2E8F0';
    ctx.lineWidth = 1;
    const step = 24;
    for (let x = step; x < w; x += step) {
      ctx.beginPath();
      ctx.moveTo(x, 0);
      ctx.lineTo(x, h);
      ctx.stroke();
    }
    for (let y = step; y < h; y += step) {
      ctx.beginPath();
      ctx.moveTo(0, y);
      ctx.lineTo(w, y);
      ctx.stroke();
    }
  };

  const getPoint = (e) => {
    const canvas = canvasRef.current;
    const rect = canvas.getBoundingClientRect();
    return {
      x: ((e.clientX - rect.left) * canvas.width) / rect.width,
      y: ((e.clientY - rect.top) * canvas.height) / rect.height,
    };
  };

  const handlePointerDown = (e) => {
    e.currentTarget.setPointerCapture(e.pointerId);
    drawingRef.current = true;
    lastPointRef.current = getPoint(e);
  };

  const handlePointerMove = (e) => {
    if (!drawingRef.current) return;
    const canvas = canvasRef.current;
    const ctx = canvas.getContext('2d');
    const pt = getPoint(e);
    const prev = lastPointRef.current || pt;

    ctx.beginPath();
    ctx.moveTo(prev.x, prev.y);
    ctx.lineTo(pt.x, pt.y);
    ctx.lineCap = 'round';
    ctx.lineJoin = 'round';
    ctx.strokeStyle = isEraser ? '#FFFDF7' : penColor;
    ctx.lineWidth = isEraser ? 18 : 3.5;
    ctx.stroke();

    lastPointRef.current = pt;
  };

  const handlePointerUp = () => {
    drawingRef.current = false;
    lastPointRef.current = null;
  };

  const clearCanvas = () => {
    const canvas = canvasRef.current;
    if (!canvas) return;
    drawGrid(canvas.getContext('2d'), canvas.width, canvas.height);
  };

  const clearVertical = () => {
    setCarryRow(['', '', '', '']);
    setTopRow(['', '', '', '']);
    setBottomRow(['', '', '', '']);
    setResultRow(['', '', '', '', '']);
  };

  const updateCell = (setter, idx, val) => {
    const clean = val.slice(-1);
    setter((prev) => prev.map((v, i) => (i === idx ? clean : v)));
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex justify-end bg-slate-950/60 backdrop-blur-xs">
      <div className="w-full max-w-md bg-[#FFFDF7] h-full shadow-2xl border-l-4 border-violet-500 flex flex-col animate-pop">
        <div className="flex items-center justify-between px-5 py-4 bg-gradient-to-r from-indigo-900 to-violet-900 text-white">
          <div>
            <h3 className="font-display text-xl font-bold flex items-center gap-2">
              ✏️ Hoja Borrador
            </h3>
            <p className="text-xs text-violet-200">
              Usala para hacer cuentas y anotar lo que te llevás
            </p>
          </div>
          <button
            onClick={onClose}
            className="p-2 rounded-xl bg-white/15 hover:bg-white/25 transition cursor-pointer"
            aria-label="Cerrar hoja borrador"
          >
            <X className="w-5 h-5" />
          </button>
        </div>

        <div className="flex p-2 bg-slate-100 border-b border-slate-200 gap-2">
          <button
            onClick={() => setTab('draw')}
            className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
              tab === 'draw'
                ? 'bg-violet-600 text-white shadow'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <PenTool className="w-4 h-4" />
            Dibujar cuentas
          </button>
          <button
            onClick={() => setTab('vertical')}
            className={`flex-1 py-2.5 px-3 rounded-xl font-bold text-sm flex items-center justify-center gap-2 transition cursor-pointer ${
              tab === 'vertical'
                ? 'bg-violet-600 text-white shadow'
                : 'bg-white text-slate-700 hover:bg-slate-50 border border-slate-200'
            }`}
          >
            <Grid3X3 className="w-4 h-4" />
            Cuenta parada
          </button>
        </div>

        <div className="flex-1 overflow-y-auto p-4 flex flex-col">
          {tab === 'draw' ? (
            <div className="flex flex-col flex-1 gap-3">
              <div className="flex items-center justify-between bg-white p-2.5 rounded-xl border border-slate-200">
                <div className="flex items-center gap-2">
                  {[
                    { color: '#1E293B', label: 'Negro' },
                    { color: '#059669', label: 'Verde' },
                    { color: '#7C3AED', label: 'Violeta' },
                    { color: '#DC2626', label: 'Rojo (me llevo)' },
                  ].map((c) => (
                    <button
                      key={c.color}
                      onClick={() => {
                        setPenColor(c.color);
                        setIsEraser(false);
                      }}
                      title={c.label}
                      className={`w-7 h-7 rounded-full border-2 transition cursor-pointer ${
                        !isEraser && penColor === c.color
                          ? 'scale-115 border-amber-400 ring-2 ring-amber-300'
                          : 'border-slate-300'
                      }`}
                      style={{ backgroundColor: c.color }}
                    />
                  ))}
                  <button
                    onClick={() => setIsEraser((v) => !v)}
                    className={`ml-1 px-2.5 py-1.5 rounded-lg text-xs font-bold flex items-center gap-1 cursor-pointer border ${
                      isEraser
                        ? 'bg-amber-100 border-amber-400 text-amber-900'
                        : 'bg-slate-50 border-slate-200 text-slate-700 hover:bg-slate-100'
                    }`}
                  >
                    <Eraser className="w-3.5 h-3.5" />
                    Goma
                  </button>
                </div>
                <button
                  onClick={clearCanvas}
                  className="px-2.5 py-1.5 rounded-lg text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Limpiar
                </button>
              </div>

              <div className="flex-1 min-h-[340px] rounded-2xl border-2 border-slate-300 overflow-hidden bg-[#FFFDF7] touch-none">
                <canvas
                  ref={canvasRef}
                  width={390}
                  height={440}
                  onPointerDown={handlePointerDown}
                  onPointerMove={handlePointerMove}
                  onPointerUp={handlePointerUp}
                  onPointerCancel={handlePointerUp}
                  className="w-full h-full cursor-crosshair block"
                />
              </div>
              <p className="text-xs text-slate-500 text-center">
                Tip: Usá el lápiz rojo para anotar arriba lo que te llevás.
              </p>
            </div>
          ) : (
            <div className="flex flex-col gap-4">
              <div className="bg-amber-50 border border-amber-200 rounded-xl p-3 text-sm text-amber-900">
                Acomodá cada número en su columna (<strong>UM, C, D, U</strong>). Esta hoja es solo para pensar: ¡vos hacés el cálculo!
              </div>

              <div className="flex items-center justify-between">
                <div className="flex items-center gap-2">
                  <span className="text-sm font-bold text-slate-700">Signo:</span>
                  {['×', '+', '−'].map((op) => (
                    <button
                      key={op}
                      onClick={() => setOperator(op)}
                      className={`w-9 h-9 rounded-lg font-black text-lg cursor-pointer transition ${
                        operator === op
                          ? 'bg-violet-600 text-white shadow'
                          : 'bg-slate-100 text-slate-700 hover:bg-slate-200'
                      }`}
                    >
                      {op}
                    </button>
                  ))}
                </div>
                <button
                  onClick={clearVertical}
                  className="px-3 py-1.5 rounded-lg text-xs font-bold text-rose-700 bg-rose-50 hover:bg-rose-100 border border-rose-200 flex items-center gap-1 cursor-pointer"
                >
                  <Trash2 className="w-3.5 h-3.5" />
                  Vaciar
                </button>
              </div>

              <div className="bg-white rounded-2xl border-2 border-slate-200 p-4 shadow-inner">
                <div className="grid grid-cols-5 gap-2 mb-2 text-center text-xs font-extrabold">
                  <span className="text-slate-400"></span>
                  <span className="text-emerald-700 bg-emerald-50 rounded py-0.5">UM</span>
                  <span className="text-violet-700 bg-violet-50 rounded py-0.5">C</span>
                  <span className="text-sky-700 bg-sky-50 rounded py-0.5">D</span>
                  <span className="text-amber-700 bg-amber-50 rounded py-0.5">U</span>
                </div>

                <div className="grid grid-cols-5 gap-2 mb-3 items-center">
                  <span className="text-[11px] font-bold text-rose-600 leading-tight text-right pr-1">
                    Me llevo
                  </span>
                  {carryRow.map((val, idx) => (
                    <input
                      key={`carry-${idx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={val}
                      onChange={(e) => updateCell(setCarryRow, idx, e.target.value)}
                      placeholder="+"
                      className="h-9 w-full text-center font-extrabold text-sm rounded-full bg-rose-50 border-2 border-dashed border-rose-300 text-rose-700 focus:outline-none focus:border-rose-500"
                    />
                  ))}
                </div>

                <div className="grid grid-cols-5 gap-2 mb-2 items-center">
                  <span />
                  {topRow.map((val, idx) => (
                    <input
                      key={`top-${idx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={val}
                      onChange={(e) => updateCell(setTopRow, idx, e.target.value)}
                      className="h-12 w-full text-center font-black text-2xl rounded-xl bg-slate-50 border-2 border-slate-300 text-slate-900 focus:outline-none focus:border-violet-500"
                    />
                  ))}
                </div>

                <div className="grid grid-cols-5 gap-2 mb-3 items-center">
                  <div className="text-center font-black text-2xl text-violet-700">{operator}</div>
                  {bottomRow.map((val, idx) => (
                    <input
                      key={`bot-${idx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={val}
                      onChange={(e) => updateCell(setBottomRow, idx, e.target.value)}
                      className="h-12 w-full text-center font-black text-2xl rounded-xl bg-slate-50 border-2 border-slate-300 text-slate-900 focus:outline-none focus:border-violet-500"
                    />
                  ))}
                </div>

                <hr className="border-t-4 border-slate-800 rounded mb-3" />

                <div className="grid grid-cols-5 gap-2 items-center">
                  {resultRow.map((val, idx) => (
                    <input
                      key={`res-${idx}`}
                      type="text"
                      inputMode="numeric"
                      maxLength={1}
                      value={val}
                      onChange={(e) => updateCell(setResultRow, idx, e.target.value)}
                      placeholder="?"
                      className="h-12 w-full text-center font-black text-2xl rounded-xl bg-emerald-50 border-2 border-emerald-300 text-emerald-900 focus:outline-none focus:border-emerald-600"
                    />
                  ))}
                </div>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
}
