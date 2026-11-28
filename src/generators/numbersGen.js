// Generador procedimental infinito — Isla 1: Número y Sistema de Numeración (hasta 10.000)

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

export function formatAr(n) {
  return Number(n).toLocaleString('es-AR');
}

export function numberToWords(n) {
  if (n === 0) return 'cero';
  if (n === 10000) return 'diez mil';

  const units = ['', 'uno', 'dos', 'tres', 'cuatro', 'cinco', 'seis', 'siete', 'ocho', 'nueve'];
  const teens = [
    'diez', 'once', 'doce', 'trece', 'catorce', 'quince',
    'dieciséis', 'diecisiete', 'dieciocho', 'diecinueve',
  ];
  const twenties = [
    'veinte', 'veintiuno', 'veintidós', 'veintitrés', 'veinticuatro',
    'veinticinco', 'veintiséis', 'veintisiete', 'veintiocho', 'veintinueve',
  ];
  const tens = [
    '', '', 'veinte', 'treinta', 'cuarenta', 'cincuenta',
    'sesenta', 'setenta', 'ochenta', 'noventa',
  ];
  const hundreds = [
    '', 'ciento', 'doscientos', 'trescientos', 'cuatrocientos',
    'quinientos', 'seiscientos', 'setecientos', 'ochocientos', 'novecientos',
  ];

  const parts = [];
  const mil = Math.floor(n / 1000);
  const rem = n % 1000;

  if (mil > 0) {
    if (mil === 1) parts.push('mil');
    else parts.push(`${units[mil]} mil`);
  }

  if (rem > 0) {
    if (rem === 100) {
      parts.push('cien');
    } else {
      const c = Math.floor(rem / 100);
      const dRem = rem % 100;
      if (c > 0) parts.push(hundreds[c]);
      if (dRem > 0) {
        if (dRem < 10) parts.push(units[dRem]);
        else if (dRem < 20) parts.push(teens[dRem - 10]);
        else if (dRem < 30) parts.push(twenties[dRem - 20]);
        else {
          const d = Math.floor(dRem / 10);
          const u = dRem % 10;
          parts.push(u === 0 ? tens[d] : `${tens[d]} y ${units[u]}`);
        }
      }
    }
  }

  return parts.join(' ');
}

