import React from 'react';

export default function GeometryShapes({ shape, showLabels = false, size = 210 }) {
  const renderShape = () => {
    switch (shape) {
      case 'cuadrado':
        return (
          <g>
            <rect x="60" y="35" width="120" height="120" fill="#CCFBF1" stroke="#0F766E" strokeWidth="4" rx="2" />
            <path d="M60 53 H78 V35" fill="none" stroke="#0F766E" strokeWidth="2.2" />
            <line x1="120" y1="29" x2="120" y2="41" stroke="#0D9488" strokeWidth="3" />
            <line x1="120" y1="149" x2="120" y2="161" stroke="#0D9488" strokeWidth="3" />
            <line x1="54" y1="95" x2="66" y2="95" stroke="#0D9488" strokeWidth="3" />
            <line x1="174" y1="95" x2="186" y2="95" stroke="#0D9488" strokeWidth="3" />
            {[[60, 35], [180, 35], [180, 155], [60, 155]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5.5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
            ))}
            {showLabels && (
              <g fontSize="12" fontWeight="800">
                <text x="120" y="20" textAnchor="middle" fill="#0F766E">4 lados iguales</text>
                <text x="190" y="39" fill="#B45309">Vértice</text>
              </g>
            )}
          </g>
        );
      case 'rectangulo':
        return (
          <g>
            <rect x="35" y="50" width="170" height="95" fill="#E0E7FF" stroke="#4338CA" strokeWidth="4" rx="2" />
            <path d="M35 66 H51 V50" fill="none" stroke="#4338CA" strokeWidth="2.2" />
            {[[35, 50], [205, 50], [205, 145], [35, 145]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5.5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
            ))}
            {showLabels && (
              <g fontSize="12" fontWeight="800">
                <text x="120" y="38" textAnchor="middle" fill="#4338CA">Lados opuestos iguales</text>
                <text x="120" y="168" textAnchor="middle" fill="#475569">4 ángulos rectos</text>
              </g>
            )}
          </g>
        );
      case 'rombo':
        return (
          <g>
            <polygon points="120,25 190,95 120,165 50,95" fill="#FCE7F3" stroke="#BE185D" strokeWidth="4" strokeLinejoin="round" />
            {[[120, 25], [190, 95], [120, 165], [50, 95]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5.5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
            ))}
            {showLabels && (
              <text x="120" y="185" textAnchor="middle" fontSize="12" fontWeight="800" fill="#BE185D">
                4 lados iguales (diamante)
              </text>
            )}
          </g>
        );
      case 'trapecio':
        return (
          <g>
            <polygon points="75,45 165,45 205,150 35,150" fill="#FEF3C7" stroke="#D97706" strokeWidth="4" strokeLinejoin="round" />
            {[[75, 45], [165, 45], [205, 150], [35, 150]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5.5" fill="#10B981" stroke="#065F46" strokeWidth="2" />
            ))}
            {showLabels && (
              <text x="120" y="176" textAnchor="middle" fontSize="12" fontWeight="800" fill="#B45309">
                2 lados paralelos
              </text>
            )}
          </g>
        );
      case 'trapezoide':
        return (
          <g>
            <polygon points="78,52 196,28 182,154 44,142" fill="#F3E8FF" stroke="#9333EA" strokeWidth="4" strokeLinejoin="round" />
            {[[78, 52], [196, 28], [182, 154], [44, 142]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5.5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
            ))}
            {showLabels && (
              <text x="120" y="178" textAnchor="middle" fontSize="12" fontWeight="800" fill="#7E22CE">
                0 lados paralelos
              </text>
            )}
          </g>
        );
      case 'romboide':
      case 'paralelogramo':
        return (
          <g>
            <polygon points="70,45 205,45 170,145 35,145" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="4" strokeLinejoin="round" />
            {[[70, 45], [205, 45], [170, 145], [35, 145]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5.5" fill="#F59E0B" stroke="#78350F" strokeWidth="2" />
            ))}
            {showLabels && (
              <text x="120" y="172" textAnchor="middle" fontSize="12" fontWeight="800" fill="#6D28D9">
                Lados y ángulos iguales dos a dos
              </text>
            )}
          </g>
        );
      case 'cubo':
        return (
          <g>
            <line x1="95" y1="35" x2="95" y2="120" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1="55" y1="155" x2="95" y2="120" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1="95" y1="120" x2="180" y2="120" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <polygon points="55,70 95,35 180,35 140,70" fill="#A7F3D0" stroke="#047857" strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="140,70 180,35 180,120 140,155" fill="#6EE7B7" stroke="#047857" strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="55,70 140,70 140,155 55,155" fill="#D1FAE5" stroke="#047857" strokeWidth="3.5" strokeLinejoin="round" />
            {[[55, 70], [140, 70], [140, 155], [55, 155], [95, 35], [180, 35], [180, 120]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.8" />
            ))}
            <circle cx="95" cy="120" r="4" fill="#FDE68A" stroke="#94A3B8" strokeWidth="1.5" />
            {showLabels && (
              <g fontSize="11.5" fontWeight="800">
                <text x="97" y="118" textAnchor="middle" fill="#065F46">Cara</text>
                <line x1="180" y1="35" x2="205" y2="25" stroke="#B45309" strokeWidth="2" />
                <text x="206" y="28" fill="#B45309">Vértice</text>
                <line x1="160" y1="138" x2="195" y2="155" stroke="#0F766E" strokeWidth="2" />
                <text x="197" y="159" fill="#0F766E">Arista</text>
              </g>
            )}
          </g>
        );
      case 'prisma_rectangular':
        return (
          <g>
            <line x1="75" y1="45" x2="75" y2="115" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1="35" y1="150" x2="75" y2="115" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1="75" y1="115" x2="205" y2="115" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <polygon points="35,80 75,45 205,45 165,80" fill="#BAE6FD" stroke="#0369A1" strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="165,80 205,45 205,115 165,150" fill="#7DD3FC" stroke="#0369A1" strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="35,80 165,80 165,150 35,150" fill="#E0F2FE" stroke="#0369A1" strokeWidth="3.5" strokeLinejoin="round" />
            {[[35, 80], [165, 80], [165, 150], [35, 150], [75, 45], [205, 45], [205, 115]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.8" />
            ))}
            <circle cx="75" cy="115" r="4" fill="#FDE68A" stroke="#94A3B8" strokeWidth="1.5" />
            {showLabels && (
              <g fontSize="11.5" fontWeight="800">
                <text x="100" y="120" textAnchor="middle" fill="#0369A1">Cara plana</text>
                <text x="120" y="176" textAnchor="middle" fill="#334155">6 caras · 8 vértices · 12 aristas</text>
              </g>
            )}
          </g>
        );
      case 'prisma_triangular':
        return (
          <g>
            <line x1="95" y1="115" x2="195" y2="115" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1="45" y1="150" x2="95" y2="115" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1="95" y1="115" x2="145" y2="35" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <polygon points="95,70 145,35 195,115 145,150" fill="#DDD6FE" stroke="#6D28D9" strokeWidth="3.2" strokeLinejoin="round" />
            <polygon points="45,150 145,150 95,70" fill="#EDE9FE" stroke="#6D28D9" strokeWidth="3.5" strokeLinejoin="round" />
            {[[45, 150], [145, 150], [95, 70], [145, 35], [195, 115]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5" fill="#F59E0B" stroke="#78350F" strokeWidth="1.8" />
            ))}
            <circle cx="95" cy="115" r="4" fill="#FDE68A" stroke="#94A3B8" strokeWidth="1.5" />
            {showLabels && (
              <text x="120" y="178" textAnchor="middle" fontSize="11.5" fontWeight="800" fill="#5B21B6">
                5 caras · 6 vértices · 9 aristas
              </text>
            )}
          </g>
        );
      case 'piramide_cuadrada':
        return (
          <g>
            <line x1="48" y1="152" x2="92" y2="122" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1="92" y1="122" x2="192" y2="122" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <line x1="120" y1="30" x2="92" y2="122" stroke="#94A3B8" strokeWidth="2.5" strokeDasharray="6 5" />
            <polygon points="120,30 48,152 148,152" fill="#FDE68A" stroke="#B45309" strokeWidth="3.5" strokeLinejoin="round" />
            <polygon points="120,30 148,152 192,122" fill="#FCD34D" stroke="#B45309" strokeWidth="3.2" strokeLinejoin="round" />
            {[[120, 30], [48, 152], [148, 152], [192, 122]].map(([cx, cy], i) => (
              <circle key={i} cx={cx} cy={cy} r="5" fill="#10B981" stroke="#065F46" strokeWidth="1.8" />
            ))}
            <circle cx="92" cy="122" r="4" fill="#A7F3D0" stroke="#94A3B8" strokeWidth="1.5" />
            {showLabels && (
              <g fontSize="11.5" fontWeight="800">
                <text x="165" y="34" fill="#047857">Vértice (punta)</text>
                <line x1="126" y1="30" x2="160" y2="30" stroke="#047857" strokeWidth="1.8" />
                <text x="120" y="178" textAnchor="middle" fill="#92400E">
                  5 caras · 5 vértices · 8 aristas
                </text>
              </g>
            )}
          </g>
        );
      default:
        return null;
    }
  };

  return (
    <svg
      width={size}
      height={Math.round(size * 0.8)}
      viewBox="0 0 250 195"
      className="mx-auto max-w-full h-auto select-none"
      role="img"
      aria-label={`Figura geométrica ${shape}`}
    >
      {renderShape()}
    </svg>
  );
}
