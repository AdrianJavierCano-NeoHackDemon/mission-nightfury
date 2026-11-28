import React from 'react';

export default function RectangularGrid({ rows = 3, cols = 5, icon = 'fish', showGuides = false }) {
  const cellSize = 42;
  const padLeft = showGuides ? 42 : 20;
  const padTop = showGuides ? 38 : 18;
  const padRight = 20;
  const padBottom = 18;

  const width = padLeft + cols * cellSize + padRight;
  const height = padTop + rows * cellSize + padBottom;

  const renderIcon = (cx, cy) => {
    switch (icon) {
      case 'fish':
        return (
          <g transform={`translate(${cx}, ${cy})`}>
            <polygon points="-14,0 -20,-7 -20,7" fill="#0EA5E9" />
            <ellipse cx="0" cy="0" rx="13" ry="8" fill="#38BDF8" stroke="#0369A1" strokeWidth="1.8" />
            <path d="M-2,-7 Q3,-12 7,-6" fill="#0284C7" />
            <circle cx="7" cy="-2" r="2.2" fill="#0F172A" />
            <circle cx="7.7" cy="-2.7" r="0.7" fill="#FFFFFF" />
          </g>
        );
      case 'shield':
        return (
          <g transform={`translate(${cx}, ${cy})`}>
            <circle cx="0" cy="0" r="13" fill="#F59E0B" stroke="#92400E" strokeWidth="2" />
            <circle cx="0" cy="0" r="9" fill="#EF4444" />
            <circle cx="0" cy="0" r="4" fill="#FDE68A" stroke="#92400E" strokeWidth="1.2" />
          </g>
        );
      case 'egg':
        return (
          <g transform={`translate(${cx}, ${cy})`}>
            <ellipse cx="0" cy="1" rx="10.5" ry="13.5" fill="#A78BFA" stroke="#5B21B6" strokeWidth="2" />
            <circle cx="-3" cy="-3" r="2.3" fill="#DDD6FE" />
            <circle cx="4" cy="4" r="2.8" fill="#C4B5FD" />
            <circle cx="3" cy="-5" r="1.5" fill="#EDE9FE" />
          </g>
        );
      case 'chair':
      default:
        return (
          <g transform={`translate(${cx}, ${cy})`}>
            <rect x="-10" y="-11" width="20" height="10" rx="3" fill="#10B981" stroke="#065F46" strokeWidth="1.8" />
            <rect x="-12" y="-1" width="24" height="7" rx="2" fill="#34D399" stroke="#065F46" strokeWidth="1.8" />
            <line x1="-8" y1="6" x2="-8" y2="13" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
            <line x1="8" y1="6" x2="8" y2="13" stroke="#065F46" strokeWidth="2.5" strokeLinecap="round" />
          </g>
        );
    }
  };

  return (
    <div className="w-full flex justify-center overflow-x-auto py-2">
      <svg
        width={width}
        height={height}
        viewBox={`0 0 ${width} ${height}`}
        className="max-w-full h-auto rounded-2xl bg-slate-50 border-2 border-slate-200"
        role="img"
        aria-label={`Cuadrícula de ${rows} filas por ${cols} columnas`}
      >
        {showGuides && (
          <g>
            <text x={padLeft + (cols * cellSize) / 2} y={16} textAnchor="middle" fontSize="13" fontWeight="800" fill="#4F46E5">
              {cols} columnas ↕
            </text>
            <text
              x={18}
              y={padTop + (rows * cellSize) / 2}
              textAnchor="middle"
              fontSize="13"
              fontWeight="800"
              fill="#059669"
              transform={`rotate(-90, 18, ${padTop + (rows * cellSize) / 2})`}
            >
              {rows} filas ↔
            </text>
          </g>
        )}

        {Array.from({ length: rows }).map((_, r) =>
          Array.from({ length: cols }).map((_, c) => {
            const x = padLeft + c * cellSize;
            const y = padTop + r * cellSize;
            return (
              <g key={`${r}-${c}`}>
                <rect x={x + 2} y={y + 2} width={cellSize - 4} height={cellSize - 4} rx="8" fill="#FFFFFF" stroke="#E2E8F0" strokeWidth="1.5" />
                {renderIcon(x + cellSize / 2, y + cellSize / 2)}
              </g>
            );
          })
        )}
      </svg>
    </div>
  );
}