function makeUid() {
  return `num-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function generateTrickyZeroNumber() {
  const m = randInt(1, 9);
  const variant = pick(['m00u', 'm0d0', 'm0du', 'mc0u']);
  if (variant === 'm00u') return m * 1000 + randInt(1, 9);
  if (variant === 'm0d0') return m * 1000 + randInt(1, 9) * 10;
  if (variant === 'm0du') return m * 1000 + randInt(1, 9) * 10 + randInt(1, 9);
  return m * 1000 + randInt(1, 9) * 100 + randInt(1, 9);
}

function genWordsToNumber(level) {
  let n;
  if (level === 1) {
    n = randInt(1, 5) * 1000 + randInt(1, 9) * 100 + randInt(1, 9) * 10;
  } else if (level === 2) {
    n = randInt(1, 9) * 1000 + randInt(0, 9) * 100 + randInt(0, 9) * 10 + randInt(1, 9);
  } else {
    n = Math.random() < 0.85 ? generateTrickyZeroNumber() : 10000;
  }

  const words = numberToWords(n);
  const formatted = formatAr(n);

  return {
    id: makeUid(),
    islandId: 'numbers',
    islandName: 'Número y Sistema de Numeración',
    level,
    type: 'input',
    acceptFormats: 'number',
    prompt: 'Escribí este número usando cifras:',
    subPrompt: `“${words.charAt(0).toUpperCase() + words.slice(1)}”`,
    answer: String(n),
    displayAnswer: formatted,
    inputPlaceholder: 'Ej: 4.520',
    hint: 'Recordá que después de la palabra "mil" siempre van 3 cifras. Si falta alguna centena o decena, poné un 0.',
    explanation: `“${words}” se escribe ${formatted}.`,
  };
}

function genNumberToWords(level) {
  let n;
  if (level === 1) {
    n = randInt(1, 6) * 1000 + randInt(1, 9) * 100 + randInt(1, 9) * 10;
  } else if (level === 2) {
    n = randInt(1, 9) * 1000 + randInt(1, 9) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
  } else {
    n = generateTrickyZeroNumber();
  }

  const correct = numberToWords(n);
  const distractors = new Set();

  const m = Math.floor(n / 1000);
  const c = Math.floor((n % 1000) / 100);
  const d = Math.floor((n % 100) / 10);
  const u = n % 10;

  const candidates = [
    m * 1000 + d * 100 + c * 10 + u,
    m * 1000 + u * 100 + d * 10 + c,
    m * 1000 + c * 100 + u * 10 + d,
    m * 1000 + (c === 0 ? u * 10 : 0) + (d === 0 ? u : d),
    m * 1000 + (c === 0 ? d * 100 : c * 100) + u * 10,
    Math.min(9999, n + 100),
    Math.max(1001, n - 100),
    Math.min(9999, n + 90),
  ];

  for (const cand of candidates) {
    if (cand > 0 && cand <= 10000 && cand !== n) {
      distractors.add(numberToWords(cand));
    }
    if (distractors.size >= 3) break;
  }
  while (distractors.size < 3) {
    const r = randInt(1000, 9999);
    if (r !== n) distractors.add(numberToWords(r));
  }

  const cap = (s) => s.charAt(0).toUpperCase() + s.slice(1);
  const correctCap = cap(correct);
  const options = shuffle([correctCap, ...Array.from(distractors).slice(0, 3).map(cap)]);

  return {
    id: makeUid(),
    islandId: 'numbers',
    islandName: 'Número y Sistema de Numeración',
    level,
    type: 'choice',
    prompt: '¿Cómo se lee correctamente este número?',
    subPrompt: formatAr(n),
    options,
    answer: correctCap,
    displayAnswer: correctCap,
    hint: 'Leé primero lo que está antes del punto y decí "mil". Después leé con cuidado las últimas tres cifras.',
    explanation: `${formatAr(n)} se lee: “${correctCap}”.`,
  };
}

function genPlaceValue(level) {
  let digits;
  if (level === 3) {
    const n = generateTrickyZeroNumber();
    digits = String(n).split('').map(Number);
  } else {
    const pool = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9]);
    digits = pool.slice(0, 4);
  }

  const n = digits[0] * 1000 + digits[1] * 100 + digits[2] * 10 + digits[3];
  const nonZeroIndices = digits.map((d, idx) => (d !== 0 ? idx : -1)).filter((i) => i !== -1);
  const posIdx = pick(level === 1 ? [0, 1] : nonZeroIndices);
  const multipliers = [1000, 100, 10, 1];
  const placeNames = ['Unidades de Mil', 'Centenas', 'Decenas', 'Unidades'];
  const digit = digits[posIdx];
  const value = digit * multipliers[posIdx];

  const isInput = level >= 2 && Math.random() < 0.5;
  const formattedNum = formatAr(n);
  const strIndex = posIdx === 0 ? 0 : posIdx + 1;

  if (isInput) {
    return {
      id: makeUid(),
      islandId: 'numbers',
      islandName: 'Número y Sistema de Numeración',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: `¿Cuánto vale el dígito resaltado (${digit}) en este número?`,
      highlightNumber: { numStr: formattedNum, highlightIndex: strIndex },
      answer: String(value),
      displayAnswer: formatAr(value),
      inputPlaceholder: 'Ej: 4.000',
      hint: `Fijate en qué columna está el ${digit}: está en las ${placeNames[posIdx]}.`,
      explanation: `En ${formattedNum}, el ${digit} está en las ${placeNames[posIdx]}, así que vale ${formatAr(value)}.`,
    };
  }

  const rawOpts = Array.from(
    new Set([digit, digit * 10, digit * 100, digit * 1000].map((v) => formatAr(v)))
  );
  const options = shuffle(rawOpts);

  return {
    id: makeUid(),
    islandId: 'numbers',
    islandName: 'Número y Sistema de Numeración',
    level,
    type: 'choice',
    prompt: `¿Cuánto vale el dígito resaltado (${digit}) en este número?`,
    highlightNumber: { numStr: formattedNum, highlightIndex: strIndex },
    options,
    answer: formatAr(value),
    displayAnswer: formatAr(value),
    hint: 'Contá de atrás para adelante: Unidades, Decenas, Centenas, Unidades de Mil.',
    explanation: `El ${digit} ocupa el lugar de las ${placeNames[posIdx]}, por eso su valor es ${formatAr(value)}.`,
  };
}

function genComposeNumber(level) {
  let n;
  if (level === 1) {
    n = randInt(1, 8) * 1000 + randInt(1, 9) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
  } else if (level === 2) {
    n = randInt(1, 9) * 1000 + randInt(0, 9) * 100 + randInt(0, 9) * 10 + randInt(1, 9);
  } else {
    n = generateTrickyZeroNumber();
  }

  const m = Math.floor(n / 1000) * 1000;
  const c = Math.floor((n % 1000) / 100) * 100;
  const d = Math.floor((n % 100) / 10) * 10;
  const u = n % 10;

  let parts = [m, c, d, u].filter((x) => x > 0);
  if (level >= 2) parts = shuffle(parts);
  const expr = parts.map((x) => formatAr(x)).join(' + ');

  return {
    id: makeUid(),
    islandId: 'numbers',
    islandName: 'Número y Sistema de Numeración',
    level,
    type: 'input',
    acceptFormats: 'number',
    prompt: '¿Qué número se arma al sumar estas partes?',
    subPrompt: expr,
    answer: String(n),
    displayAnswer: formatAr(n),
    inputPlaceholder: 'Escribí el número',
    hint:
      level >= 2
        ? '¡Ojo! Las partes pueden estar desordenadas o puede faltar alguna posición (ahí va un 0). Ordenalas de mayor a menor.'
        : 'Sumá cada posición: miles, cienes, dieces y unos.',
    explanation: `Ordenando de mayor a menor: ${[m, c, d, u]
      .filter((x) => x > 0)
      .map(formatAr)
      .join(' + ')} = ${formatAr(n)}.`,
  };
}

function genNumberSequence(level) {
  let step;
  let start;
  let blankIndices;

  if (level === 1) {
    step = pick([10, 100, 1000]);
    if (step === 1000) start = randInt(1, 5) * 1000 + randInt(0, 9) * 100;
    else if (step === 100) start = randInt(1, 7) * 1000 + randInt(1, 4) * 100;
    else start = randInt(1, 7) * 1000 + randInt(1, 8) * 100 + randInt(1, 4) * 10;
    blankIndices = [pick([2, 3, 4])];
  } else if (level === 2) {
    step = pick([10, -10, 100, -100, 1000]);
    if (step === 1000) start = randInt(1, 4) * 1000 + randInt(1, 9) * 10;
    else if (step === 100) start = randInt(1, 6) * 1000 + randInt(2, 5) * 100;
    else if (step === -100) start = randInt(3, 8) * 1000 + randInt(5, 8) * 100;
    else if (step === 10) start = randInt(2, 8) * 1000 + randInt(1, 8) * 100 + randInt(1, 4) * 10;
    else start = randInt(2, 8) * 1000 + randInt(1, 8) * 100 + randInt(5, 8) * 10;
    blankIndices = [2, 4];
  } else {
    const thousand = randInt(2, 9) * 1000;
    step = pick([-100, -10]);
    start = step === -100 ? thousand + pick([100, 200]) : thousand + pick([10, 20]);
    blankIndices = [2, 3];
  }

  const full = Array.from({ length: 5 }, (_, i) => start + i * step);
  const items = full.map((val, idx) => (blankIndices.includes(idx) ? null : val));
  const answers = blankIndices.map((idx) => String(full[idx]));

  const dirText = step > 0 ? `sumando ${formatAr(step)}` : `restando ${formatAr(Math.abs(step))}`;

  return {
    id: makeUid(),
    islandId: 'numbers',
    islandName: 'Número y Sistema de Numeración',
    level,
    type: 'sequence-input',
    acceptFormats: 'number',
    prompt: 'Descubrí la regla de la escala y completá los casilleros vacíos:',
    sequence: { items, answers, full },
    answer: answers.join(','),
    displayAnswer: answers.map((a) => formatAr(Number(a))).join(' y '),
    hint: `Mirá los dos primeros números (${formatAr(full[0])} y ${formatAr(full[1])}). ¿Sube o baja? ¿De cuánto en cuánto?`,
    explanation: `Esta escala va ${dirText} en cada paso. La serie completa es: ${full.map(formatAr).join(' → ')}.`,
  };
}

// 6. Descomponer un número en UM + C + D + U (4 casilleros interactivos)
function genDecomposePositional(level) {
  let n;
  if (level === 1) {
    n = randInt(1, 8) * 1000 + randInt(1, 9) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
  } else if (level === 2) {
    n = randInt(1, 9) * 1000 + randInt(0, 9) * 100 + randInt(0, 9) * 10 + randInt(0, 9);
  } else {
    n = generateTrickyZeroNumber();
  }

  const um = Math.floor(n / 1000);
  const c = Math.floor((n % 1000) / 100);
  const d = Math.floor((n % 100) / 10);
  const u = n % 10;

  const formatted = formatAr(n);
  const answers = [String(um), String(c), String(d), String(u)];

  return {
    id: makeUid(),
    islandId: 'numbers',
    islandName: 'Número y Sistema de Numeración',
    level,
    type: 'decompose-pos',
    acceptFormats: 'number',
    prompt: 'Descomponé este número según su valor posicional (UM + C + D + U):',
    subPrompt: formatted,
    positionalAnswers: answers,
    answer: answers.join(','),
    displayAnswer: `${um} UM + ${c} C + ${d} D + ${u} U`,
    hint: 'Mirá cada cifra de izquierda a derecha: Unidad de Mil (UM), Centena (C), Decena (D) y Unidad (U). Si hay un 0, escribí 0 en ese casillero.',
    explanation: `${formatted} tiene ${um} Unidad(es) de Mil, ${c} Centena(s), ${d} Decena(s) y ${u} Unidad(es): ${um} UM + ${c} C + ${d} D + ${u} U.`,
  };
}

// 7. Armar un número a partir de UM + C + D + U (en orden o mezclado en Nivel 3)
function genComposePositional(level) {
  let n;
  if (level === 1) {
    n = randInt(1, 8) * 1000 + randInt(1, 9) * 100 + randInt(1, 9) * 10 + randInt(1, 9);
  } else if (level === 2) {
    n = randInt(1, 9) * 1000 + randInt(0, 9) * 100 + randInt(0, 9) * 10 + randInt(1, 9);
  } else {
    n = generateTrickyZeroNumber();
  }

  const um = Math.floor(n / 1000);
  const c = Math.floor((n % 1000) / 100);
  const d = Math.floor((n % 100) / 10);
  const u = n % 10;

  let parts = [];
  if (um > 0) parts.push(`${um} UM`);
  if (c > 0 || level === 1) parts.push(`${c} C`);
  if (d > 0 || level === 1) parts.push(`${d} D`);
  if (u > 0 || level === 1) parts.push(`${u} U`);

  if (level >= 3) {
    parts = shuffle(parts);
  }

  const expr = parts.join(' + ');
  const formatted = formatAr(n);

  return {
    id: makeUid(),
    islandId: 'numbers',
    islandName: 'Número y Sistema de Numeración',
    level,
    type: 'input',
    acceptFormats: 'number',
    prompt: '¿Qué número se forma con esta descomposición posicional?',
    subPrompt: expr,
    answer: String(n),
    displayAnswer: formatted,
    inputPlaceholder: 'Ej: 4.528',
    hint:
      level >= 3
        ? '¡Atención! Las posiciones pueden estar desordenadas y las que faltan valen 0. Ordenalas siempre así: UM → C → D → U.'
        : 'Ubicá cada dígito en su lugar: UM (miles), C (cienes), D (dieces) y U (unos). Si falta una letra, poné 0.',
    explanation: `Ordenando las posiciones (${um} UM + ${c} C + ${d} D + ${u} U) obtenemos ${um * 1000} + ${c * 100} + ${d * 10} + ${u} = ${formatted}.`,
  };
}

export function generateNumbersQuestion(level = 1) {
  const generators = [
    genDecomposePositional,
    genComposePositional,
    genWordsToNumber,
    genNumberToWords,
    genPlaceValue,
    genComposeNumber,
    genNumberSequence,
  ];
  return pick(generators)(level);
}

export function generateNumbersRound(level = 1, count = 10) {
  // Aseguramos siempre ejercicios de descomposición y armado UM+C+D+U en cada ronda de 10
  const generators = [
    genDecomposePositional,
    genComposePositional,
    genWordsToNumber,
    genNumberToWords,
    genPlaceValue,
    genDecomposePositional,
    genComposeNumber,
    genNumberSequence,
    genComposePositional,
    genNumberSequence,
  ];
  const questions = [];
  for (let i = 0; i < count; i++) questions.push(generators[i % generators.length](level));
  return shuffle(questions);
}
