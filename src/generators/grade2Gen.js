// Generador procedimental infinito BILINGÜE (ES / EN) — 2.º Grado
// 100% alineado a los Aprendizajes Prioritarios de Matemática · DGE Mendoza (Unidad Pedagógica)

const randInt = (min, max) => Math.floor(Math.random() * (max - min + 1)) + min;
const pick = (arr) => arr[Math.floor(Math.random() * arr.length)];
const shuffle = (arr) => {
  const a = [...arr];
  for (let i = a.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [a[i], a[j]] = [a[j], a[i]];
  }
  return a;
};

function makeUid(prefix) {
  return `${prefix}-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

// === ISLA 1: NUMERACIÓN HASTA 1.000 (3 cifras, valor posicional C/D/U, escalas) ===
function genG2Numbers(level, lang = 'es') {
  const isEn = lang === 'en';
  const mode = pick(['compose', 'place-value', 'before-after', 'sequence']);

  if (mode === 'compose') {
    const c = randInt(1, level === 1 ? 5 : 9);
    const d = level === 3 ? pick([0, randInt(1, 9)]) : randInt(1, 9);
    const u = randInt(1, 9);
    const n = c * 100 + d * 10 + u;
    const parts = [c * 100, d * 10, u].filter((x) => x > 0);
    const shown = level === 3 ? shuffle(parts) : parts;
    const expr = shown.join(' + ');

    return {
      id: makeUid('g2n'),
      islandId: 'g2_numbers',
      islandName: isEn ? 'Numbers to 1,000' : 'Numeración hasta 1.000',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: isEn
        ? 'What 3-digit number is formed by adding these parts?'
        : '¿Qué número de 3 cifras se forma al sumar estas partes?',
      subPrompt: expr,
      answer: String(n),
      displayAnswer: String(n),
      inputPlaceholder: 'Ej: 345',
      hint: isEn
        ? 'Order hundreds, tens, and ones. If a place is missing, put a 0!'
        : 'Ordená cienes, dieces y unos. ¡Si falta una posición, poné un 0!',
      explanation: `${c * 100} + ${d * 10} + ${u} = ${n}.`,
    };
  }

  if (mode === 'place-value') {
    const pool = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    const [c, d, u] = pool.slice(0, 3);
    const n = c * 100 + d * 10 + u;
    const posIdx = pick([0, 1, 2]);
    const digit = [c, d, u][posIdx];
    const mult = [100, 10, 1][posIdx];
    const value = digit * mult;
    const placeEs = ['Centenas (cienes)', 'Decenas (dieces)', 'Unidades (unos)'][posIdx];
    const placeEn = ['Hundreds', 'Tens', 'Ones'][posIdx];

    return {
      id: makeUid('g2n'),
      islandId: 'g2_numbers',
      islandName: isEn ? 'Numbers to 1,000' : 'Numeración hasta 1.000',
      level,
      type: level === 1 ? 'choice' : 'input',
      acceptFormats: 'number',
      prompt: isEn
        ? `What is the value of the highlighted digit (${digit}) in this number?`
        : `¿Cuánto vale el dígito resaltado (${digit}) en este número?`,
      highlightNumber: { numStr: String(n), highlightIndex: posIdx },
      options:
        level === 1
          ? shuffle(Array.from(new Set([String(digit), String(digit * 10), String(digit * 100), String(digit * 100 + 10)])))
          : undefined,
      answer: String(value),
      displayAnswer: String(value),
      inputPlaceholder: '?',
      hint: isEn
        ? `Check its place: ${digit} is in the ${placeEn} place.`
        : `Mirá su lugar: el ${digit} está en las ${placeEs}.`,
      explanation: isEn
        ? `In ${n}, the ${digit} is in the ${placeEn} place, so it is worth ${value}.`
        : `En ${n}, el ${digit} está en las ${placeEs}, así que vale ${value}.`,
    };
  }

  if (mode === 'before-after') {
    const n =
      level === 3
        ? pick([200, 300, 400, 500, 600, 700, 800, 900, 299, 499, 799])
        : randInt(110, 890);
    const askBefore = Math.random() < 0.5;
    const ans = askBefore ? n - 1 : n + 1;

    return {
      id: makeUid('g2n'),
      islandId: 'g2_numbers',
      islandName: isEn ? 'Numbers to 1,000' : 'Numeración hasta 1.000',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: askBefore
        ? isEn
          ? `What number comes RIGHT BEFORE ${n}?`
          : `¿Qué número está ANTES del ${n}?`
        : isEn
        ? `What number comes RIGHT AFTER ${n}?`
        : `¿Qué número viene DESPUÉS del ${n}?`,
      subPrompt: askBefore ? `___ → ${n}` : `${n} → ___`,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: askBefore
        ? isEn
          ? `Subtract 1 from ${n}.`
          : `Restale 1 al ${n}.`
        : isEn
        ? `Add 1 to ${n}.`
        : `Sumale 1 al ${n}.`,
      explanation: askBefore
        ? isEn
          ? `Before ${n} is ${ans}.`
          : `Antes del ${n} está el ${ans}.`
        : isEn
        ? `After ${n} is ${ans}.`
        : `Después del ${n} viene el ${ans}.`,
    };
  }

  // Sequence (+10, +100, -10)
  const step = level === 1 ? pick([10, 100]) : pick([10, 100, -10]);
  let start;
  if (step === 100) start = randInt(1, 5) * 100 + randInt(0, 9) * 10;
  else if (step === -10) start = randInt(2, 8) * 100 + randInt(5, 8) * 10;
  else start = randInt(1, 7) * 100 + randInt(1, 5) * 10;

  const full = Array.from({ length: 5 }, (_, i) => start + i * step);
  const blanks = level === 1 ? [3] : [2, 4];
  const items = full.map((v, idx) => (blanks.includes(idx) ? null : v));
  const answers = blanks.map((idx) => String(full[idx]));

  return {
    id: makeUid('g2n'),
    islandId: 'g2_numbers',
    islandName: isEn ? 'Numbers to 1,000' : 'Numeración hasta 1.000',
    level,
    type: 'sequence-input',
    acceptFormats: 'number',
    prompt: isEn
      ? 'Find the pattern and complete the missing numbers:'
      : 'Descubrí la regla de la escala y completá los casilleros vacíos:',
    sequence: { items, answers, full },
    answer: answers.join(','),
    displayAnswer: answers.join(' y '),
    hint: isEn
      ? `Look at the jump between ${full[0]} and ${full[1]} (${step > 0 ? '+' : ''}${step}).`
      : `Fijate cuánto cambia entre ${full[0]} y ${full[1]} (${step > 0 ? '+' : ''}${step}).`,
    explanation: `${full.join(' → ')}.`,
  };
}

// === ISLA 2: SUMAS, RESTAS, DOBLES, TRIPLES Y MITADES (DGE Mendoza) ===
function genG2Ops(level, lang = 'es') {
  const isEn = lang === 'en';
  const mode = pick(['add', 'sub', 'double', 'triple', 'half', 'make100']);

  if (mode === 'triple') {
    const n = level === 1 ? randInt(2, 6) : level === 2 ? randInt(4, 12) : randInt(10, 25);
    const ans = n * 3;
    return {
      id: makeUid('g2o'),
      islandId: 'g2_ops',
      islandName: isEn ? 'Operations' : 'Operaciones',
      level,
      type: 'input',
      acceptFormats: 'number',
      allowScratchpad: true,
      prompt: isEn ? `What is TRIPLE of ${n}?` : `¿Cuál es el TRIPLE de ${n}?`,
      subPrompt: `${n} + ${n} + ${n} = ?`,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: isEn
        ? `Triple means adding ${n} three times (${n} + ${n} + ${n}).`
        : `El triple es sumar 3 veces el mismo número: ${n} + ${n} + ${n}.`,
      explanation: `${n} + ${n} + ${n} = ${ans}.`,
    };
  }

  if (mode === 'double') {
    const n = level === 1 ? randInt(6, 15) : level === 2 ? randInt(15, 45) : randInt(40, 120);
    const ans = n * 2;
    return {
      id: makeUid('g2o'),
      islandId: 'g2_ops',
      islandName: isEn ? 'Operations' : 'Operaciones',
      level,
      type: 'input',
      acceptFormats: 'number',
      allowScratchpad: true,
      prompt: isEn ? `What is DOUBLE of ${n}?` : `¿Cuál es el DOBLE de ${n}?`,
      subPrompt: `${n} + ${n} = ?`,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: isEn ? `Add ${n} + ${n}.` : `Sumá ${n} + ${n}.`,
      explanation: `${n} + ${n} = ${ans}.`,
    };
  }

  if (mode === 'half') {
    const ans = level === 1 ? randInt(4, 15) : level === 2 ? randInt(10, 35) : randInt(25, 100);
    const n = ans * 2;
    return {
      id: makeUid('g2o'),
      islandId: 'g2_ops',
      islandName: isEn ? 'Operations' : 'Operaciones',
      level,
      type: 'input',
      acceptFormats: 'number',
      allowScratchpad: true,
      prompt: isEn
        ? `What is HALF of ${n}?`
        : `¿Cuál es la MITAD de ${n}?`,
      subPrompt: isEn ? `Half of ${n} = ?` : `La mitad de ${n} = ?`,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: isEn
        ? `Split ${n} into 2 equal parts.`
        : `Repartí ${n} en dos partes exactamente iguales.`,
      explanation: isEn
        ? `Half of ${n} is ${ans}, because ${ans} + ${ans} = ${n}.`
        : `La mitad de ${n} es ${ans}, porque ${ans} + ${ans} = ${n}.`,
    };
  }

  if (mode === 'make100') {
    const a = pick([10, 20, 30, 40, 50, 60, 70, 80, 90, 25, 75]);
    const ans = 100 - a;
    return {
      id: makeUid('g2o'),
      islandId: 'g2_ops',
      islandName: isEn ? 'Operations' : 'Operaciones',
      level,
      type: 'input',
      acceptFormats: 'number',
      allowScratchpad: true,
      prompt: isEn
        ? `How much do you need to add to ${a} to reach 100?`
        : `¿Cuánto le falta al ${a} para llegar a 100?`,
      subPrompt: `${a} + ___ = 100`,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: isEn ? `Subtract ${a} from 100.` : `Pensá cuánto falta desde ${a} hasta 100.`,
      explanation: `${a} + ${ans} = 100.`,
    };
  }

  if (mode === 'add') {
    const a = level === 1 ? randInt(15, 48) : level === 2 ? randInt(45, 180) : randInt(165, 485);
    const b = level === 1 ? randInt(11, 31) : level === 2 ? randInt(25, 145) : randInt(148, 379);
    const ans = a + b;
    return {
      id: makeUid('g2o'),
      islandId: 'g2_ops',
      islandName: isEn ? 'Operations' : 'Operaciones',
      level,
      type: 'input',
      acceptFormats: 'number',
      allowScratchpad: true,
      prompt: isEn
        ? `Toothless collected ${a} blue fish and ${b} golden fish. How many in total?`
        : `Chimuelo juntó ${a} peces azules y ${b} peces dorados. ¿Cuántos juntó en total?`,
      subPrompt: `${a} + ${b} = ?`,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: isEn ? 'You can open the Scratchpad to line up tens and ones!' : '¡Podés abrir la Hoja Borrador para hacer la cuenta parada!',
      explanation: `${a} + ${b} = ${ans}.`,
    };
  }

  const a = level === 1 ? randInt(45, 89) : level === 2 ? randInt(120, 350) : randInt(320, 850);
  const b = level === 1 ? randInt(12, 34) : level === 2 ? randInt(28, 95) : randInt(135, 295);
  const ans = a - b;
  return {
    id: makeUid('g2o'),
    islandId: 'g2_ops',
    islandName: isEn ? 'Operations' : 'Operaciones',
    level,
    type: 'input',
    acceptFormats: 'number',
    allowScratchpad: true,
    prompt: isEn
      ? `There were ${a} dragon shields in Berk and ${b} were lent out. How many are left?`
      : `En Berk había ${a} escudos y prestaron ${b} para entrenar. ¿Cuántos escudos quedaron?`,
    subPrompt: `${a} − ${b} = ?`,
    answer: String(ans),
    displayAnswer: String(ans),
    inputPlaceholder: '?',
    hint: isEn ? 'Use the Scratchpad to subtract carefully.' : 'Usá la Hoja Borrador para hacer la resta despacito.',
    explanation: `${a} − ${b} = ${ans}.`,
  };
}

// === ISLA 3: GEOMETRÍA — FIGURAS Y CUERPOS (caras, aristas, vértices, curvos/rectos) ===
function genG2Geometry(level, lang = 'es') {
  const isEn = lang === 'en';
  const mode = pick(['solid-props', 'flat-vs-solid', 'flat-vertices']);

  if (mode === 'solid-props') {
    const items = [
      {
        shape: 'cubo',
        esPrompt: 'Mirá este CUBO. ¿Cuántas caras planas cuadradas tiene?',
        enPrompt: 'Look at this CUBE. How many flat square faces does it have?',
        ans: '6',
        opts: ['4', '6', '8', '12'],
        esWhy: 'El cubo (como un dado) tiene 6 caras cuadradas iguales.',
        enWhy: 'A cube (like a die) has 6 equal square faces.',
      },
      {
        shape: 'cubo',
        esPrompt: '¿Cuántos vértices (esquinas) tiene este CUBO?',
        enPrompt: 'How many vertices (corners) does this CUBE have?',
        ans: '8',
        opts: ['4', '6', '8', '10'],
        esWhy: 'El cubo tiene 4 vértices arriba y 4 abajo: 8 vértices en total.',
        enWhy: 'A cube has 4 corners on top and 4 on the bottom: 8 vertices total.',
      },
      {
        shape: 'piramide_cuadrada',
        esPrompt: 'Mirá esta PIRÁMIDE. ¿Cuántos vértices (puntas) tiene en total?',
        enPrompt: 'Look at this PYRAMID. How many vertices (corners) does it have in total?',
        ans: '5',
        opts: ['3', '4', '5', '6'],
        esWhy: 'Tiene 4 vértices en la base cuadrada y 1 punta arriba: 5 vértices.',
        enWhy: 'It has 4 corners at the square base plus 1 tip on top: 5 vertices.',
      },
    ];
    const it = pick(items);
    return {
      id: makeUid('g2g'),
      islandId: 'g2_geometry',
      islandName: isEn ? 'Geometry' : 'Geometría',
      level,
      type: 'choice',
      prompt: isEn ? it.enPrompt : it.esPrompt,
      visual: { kind: 'geometry', props: { shape: it.shape, showLabels: false } },
      options: it.opts,
      answer: it.ans,
      displayAnswer: it.ans,
      hint: isEn ? 'Count both front and back carefully!' : '¡Contá con cuidado adelante y atrás!',
      explanation: isEn ? it.enWhy : it.esWhy,
    };
  }

  if (mode === 'flat-vs-solid') {
    const pool = [
      { shape: 'cuadrado', is3D: false, es: 'Cuadrado', en: 'Square' },
      { shape: 'rectangulo', is3D: false, es: 'Rectángulo', en: 'Rectangle' },
      { shape: 'cubo', is3D: true, es: 'Cubo', en: 'Cube' },
      { shape: 'prisma_rectangular', is3D: true, es: 'Prisma rectangular', en: 'Rectangular prism' },
    ];
    const it = pick(pool);
    const ans = it.is3D
      ? isEn
        ? '3D Solid (has volume)'
        : 'Cuerpo geométrico (tiene volumen)'
      : isEn
      ? '2D Flat Shape'
      : 'Figura plana';

    return {
      id: makeUid('g2g'),
      islandId: 'g2_geometry',
      islandName: isEn ? 'Geometry' : 'Geometría',
      level,
      type: 'choice',
      prompt: isEn
        ? 'Is this a 2D flat shape or a 3D solid?'
        : '¿Esto es una figura plana o un cuerpo geométrico?',
      visual: { kind: 'geometry', props: { shape: it.shape, showLabels: false } },
      options: isEn
        ? ['2D Flat Shape', '3D Solid (has volume)']
        : ['Figura plana', 'Cuerpo geométrico (tiene volumen)'],
      answer: ans,
      displayAnswer: ans,
      hint: isEn ? 'Flat shapes are like drawings on paper; 3D solids are like boxes or dice.' : 'Las figuras planas son como dibujos en una hoja; los cuerpos son como cajas o dados.',
      explanation: isEn ? `It is a ${it.en}: ${ans}.` : `Es un ${it.es}: ${ans}.`,
    };
  }

  const shapes = [
    { shape: 'triangulo', es: 'Triángulo', en: 'Triangle', v: 3 },
    { shape: 'cuadrado', es: 'Cuadrado', en: 'Square', v: 4 },
    { shape: 'rectangulo', es: 'Rectángulo', en: 'Rectangle', v: 4 },
    { shape: 'circulo', es: 'Círculo', en: 'Circle', v: 0 },
  ];
  const s = pick(shapes);
  return {
    id: makeUid('g2g'),
    islandId: 'g2_geometry',
    islandName: isEn ? 'Geometry' : 'Geometría',
    level,
    type: 'choice',
    prompt: isEn
      ? `How many vertices (corners) does this ${s.en.toLowerCase()} have?`
      : `¿Cuántos vértices (esquinas) tiene este ${s.es.toLowerCase()}?`,
    visual: { kind: 'simple-shape', props: { shape: s.shape } },
    options: ['0', '3', '4', '5'],
    answer: String(s.v),
    displayAnswer: String(s.v),
    hint: isEn ? 'Count each pointy corner!' : '¡Contá cada puntita o esquina!',
    explanation: isEn
      ? `The ${s.en.toLowerCase()} has ${s.v} vertices.`
      : `El ${s.es.toLowerCase()} tiene ${s.v} vértices.`,
  };
}

// === ISLA 4: MEDIDA (cm, m, L, kg) Y CALENDARIO (duraciones, semanas, meses) ===
function genG2Measure(level, lang = 'es') {
  const isEn = lang === 'en';
  const bank = [
    {
      esP: '¿Cuántos días tiene 1 semana completa?',
      enP: 'How many days are in 1 full week?',
      ans: '7',
      opts: ['5', '7', '10', '12'],
      esWhy: 'Una semana tiene 7 días (de lunes a domingo).',
      enWhy: 'A week has 7 days (Monday through Sunday).',
    },
    {
      esP: '¿Cuántos días hay en 2 semanas completas?',
      enP: 'How many days are in 2 full weeks?',
      ans: '14',
      opts: ['10', '12', '14', '15'],
      esWhy: 'Cada semana tiene 7 días: 7 + 7 = 14 días.',
      enWhy: 'Each week has 7 days: 7 + 7 = 14 days.',
    },
    {
      esP: '¿Cuántos meses tiene 1 año entero?',
      enP: 'How many months are in 1 whole year?',
      ans: '12',
      opts: ['7', '10', '12', '24'],
      esWhy: 'Un año tiene 12 meses (de enero a diciembre).',
      enWhy: 'A year has 12 months (January to December).',
    },
    {
      esP: 'Si hoy es miércoles y faltan 3 días para el torneo de dragones, ¿qué día es el torneo?',
      enP: 'If today is Wednesday and the dragon tournament is in 3 days, what day is it?',
      ans: isEn ? 'Saturday' : 'Sábado',
      opts: isEn ? ['Friday', 'Saturday', 'Sunday', 'Monday'] : ['Viernes', 'Sábado', 'Domingo', 'Lunes'],
      esWhy: 'Contamos 3 días desde miércoles: jueves (1), viernes (2), sábado (3).',
      enWhy: 'Count 3 days from Wednesday: Thursday (1), Friday (2), Saturday (3).',
    },
    {
      esP: '¿Qué instrumento conviene usar para medir el largo de un cuaderno en centímetros?',
      enP: 'Which tool should we use to measure a notebook in centimeters?',
      ans: isEn ? 'Ruler' : 'Regla',
      opts: isEn ? ['Ruler', 'Scale', 'Clock', 'Calendar'] : ['Regla', 'Balanza', 'Reloj', 'Calendario'],
      esWhy: 'La regla mide longitudes en centímetros (cm).',
      enWhy: 'A ruler measures length in centimeters (cm).',
    },
    {
      esP: '¿Qué unidad usamos para comprar 2 _____ de jugo para la fiesta de Berk?',
      enP: 'Which unit do we use to buy 2 _____ of juice for the Berk party?',
      ans: isEn ? 'Liters (L)' : 'Litros (L)',
      opts: isEn ? ['Liters (L)', 'Centimeters (cm)', 'Kilograms (kg)'] : ['Litros (L)', 'Centímetros (cm)', 'Kilogramos (kg)'],
      esWhy: 'Los líquidos se miden en litros (L).',
      enWhy: 'Liquids are measured in liters (L).',
    },
  ];

  const q = pick(bank);
  return {
    id: makeUid('g2m'),
    islandId: 'g2_measure',
    islandName: isEn ? 'Measure & Calendar' : 'Medida y Calendario',
    level,
    type: 'choice',
    prompt: isEn ? q.enP : q.esP,
    options: shuffle(q.opts),
    answer: q.ans,
    displayAnswer: q.ans,
    hint: isEn ? 'Think about real-life calendars and units!' : 'Pensá en el calendario y en lo que usamos todos los días.',
    explanation: isEn ? q.enWhy : q.esWhy,
  };
}

// === ISLA 5: TABLAS DE DATOS Y TRAYECTOS ===
function genG2Tables(level, lang = 'es') {
  const isEn = lang === 'en';
  const counts = shuffle([3, 4, 5, 6, 7, 8]).slice(0, 3);
  const rows = [
    { label: isEn ? 'Blue Dragons' : 'Dragones Azules', emoji: '🐉', count: counts[0] },
    { label: isEn ? 'Fish Baskets' : 'Canastas de Peces', emoji: '🐟', count: counts[1] },
    { label: isEn ? 'Gold Stars' : 'Estrellas Doradas', emoji: '⭐', count: counts[2] },
  ];
  const sorted = [...rows].sort((a, b) => b.count - a.count);
  const askDiff = level >= 2 && Math.random() < 0.55;

  if (askDiff) {
    const a = sorted[0];
    const b = sorted[2];
    const diff = a.count - b.count;
    return {
      id: makeUid('g2t'),
      islandId: 'g2_tables',
      islandName: isEn ? 'Lists & Tables' : 'Listas y Tablas',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: isEn
        ? `Look at the table. How many MORE "${a.label}" than "${b.label}" are there?`
        : `Mirá la tabla. ¿Cuántos "${a.label}" MÁS que "${b.label}" hay?`,
      visual: { kind: 'simple-table', props: { rows } },
      answer: String(diff),
      displayAnswer: String(diff),
      inputPlaceholder: '?',
      hint: isEn ? `Subtract ${a.count} − ${b.count}.` : `Restá ${a.count} − ${b.count}.`,
      explanation: `${a.count} − ${b.count} = ${diff}.`,
    };
  }

  const total = counts[0] + counts[1] + counts[2];
  return {
    id: makeUid('g2t'),
    islandId: 'g2_tables',
    islandName: isEn ? 'Lists & Tables' : 'Listas y Tablas',
    level,
    type: 'input',
    acceptFormats: 'number',
    allowScratchpad: true,
    prompt: isEn
      ? 'Count all the items in the table. How many are there IN TOTAL?'
      : 'Contá todos los elementos de la tabla. ¿Cuántos hay EN TOTAL?',
    visual: { kind: 'simple-table', props: { rows } },
    answer: String(total),
    displayAnswer: String(total),
    inputPlaceholder: '?',
    hint: isEn ? `Add the 3 rows: ${counts.join(' + ')}.` : `Sumá las 3 filas: ${counts.join(' + ')}.`,
    explanation: `${counts.join(' + ')} = ${total}.`,
  };
}

export function generateGrade2Question(islandId, level = 1, lang = 'es') {
  if (islandId === 'g2_numbers') return genG2Numbers(level, lang);
  if (islandId === 'g2_ops') return genG2Ops(level, lang);
  if (islandId === 'g2_geometry') return genG2Geometry(level, lang);
  if (islandId === 'g2_measure') return genG2Measure(level, lang);
  return genG2Tables(level, lang);
}

export function generateGrade2Round(islandId, level = 1, count = 10, lang = 'es') {
  const qs = [];
  for (let i = 0; i < count; i++) {
    qs.push(generateGrade2Question(islandId, level, lang));
  }
  return qs;
}

export function generateGrade2Exam(mode = 'short', lang = 'es') {
  const perAxis = mode === 'full' ? 4 : 2;
  const axes = ['g2_numbers', 'g2_ops', 'g2_geometry', 'g2_measure', 'g2_tables'];
  const all = [];
  for (const ax of axes) {
    for (let i = 0; i < perAxis; i++) {
      all.push({ ...generateGrade2Question(ax, i === 0 ? 1 : 2, lang), allowScratchpad: true });
    }
  }
  return shuffle(all);
}
