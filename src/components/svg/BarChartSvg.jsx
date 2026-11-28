import React from 'react';

const BAR_COLORS = [
  { fill: '#10B981', stroke: '#047857' },
  { fill: '#8B5CF6', stroke: '#5B21B6' },
  { fill: '#0EA5E9', stroke: '#0369A1' },
  { fill: '#F59E0B', stroke: '#B45309' },
];

export default function BarChartSvg({
  title = 'Encuesta en Berk',
  yLabel = 'Cantidad',
  step = 1,
  maxVal = 10,
  data = [],
  showValuesOnBars = false,
}) {
  const svgW = 460;
  const svgH = 270;
  const margin = { top: 42, right: 24, bottom: 52, left: 56 };
  const plotW = svgW - margin.left - margin.right;
  const plotH = svgH - margin.top - margin.bottom;

  const ticks = [];
  for (let v = 0; v <= maxVal; v += step) ticks.push(v);

  const yPos = (val) => margin.top + plotH - (val / maxVal) * plotH;
  const barSlotW = plotW / Math.max(data.length, 1);
  const barW = Math.min(54, barSlotW * 0.56);

  return (
    <div className="w-full flex justify-center py-2">
      <svg
        viewBox={`0 0 ${svgW} ${svgH}`}
        className="w-full max-w-[490px] h-auto rounded-2xl bg-white border-2 border-slate-200 shadow-sm select-none"
        role="img"
        aria-label={`Gráfico de barras: ${title}`}
      >
        <text x={svgW / 2} y={24} textAnchor="middle" fontSize="15" fontWeight="800" fill="#0F172A">
          {title}
        </text>
        <text
          x={16}
          y={margin.top + plotH / 2}
          textAnchor="middle"
          fontSize="12"
          fontWeight="800"
          fill="#475569"
          transform={`rotate(-90, 16, ${margin.top + plotH / 2})`}
        >
          {yLabel}
        </text>

        {ticks.map((t) => {
          const y = yPos(t);
          return (
            <g key={t}>
              <line
                x1={margin.left}
                y1={y}
                x2={svgW - margin.right}
                y2={y}
                stroke={t === 0 ? '#334155' : '#CBD5E1'}
                strokeWidth={t === 0 ? '2.5' : '1.4'}
                strokeDasharray={t === 0 ? undefined : '5 4'}
              />
              <text x={margin.left - 10} y={y + 4} textAnchor="end" fontSize="12.5" fontWeight="800" fill="#334155">
                {t}
              </text>
            </g>
          );
        })}

        <line x1={margin.left} y1={margin.top} x2={margin.left} y2={margin.top + plotH} stroke="#334155" strokeWidth="2.5" />

        {data.map((item, idx) => {
          const color = BAR_COLORS[idx % BAR_COLORS.length];
          const cx = margin.left + barSlotW * idx + barSlotW / 2;
          const x = cx - barW / 2;
          const topY = yPos(item.value);
          const barH = Math.max(2, margin.top + plotH - topY);

          return (
            <g key={item.label}>
              <rect x={x} y={topY} width={barW} height={barH} rx="6" fill={color.fill} stroke={color.stroke} strokeWidth="2" />
              {showValuesOnBars && (
                <text x={cx} y={topY - 6} textAnchor="middle" fontSize="12.5" fontWeight="900" fill="#0F172A">
                  {item.value}
                </text>
              )}
              <text x={cx} y={margin.top + plotH + 22} textAnchor="middle" fontSize="12.5" fontWeight="800" fill="#1E293B">
                {item.label}
              </text>
            </g>
          );
        })}
      </svg>
    </div>
  );
}
