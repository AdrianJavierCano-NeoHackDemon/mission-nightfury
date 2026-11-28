// Generador procedimental infinito — Isla 3: Geometría (Cuadriláteros y Poliedros)

const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function makeUid() {
  return `geo-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

export const GEOMETRY_CATALOG = [
  // Cuadriláteros PARALELOGRAMOS (lados paralelos dos a dos)
  {
    key: 'cuadrado',
    name: 'Cuadrado',
    category: 'Cuadrilátero (figura plana)',
    quadGroup: 'Paralelogramo (lados paralelos dos a dos)',
    isParallelogram: true,
    is3D: false,
    sides: 4,
    vertices: 4,
    clue: 'Es un paralelogramo con 4 lados iguales y 4 ángulos iguales (rectos).',
  },
  {
    key: 'rectangulo',
    name: 'Rectángulo',
    category: 'Cuadrilátero (figura plana)',
    quadGroup: 'Paralelogramo (lados paralelos dos a dos)',
    isParallelogram: true,
    is3D: false,
    sides: 4,
    vertices: 4,
    clue: 'Es un paralelogramo con lados iguales dos a dos y 4 ángulos iguales (rectos).',
  },
  {
    key: 'rombo',
    name: 'Rombo',
    category: 'Cuadrilátero (figura plana)',
    quadGroup: 'Paralelogramo (lados paralelos dos a dos)',
    isParallelogram: true,
    is3D: false,
    sides: 4,
    vertices: 4,
    clue: 'Es un paralelogramo con 4 lados iguales y ángulos iguales dos a dos.',
  },
  {
    key: 'romboide',
    name: 'Romboide',
    category: 'Cuadrilátero (figura plana)',
    quadGroup: 'Paralelogramo (lados paralelos dos a dos)',
    isParallelogram: true,
    is3D: false,
    sides: 4,
    vertices: 4,
    clue: 'Es un paralelogramo con lados iguales dos a dos y ángulos iguales dos a dos.',
  },
  // Cuadriláteros NO PARALELOGRAMOS
  {
    key: 'trapecio',
    name: 'Trapecio',
    category: 'Cuadrilátero (figura plana)',
    quadGroup: 'No paralelogramo',
    isParallelogram: false,
    is3D: false,
    sides: 4,
    vertices: 4,
    clue: 'Es un NO paralelogramo: tiene solo 2 lados paralelos.',
  },
  {
    key: 'trapezoide',
    name: 'Trapezoide',
    category: 'Cuadrilátero (figura plana)',
    quadGroup: 'No paralelogramo',
    isParallelogram: false,
    is3D: false,
    sides: 4,
    vertices: 4,
    clue: 'Es un NO paralelogramo: tiene 0 lados paralelos (ninguno paralelo a otro).',
  },
  // Poliedros (cuerpos geométricos)
  {
    key: 'cubo',
    name: 'Cubo',
    category: 'Poliedro (cuerpo geométrico)',
    is3D: true,
    faces: 6,
    vertices: 8,
    edges: 12,
    clue: 'Tiene 6 caras cuadradas todas iguales (como un dado), 8 vértices y 12 aristas.',
  },
  {
    key: 'prisma_rectangular',
    name: 'Prisma rectangular',
    category: 'Poliedro (cuerpo geométrico)',
    is3D: true,
    faces: 6,
    vertices: 8,
    edges: 12,
    clue: 'Parece una caja de zapatos: tiene 6 caras rectangulares, 8 vértices y 12 aristas.',
  },
  {
    key: 'prisma_triangular',
    name: 'Prisma triangular',
    category: 'Poliedro (cuerpo geométrico)',
    is3D: true,
    faces: 5,
    vertices: 6,
    edges: 9,
    clue: 'Tiene 2 caras triangulares y 3 rectangulares (5 caras), 6 vértices y 9 aristas.',
  },
  {
    key: 'piramide_cuadrada',
    name: 'Pirámide de base cuadrada',
    category: 'Poliedro (cuerpo geométrico)',
    is3D: true,
    faces: 5,
    vertices: 5,
    edges: 8,
    clue: 'Tiene 1 base cuadrada y 4 caras triangulares que se juntan en una punta (5 caras, 5 vértices y 8 aristas).',
  },
];

const QUADS = GEOMETRY_CATALOG.filter((g) => !g.is3D);
const POLYHEDRA = GEOMETRY_CATALOG.filter((g) => g.is3D);

// 1. Reconocer el nombre de la figura o cuerpo en SVG
function genIdentifyName(level) {
  const pool = level === 1 ? [...QUADS.slice(0, 5), ...POLYHEDRA.slice(0, 2)] : GEOMETRY_CATALOG;
  const item = pick(pool);
  const sameGroup = item.is3D ? POLYHEDRA : QUADS;
  const sameNames = shuffle(sameGroup.filter((g) => g.key !== item.key).map((g) => g.name));
  const otherNames = shuffle(GEOMETRY_CATALOG.filter((g) => g.key !== item.key).map((g) => g.name));
  const distractors = Array.from(new Set([...sameNames, ...otherNames])).slice(0, 3);
  const options = shuffle([item.name, ...distractors]);

  return {
    id: makeUid(),
    islandId: 'geometry',
    islandName: 'Geometría',
    level,
    type: 'choice',
    prompt: item.is3D ? '¿Cómo se llama este cuerpo geométrico?' : '¿Cómo se llama este cuadrilátero?',
    visual: { kind: 'geometry', props: { shape: item.key, showLabels: false } },
    options,
    answer: item.name,
    displayAnswer: item.name,
    hint: item.clue,
    explanation: `Se llama ${item.name}. ${item.clue}`,
  };
}

// 2. Clasificar Cuadrilátero vs Poliedro
function genClassify2Dvs3D(level) {
  const item = pick(GEOMETRY_CATALOG);
  return {
    id: makeUid(),
    islandId: 'geometry',
    islandName: 'Geometría',
    level,
    type: 'choice',
    prompt: 'Observá bien el dibujo. ¿Es un cuadrilátero o un poliedro?',
    visual: { kind: 'geometry', props: { shape: item.key, showLabels: false } },
    options: ['Cuadrilátero (figura plana)', 'Poliedro (cuerpo geométrico)'],
    answer: item.category,
    displayAnswer: item.category,
    hint: 'Preguntate: ¿es plano como un papel de 4 lados, o tiene volumen y caras planas como una caja?',
    explanation: `Es un ${item.name}, que es un ${item.category}. ${item.clue}`,
  };
}

// 3. Clasificar Cuadriláteros en Paralelogramo vs No paralelogramo
function genClassifyParallelogram(level) {
  const item = pick(QUADS);
  const options = ['Paralelogramo (lados paralelos dos a dos)', 'No paralelogramo'];

  return {
    id: makeUid(),
    islandId: 'geometry',
    islandName: 'Geometría',
    level,
    type: 'choice',
    prompt: `Mirá este ${item.name.toLowerCase()}. ¿Es un PARALELOGRAMO o un NO PARALELOGRAMO?`,
    visual: { kind: 'geometry', props: { shape: item.key, showLabels: false } },
    options,
    answer: item.quadGroup,
    displayAnswer: item.quadGroup,
    hint: 'Fijate en sus lados opuestos: si los de arriba/abajo son paralelos Y los de izquierda/derecha también, es Paralelogramo. Si solo tiene 2 o 0 lados paralelos, es No paralelogramo.',
    explanation: `El ${item.name} es ${item.isParallelogram ? 'un PARALELOGRAMO' : 'un NO PARALELOGRAMO'}. ${item.clue}`,
  };
}

// 4. Contar caras, vértices, aristas o lados
function genCountElements(level) {
  const useQuad = level === 1 && Math.random() < 0.3;

  if (useQuad) {
    const item = pick(QUADS);
    const prop = pick(['sides', 'vertices']);
    const label = prop === 'sides' ? 'lados' : 'vértices (esquinas)';
    return {
      id: makeUid(),
      islandId: 'geometry',
      islandName: 'Geometría',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: `¿Cuántos ${label} tiene este ${item.name.toLowerCase()}?`,
      visual: { kind: 'geometry', props: { shape: item.key, showLabels: false } },
      answer: String(item[prop]),
      displayAnswer: String(item[prop]),
      inputPlaceholder: 'Número',
      hint: 'Recordá que TODOS los cuadriláteros tienen 4 lados y 4 vértices.',
      explanation: `El ${item.name} es un cuadrilátero, así que tiene exactamente 4 ${label}.`,
    };
  }

  const item = pick(POLYHEDRA);
  const prop = pick(['faces', 'vertices', 'edges']);
  const propInfo = {
    faces: { label: 'caras planas', hint: 'Contá todas las superficies planas: las paredes, la base y el techo si tiene.' },
    vertices: { label: 'vértices (puntas)', hint: 'Contá todas las esquinas o puntas donde se unen las aristas.' },
    edges: { label: 'aristas (bordes)', hint: 'Contá todos los segmentos o bordes donde se encuentran dos caras (¡no olvides los de atrás!).' },
  }[prop];

  const correctVal = item[prop];
  const useInput = level >= 2 && Math.random() < 0.6;

  if (useInput) {
    return {
      id: makeUid(),
      islandId: 'geometry',
      islandName: 'Geometría',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: `¿Cuántas ${propInfo.label} tiene este ${item.name.toLowerCase()}?`,
      visual: { kind: 'geometry', props: { shape: item.key, showLabels: false } },
      answer: String(correctVal),
      displayAnswer: String(correctVal),
      inputPlaceholder: 'Cantidad',
      hint: propInfo.hint,
      explanation: `El ${item.name} tiene ${item.faces} caras planas, ${item.vertices} vértices y ${item.edges} aristas.`,
    };
  }

  const candidates = shuffle([4, 5, 6, 8, 9, 10, 12].filter((x) => x !== correctVal)).slice(0, 3);
  const options = shuffle([String(correctVal), ...candidates.map(String)]);

  return {
    id: makeUid(),
    islandId: 'geometry',
    islandName: 'Geometría',
    level,
    type: 'choice',
    prompt: `¿Cuántas ${propInfo.label} tiene este ${item.name.toLowerCase()}?`,
    visual: { kind: 'geometry', props: { shape: item.key, showLabels: false } },
    options,
    answer: String(correctVal),
    displayAnswer: String(correctVal),
    hint: propInfo.hint,
    explanation: `El ${item.name} tiene ${item.faces} caras, ${item.vertices} vértices y ${item.edges} aristas.`,
  };
}

// 5. Preguntas de propiedades (cuadriláteros y poliedros)
function genPropertyRiddle(level) {
  const riddles = [
    {
      prompt: '¿Qué cuadrilátero NO paralelogramo tiene 0 lados paralelos?',
      answer: 'Trapezoide',
      options: ['Trapezoide', 'Trapecio', 'Romboide', 'Rombo'],
      hint: 'Recordá los dos NO paralelogramos: el trapecio tiene 2 lados paralelos y el otro tiene 0.',
      explanation: 'El Trapezoide no tiene ningún lado paralelo (0 lados paralelos).',
    },
    {
      prompt: '¿Qué cuadrilátero NO paralelogramo tiene exactamente 2 lados paralelos?',
      answer: 'Trapecio',
      options: ['Trapecio', 'Trapezoide', 'Romboide', 'Rectángulo'],
      hint: 'Tiene un solo par de lados paralelos (2 lados paralelos).',
      explanation: 'El Trapecio es un NO paralelogramo con 2 lados paralelos.',
    },
    {
      prompt: '¿Cuál de estos paralelogramos tiene lados iguales dos a dos y ángulos iguales dos a dos (sin ser rectos)?',
      answer: 'Romboide',
      options: ['Romboide', 'Cuadrado', 'Trapecio', 'Trapezoide'],
      hint: 'Es como un rectángulo inclinado: lados opuestos iguales y ángulos opuestos iguales.',
      explanation: 'El Romboide tiene lados iguales dos a dos y ángulos iguales dos a dos.',
    },
    {
      prompt: '¿Qué paralelogramo tiene 4 lados iguales y ángulos iguales dos a dos?',
      answer: 'Rombo',
      options: ['Rombo', 'Rectángulo', 'Trapecio', 'Trapezoide'],
      hint: 'Tiene sus 4 lados iguales como un diamante, pero sus 4 ángulos no son rectos.',
      explanation: 'El Rombo es un paralelogramo de 4 lados iguales con ángulos iguales dos a dos.',
    },
    {
      prompt: '¿Cuál de estos grupos contiene SOLO cuadriláteros PARALELOGRAMOS?',
      answer: 'Cuadrado, Rectángulo, Rombo y Romboide',
      options: [
        'Cuadrado, Rectángulo, Rombo y Romboide',
        'Trapecio y Trapezoide',
        'Cuadrado, Trapecio y Cubo',
        'Rombo, Trapezoide y Pirámide',
      ],
      hint: 'Los paralelogramos tienen lados paralelos dos a dos: son 4 figuras.',
      explanation: 'Los 4 paralelogramos son Cuadrado, Rectángulo, Rombo y Romboide.',
    },
    {
      prompt: '¿Cuál de estos poliedros tiene 5 caras, 5 vértices y 8 aristas?',
      answer: 'Pirámide de base cuadrada',
      options: ['Pirámide de base cuadrada', 'Prisma triangular', 'Cubo', 'Prisma rectangular'],
      hint: 'Tiene una base cuadrada (4 vértices abajo) y una punta arriba (+1 vértice = 5 vértices).',
      explanation: 'La Pirámide de base cuadrada tiene 5 caras (1 cuadrado + 4 triángulos), 5 vértices y 8 aristas.',
    },
    {
      prompt: '¿Cuál de estos poliedros tiene 5 caras, 6 vértices y 9 aristas?',
      answer: 'Prisma triangular',
      options: ['Prisma triangular', 'Pirámide de base cuadrada', 'Cubo', 'Prisma rectangular'],
      hint: 'Tiene dos triángulos paralelos (3 vértices adelante y 3 atrás = 6 vértices).',
      explanation: 'El Prisma triangular tiene 5 caras (2 triángulos y 3 rectángulos), 6 vértices y 9 aristas.',
    },
    {
      prompt: '¿Qué tienen en común un Cubo y un Prisma rectangular?',
      answer: 'Ambos tienen 6 caras, 8 vértices y 12 aristas',
      options: [
        'Ambos tienen 6 caras, 8 vértices y 12 aristas',
        'Ambos son figuras planas sin volumen',
        'Ambos tienen 5 caras y una punta arriba',
        'Ambos tienen 4 lados solamente',
      ],
      hint: 'Imaginá un dado (cubo) y una caja de zapatos (prisma rectangular) y compará sus caras y esquinas.',
      explanation: 'Tanto el cubo como el prisma rectangular tienen 6 caras planas, 8 vértices y 12 aristas.',
    },
  ];

  const r = pick(riddles);
  return {
    id: makeUid(),
    islandId: 'geometry',
    islandName: 'Geometría',
    level,
    type: 'choice',
    prompt: r.prompt,
    options: shuffle(r.options),
    answer: r.answer,
    displayAnswer: r.answer,
    hint: r.hint,
    explanation: r.explanation,
  };
}

export function generateGeometryQuestion(level = 1) {
  const generators =
    level === 3
      ? [genIdentifyName, genClassifyParallelogram, genCountElements, genPropertyRiddle, genClassify2Dvs3D]
      : [genIdentifyName, genClassifyParallelogram, genClassify2Dvs3D, genCountElements];
  return pick(generators)(level);
}

export function generateGeometryRound(level = 1, count = 10) {
  const generators =
    level === 3
      ? [
          genIdentifyName,
          genClassifyParallelogram,
          genCountElements,
          genPropertyRiddle,
          genClassifyParallelogram,
          genPropertyRiddle,
          genCountElements,
          genClassify2Dvs3D,
          genIdentifyName,
          genPropertyRiddle,
        ]
      : [
          genIdentifyName,
          genClassifyParallelogram,
          genClassify2Dvs3D,
          genCountElements,
          genIdentifyName,
          genClassifyParallelogram,
          genCountElements,
          genPropertyRiddle,
          genClassify2Dvs3D,
          genIdentifyName,
        ];
  const questions = [];
  for (let i = 0; i < count; i++) questions.push(generators[i % generators.length](level));
  return shuffle(questions);
}
