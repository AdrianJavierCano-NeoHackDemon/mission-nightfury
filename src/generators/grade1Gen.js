// Generador procedimental infinito BILINGÜE (ES / EN) — 1.º Grado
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

// === ISLA 1: NUMERACIÓN HASTA 100 (Conteo, Anterior/Posterior, Decenas, Mayor/Menor) ===
function genG1Counting(level, lang = 'es') {
  const isEn = lang === 'en';
  const mode =
    level === 1
      ? pick(['visual-count', 'before-after', 'bigger'])
      : pick(['visual-count', 'before-after', 'tens-ones', 'bigger']);

  if (mode === 'visual-count') {
    const count = level === 1 ? randInt(3, 10) : level === 2 ? randInt(8, 16) : randInt(12, 20);
    const items = [
      { emoji: '🐟', es: 'peces para Chimuelo', en: 'fish for Toothless' },
      { emoji: '⭐', es: 'estrellas mágicas', en: 'magic stars' },
      { emoji: '🥚', es: 'huevos de dragón', en: 'dragon eggs' },
      { emoji: '🍎', es: 'manzanas rojas', en: 'red apples' },
    ];
    const item = pick(items);
    const distractors = new Set();
    while (distractors.size < 3) {
      const d = Math.max(1, count + pick([-3, -2, -1, 1, 2, 3]));
      if (d !== count) distractors.add(String(d));
    }

    return {
      id: makeUid('g1c'),
      islandId: 'g1_counting',
      islandName: isEn ? 'Number Island' : 'Numeración',
      level,
      type: level === 3 ? 'input' : 'choice',
      acceptFormats: 'number',
      prompt: isEn
        ? `Count carefully! How many ${item.en} are there?`
        : `¡Contá despacito! ¿Cuántos ${item.es} hay?`,
      visual: { kind: 'emoji-count', props: { emoji: item.emoji, count } },
      options: level === 3 ? undefined : shuffle([String(count), ...Array.from(distractors)]),
      answer: String(count),
      displayAnswer: String(count),
      inputPlaceholder: isEn ? 'Number' : 'Número',
      hint: isEn
        ? 'Tap each picture as you count: 1, 2, 3...'
        : 'Tocá cada dibujo mientras contás: 1, 2, 3...',
      explanation: isEn
        ? `Counting one by one, there are ${count} ${item.en}.`
        : `Contando uno por uno, hay exactamente ${count} ${item.es}.`,
    };
  }

  if (mode === 'before-after') {
    const n = level === 1 ? randInt(2, 25) : level === 2 ? randInt(20, 60) : randInt(40, 98);
    const askAfter = Math.random() < 0.5;
    const ans = askAfter ? n + 1 : n - 1;
    const opts = shuffle(
      Array.from(new Set([ans, n, askAfter ? n + 2 : n - 2, askAfter ? n - 1 : n + 1])).map(String)
    );

    return {
      id: makeUid('g1c'),
      islandId: 'g1_counting',
      islandName: isEn ? 'Number Island' : 'Numeración',
      level,
      type: level === 1 ? 'choice' : 'input',
      acceptFormats: 'number',
      prompt: askAfter
        ? isEn
          ? `What number comes RIGHT AFTER ${n}?`
          : `¿Qué número viene DESPUÉS del ${n}?`
        : isEn
        ? `What number comes RIGHT BEFORE ${n}?`
        : `¿Qué número está ANTES del ${n}?`,
      subPrompt: askAfter ? `${n} → ___` : `___ → ${n}`,
      options: level === 1 ? opts : undefined,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: askAfter
        ? isEn
          ? `Add 1 more to ${n}.`
          : `Sumale 1 más al ${n}.`
        : isEn
        ? `Take away 1 from ${n}.`
        : `Sacale 1 al ${n}.`,
      explanation: askAfter
        ? isEn
          ? `After ${n} comes ${ans}.`
          : `Después del ${n} viene el ${ans}.`
        : isEn
        ? `Before ${n} comes ${ans}.`
        : `Antes del ${n} está el ${ans}.`,
    };
  }

  if (mode === 'bigger') {
    const maxN = level === 1 ? 25 : level === 2 ? 60 : 99;
    let a = randInt(2, maxN);
    let b = randInt(2, maxN);
    while (a === b) b = randInt(2, maxN);
    const askBigger = Math.random() < 0.6;
    const ans = askBigger ? Math.max(a, b) : Math.min(a, b);
    return {
      id: makeUid('g1c'),
      islandId: 'g1_counting',
      islandName: isEn ? 'Number Island' : 'Numeración',
      level,
      type: 'choice',
      prompt: askBigger
        ? isEn
          ? 'Which number is BIGGER?'
          : '¿Cuál de estos dos números es MÁS GRANDE?'
        : isEn
        ? 'Which number is SMALLER?'
        : '¿Cuál de estos dos números es MÁS CHICO?',
      subPrompt: `${a}   o   ${b}`,
      options: [String(a), String(b)],
      answer: String(ans),
      displayAnswer: String(ans),
      hint: isEn
        ? 'Look at which number comes later when counting from 1.'
        : 'Pensá qué número aparece más lejos cuando contás desde el 1.',
      explanation: askBigger
        ? isEn
          ? `${ans} is bigger than ${ans === a ? b : a}.`
          : `${ans} es más grande que ${ans === a ? b : a}.`
        : isEn
        ? `${ans} is smaller than ${ans === a ? b : a}.`
        : `${ans} es más chico que ${ans === a ? b : a}.`,
    };
  }

  const tens = randInt(1, level === 2 ? 5 : 9);
  const ones = randInt(1, 9);
  const ans = tens * 10 + ones;
  return {
    id: makeUid('g1c'),
    islandId: 'g1_counting',
    islandName: isEn ? 'Number Island' : 'Numeración',
    level,
    type: 'input',
    acceptFormats: 'number',
    prompt: isEn
      ? 'What number do you form with these tens and ones?'
      : '¿Qué número se arma con estas decenas y unidades?',
    subPrompt: isEn ? `${tens} tens + ${ones} ones` : `${tens} decenas + ${ones} unidades`,
    answer: String(ans),
    displayAnswer: String(ans),
    inputPlaceholder: '?',
    hint: isEn
      ? `${tens} tens is ${tens * 10}. Now add ${ones}!`
      : `${tens} decenas son ${tens * 10}. ¡Ahora sumale ${ones}!`,
    explanation: isEn
      ? `${tens} tens (${tens * 10}) + ${ones} ones = ${ans}.`
      : `${tens} decenas (${tens * 10}) + ${ones} unidades = ${ans}.`,
  };
}

// === ISLA 2: SUMAS, RESTAS, COMPLEMENTO AL 10, DOBLES Y MITADES (DGE Mendoza) ===
function genG1AddSub(level, lang = 'es') {
  const isEn = lang === 'en';
  const mode = pick(['add', 'sub', 'double', 'half', 'make10']);

  if (mode === 'make10') {
    const a = randInt(1, 9);
    const ans = 10 - a;
    const distractors = shuffle([1, 2, 3, 4, 5, 6, 7, 8, 9].filter((x) => x !== ans)).slice(0, 3);
    return {
      id: makeUid('g1a'),
      islandId: 'g1_addsub',
      islandName: isEn ? 'Operations' : 'Operaciones',
      level,
      type: level === 1 ? 'choice' : 'input',
      acceptFormats: 'number',
      prompt: isEn
        ? `How many more do you need to make 10?`
        : `¿Cuánto le falta al ${a} para llegar a 10?`,
      subPrompt: `${a} + ___ = 10`,
      options: level === 1 ? shuffle([String(ans), ...distractors.map(String)]) : undefined,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: isEn
        ? `Count up from ${a} until you reach 10!`
        : `Contá con los dedos desde el ${a} hasta llegar al 10.`,
      explanation: `${a} + ${ans} = 10.`,
    };
  }

  if (mode === 'double') {
    const n = level === 1 ? randInt(1, 5) : level === 2 ? randInt(3, 10) : randInt(6, 15);
    const ans = n * 2;
    const distractors = new Set();
    while (distractors.size < 3) {
      const d = Math.max(2, ans + pick([-3, -2, -1, 1, 2, 4]));
      if (d !== ans) distractors.add(String(d));
    }
    return {
      id: makeUid('g1a'),
      islandId: 'g1_addsub',
      islandName: isEn ? 'Operations' : 'Operaciones',
      level,
      type: level === 1 ? 'choice' : 'input',
      acceptFormats: 'number',
      prompt: isEn
        ? `What is DOUBLE of ${n}?`
        : `¿Cuál es el DOBLE de ${n}?`,
      subPrompt: `${n} + ${n} = ?`,
      visual: level === 1 ? { kind: 'emoji-add', props: { emoji: '🐟', a: n, b: n } } : undefined,
      options: level === 1 ? shuffle([String(ans), ...Array.from(distractors)]) : undefined,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: isEn
        ? `Double means adding ${n} + ${n}!`
        : `El doble es sumar dos veces el mismo número: ${n} + ${n}.`,
      explanation: isEn
        ? `Double of ${n} is ${n} + ${n} = ${ans}.`
        : `El doble de ${n} es ${n} + ${n} = ${ans}.`,
    };
  }

  if (mode === 'half') {
    const ans = level === 1 ? randInt(1, 5) : level === 2 ? randInt(3, 10) : randInt(5, 15);
    const n = ans * 2;
    const distractors = new Set();
    while (distractors.size < 3) {
      const d = Math.max(1, ans + pick([-2, -1, 1, 2, 3]));
      if (d !== ans) distractors.add(String(d));
    }
    return {
      id: makeUid('g1a'),
      islandId: 'g1_addsub',
      islandName: isEn ? 'Operations' : 'Operaciones',
      level,
      type: level === 1 ? 'choice' : 'input',
      acceptFormats: 'number',
      prompt: isEn
        ? `Toothless shares ${n} fish into 2 equal plates. What is HALF of ${n}?`
        : `Chimuelo reparte ${n} peces en 2 platos iguales. ¿Cuál es la MITAD de ${n}?`,
      subPrompt: isEn ? `Half of ${n} = ?` : `La mitad de ${n} = ?`,
      options: level === 1 ? shuffle([String(ans), ...Array.from(distractors)]) : undefined,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: isEn
        ? `Think: what number plus itself equals ${n}?`
        : `Pensá: ¿qué número sumado dos veces da ${n}?`,
      explanation: isEn
        ? `Half of ${n} is ${ans}, because ${ans} + ${ans} = ${n}.`
        : `La mitad de ${n} es ${ans}, porque ${ans} + ${ans} = ${n}.`,
    };
  }

  if (mode === 'add') {
    const a = level === 1 ? randInt(1, 5) : level === 2 ? randInt(4, 12) : randInt(10, 25);
    const b = level === 1 ? randInt(1, 5) : level === 2 ? randInt(3, 9) : randInt(5, 19);
    const ans = a + b;
    const emoji = pick(['🐟', '⭐', '🍪', '🐉']);
    const distractors = new Set();
    while (distractors.size < 3) {
      const d = Math.max(1, ans + pick([-2, -1, 1, 2, 3]));
      if (d !== ans) distractors.add(String(d));
    }

    return {
      id: makeUid('g1a'),
      islandId: 'g1_addsub',
      islandName: isEn ? 'Operations' : 'Operaciones',
      level,
      type: level === 1 ? 'choice' : 'input',
      acceptFormats: 'number',
      prompt: isEn
        ? `Toothless had ${a} and found ${b} more! How many in total?`
        : `¡Chimuelo tenía ${a} y ganó ${b} más! ¿Cuántos tiene en total?`,
      subPrompt: `${a} + ${b} = ?`,
      visual: level === 1 ? { kind: 'emoji-add', props: { emoji, a, b } } : undefined,
      options: level === 1 ? shuffle([String(ans), ...Array.from(distractors)]) : undefined,
      answer: String(ans),
      displayAnswer: String(ans),
      inputPlaceholder: '?',
      hint: isEn ? `Start from ${a} and count ${b} more!` : `Empezá desde el ${a} y contá ${b} más.`,
      explanation: `${a} + ${b} = ${ans}.`,
    };
  }

  const a = level === 1 ? randInt(4, 10) : level === 2 ? randInt(10, 18) : randInt(18, 35);
  const b = level === 1 ? randInt(1, a - 1) : level === 2 ? randInt(2, 8) : randInt(4, 12);
  const ans = a - b;
  const distractors = new Set();
  while (distractors.size < 3) {
    const d = Math.max(0, ans + pick([-2, -1, 1, 2, 3]));
    if (d !== ans) distractors.add(String(d));
  }
  return {
    id: makeUid('g1a'),
    islandId: 'g1_addsub',
    islandName: isEn ? 'Operations' : 'Operaciones',
    level,
    type: level === 1 ? 'choice' : 'input',
    acceptFormats: 'number',
    prompt: isEn
      ? `Toothless had ${a} treats and ate ${b}. How many are left?`
      : `Chimuelo tenía ${a} galletas y se comió ${b}. ¿Cuántas le quedaron?`,
    subPrompt: `${a} − ${b} = ?`,
    options: level === 1 ? shuffle([String(ans), ...Array.from(distractors)]) : undefined,
    answer: String(ans),
    displayAnswer: String(ans),
    inputPlaceholder: '?',
    hint: isEn ? `Count backwards ${b} steps from ${a}.` : `Contá para atrás ${b} pasos desde el ${a}.`,
    explanation: `${a} − ${b} = ${ans}.`,
  };
}

// === ISLA 3: FIGURAS (Bordes curvos/rectos, lados, vértices) Y CUERPOS (Esfera, Cubo, Cilindro) ===
function genG1Shapes(level, lang = 'es') {
  const isEn = lang === 'en';
  const mode = pick(['name', 'curved-straight', 'sides', 'solid-roll']);

  const flatShapes = [
    { key: 'cuadrado', es: 'Cuadrado', en: 'Square', sides: 4, curved: false },
    { key: 'rectangulo', es: 'Rectángulo', en: 'Rectangle', sides: 4, curved: false },
    { key: 'triangulo', es: 'Triángulo', en: 'Triangle', sides: 3, curved: false },
    { key: 'circulo', es: 'Círculo', en: 'Circle', sides: 0, curved: true },
  ];

  if (mode === 'curved-straight') {
    const target = pick(flatShapes);
    const ansEs = target.curved ? 'Borde curvo' : 'Bordes rectos';
    const ansEn = target.curved ? 'Curved edge' : 'Straight edges';
    return {
      id: makeUid('g1s'),
      islandId: 'g1_shapes',
      islandName: isEn ? 'Geometry' : 'Geometría',
      level,
      type: 'choice',
      prompt: isEn
        ? 'Look at the edges of this shape. Does it have straight edges or a curved edge?'
        : 'Mirá el borde de esta figura. ¿Tiene bordes rectos o borde curvo?',
      visual: { kind: 'simple-shape', props: { shape: target.key } },
      options: isEn ? ['Straight edges', 'Curved edge'] : ['Bordes rectos', 'Borde curvo'],
      answer: isEn ? ansEn : ansEs,
      displayAnswer: isEn ? ansEn : ansEs,
      hint: isEn
        ? 'Circles are round (curved). Squares, rectangles and triangles use straight lines.'
        : 'El círculo es redondo (curvo). El cuadrado, rectángulo y triángulo tienen rayitas rectas.',
      explanation: isEn
        ? `The ${target.en.toLowerCase()} has ${ansEn.toLowerCase()}.`
        : `El ${target.es.toLowerCase()} tiene ${ansEs.toLowerCase()}.`,
    };
  }

  if (mode === 'solid-roll') {
    const solids = [
      { key: 'esfera', es: 'Esfera (como una pelota)', en: 'Sphere (like a ball)', rolls: true },
      { key: 'cubo', es: 'Cubo (como un dado)', en: 'Cube (like a die)', rolls: false },
      { key: 'cilindro', es: 'Cilindro (como una lata)', en: 'Cylinder (like a can)', rolls: true },
    ];
    const target = pick(solids);
    const ans = target.rolls ? (isEn ? 'Yes, it can roll' : 'Sí, puede rodar') : isEn ? 'No, it has flat faces' : 'No, tiene caras planas';
    return {
      id: makeUid('g1s'),
      islandId: 'g1_shapes',
      islandName: isEn ? 'Geometry' : 'Geometría',
      level,
      type: 'choice',
      prompt: isEn
        ? `Look at this 3D shape: ${target.en}. Can it roll?`
        : `Mirá este cuerpo geométrico: ${target.es}. ¿Puede rodar?`,
      visual: { kind: 'simple-shape', props: { shape: target.key } },
      options: isEn
        ? ['Yes, it can roll', 'No, it has flat faces']
        : ['Sí, puede rodar', 'No, tiene caras planas'],
      answer: ans,
      displayAnswer: ans,
      hint: isEn
        ? 'Imagine pushing it on the floor: round surfaces roll!'
        : 'Imaginate empujarlo en el piso: los cuerpos redondos ruedan.',
      explanation: isEn
        ? `${target.en}: ${ans}.`
        : `${target.es}: ${ans}.`,
    };
  }

  if (mode === 'sides') {
    const target = pick(flatShapes.filter((s) => s.sides > 0));
    return {
      id: makeUid('g1s'),
      islandId: 'g1_shapes',
      islandName: isEn ? 'Geometry' : 'Geometría',
      level,
      type: 'choice',
      prompt: isEn
        ? `How many sides does this ${target.en.toLowerCase()} have?`
        : `¿Cuántos lados tiene este ${target.es.toLowerCase()}?`,
      visual: { kind: 'simple-shape', props: { shape: target.key } },
      options: ['0', '3', '4', '5'],
      answer: String(target.sides),
      displayAnswer: String(target.sides),
      hint: isEn ? 'Count each straight line around the shape.' : 'Contá cada rayita recta alrededor de la figura.',
      explanation: isEn
        ? `A ${target.en.toLowerCase()} has ${target.sides} sides.`
        : `El ${target.es.toLowerCase()} tiene ${target.sides} lados.`,
    };
  }

  const target = pick(flatShapes);
  const labelKey = isEn ? 'en' : 'es';
  return {
    id: makeUid('g1s'),
    islandId: 'g1_shapes',
    islandName: isEn ? 'Geometry' : 'Geometría',
    level,
    type: 'choice',
    prompt: isEn ? 'What shape is this?' : '¿Cómo se llama esta figura?',
    visual: { kind: 'simple-shape', props: { shape: target.key } },
    options: shuffle(flatShapes.map((s) => s[labelKey])),
    answer: target[labelKey],
    displayAnswer: target[labelKey],
    hint:
      target.key === 'circulo'
        ? isEn
          ? 'It is round like a wheel!'
          : '¡Es redondito como una rueda!'
        : isEn
        ? `Count its sides: it has ${target.sides} sides.`
        : `Contá sus lados: tiene ${target.sides} lados.`,
    explanation: isEn ? `This shape is a ${target.en}!` : `¡Esta figura es un ${target.es}!`,
  };
}

// === ISLA 4: MEDIDA COTIDIANA (cm, litro, kg) Y CALENDARIO (DGE Mendoza) ===
function genG1Measure(level, lang = 'es') {
  const isEn = lang === 'en';
  const mode = pick(['days', 'months', 'units']);

  if (mode === 'days') {
    const daysEs = ['Lunes', 'Martes', 'Miércoles', 'Jueves', 'Viernes', 'Sábado', 'Domingo'];
    const daysEn = ['Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday', 'Sunday'];
    const list = isEn ? daysEn : daysEs;
    const idx = randInt(0, 5);
    const askNext = Math.random() < 0.65;
    const day = list[idx];
    const ans = askNext ? list[idx + 1] : list[idx === 0 ? 6 : idx - 1];
    const distractors = shuffle(list.filter((d) => d !== ans && d !== day)).slice(0, 3);

    return {
      id: makeUid('g1m'),
      islandId: 'g1_measure',
      islandName: isEn ? 'Measure & Calendar' : 'Medida y Calendario',
      level,
      type: 'choice',
      prompt: askNext
        ? isEn
          ? `Calendar challenge: What day comes AFTER ${day}?`
          : `Desafío del calendario: ¿Qué día viene DESPUÉS del ${day}?`
        : isEn
        ? `Calendar challenge: What day comes BEFORE ${day}?`
        : `Desafío del calendario: ¿Qué día está ANTES del ${day}?`,
      subPrompt: `📅 ${day}`,
      options: shuffle([ans, ...distractors]),
      answer: ans,
      displayAnswer: ans,
      hint: isEn
        ? 'Say the days of the week in order: Monday, Tuesday, Wednesday...'
        : 'Recitá los días de la semana en orden: Lunes, Martes, Miércoles...',
      explanation: askNext
        ? isEn
          ? `After ${day} comes ${ans}.`
          : `Después del ${day} viene el ${ans}.`
        : isEn
        ? `Before ${day} comes ${ans}.`
        : `Antes del ${day} está el ${ans}.`,
    };
  }

  if (mode === 'months') {
    const monthsEs = ['Enero', 'Febrero', 'Marzo', 'Abril', 'Mayo', 'Junio', 'Julio', 'Agosto', 'Septiembre', 'Octubre', 'Noviembre', 'Diciembre'];
    const monthsEn = ['January', 'February', 'March', 'April', 'May', 'June', 'July', 'August', 'September', 'October', 'November', 'December'];
    const list = isEn ? monthsEn : monthsEs;
    const idx = randInt(0, 10);
    const ans = list[idx + 1];
    const distractors = shuffle(list.filter((m) => m !== ans && m !== list[idx])).slice(0, 3);
    return {
      id: makeUid('g1m'),
      islandId: 'g1_measure',
      islandName: isEn ? 'Measure & Calendar' : 'Medida y Calendario',
      level,
      type: 'choice',
      prompt: isEn
        ? `Which month of the year comes right AFTER ${list[idx]}?`
        : `¿Qué mes del año viene justo DESPUÉS de ${list[idx]}?`,
      subPrompt: `📆 ${list[idx]} → ___`,
      options: shuffle([ans, ...distractors]),
      answer: ans,
      displayAnswer: ans,
      hint: isEn ? 'Remember the 12 months of the year in order.' : 'Recordá los 12 meses del año en orden.',
      explanation: isEn
        ? `After ${list[idx]} comes ${ans}.`
        : `Después de ${list[idx]} viene ${ans}.`,
    };
  }

  const unitScenarios = [
    {
      esPrompt: '¿Qué unidad usamos para medir el LARGO de un lápiz?',
      enPrompt: 'Which unit do we use to measure the LENGTH of a pencil?',
      esAns: 'Centímetro (cm)',
      enAns: 'Centimeter (cm)',
      esWhy: 'Los centímetros (cm) sirven para medir longitudes cortas como un lápiz.',
      enWhy: 'Centimeters (cm) measure short lengths like a pencil.',
    },
    {
      esPrompt: '¿Qué unidad usamos para medir cuánta LECHE entra en una botella?',
      enPrompt: 'Which unit do we use to measure how much MILK fits in a bottle?',
      esAns: 'Litro (L)',
      enAns: 'Liter (L)',
      esWhy: 'Los líquidos (agua, leche, jugo) se miden en litros (L).',
      enWhy: 'Liquids (water, milk, juice) are measured in liters (L).',
    },
    {
      esPrompt: '¿Qué unidad usamos para saber cuánto PESA una bolsa de manzanas?',
      enPrompt: 'Which unit do we use to measure the WEIGHT of a bag of apples?',
      esAns: 'Kilogramo (kg)',
      enAns: 'Kilogram (kg)',
      esWhy: 'El peso de las frutas o cosas se mide en kilogramos (kg).',
      enWhy: 'Weight is measured in kilograms (kg).',
    },
  ];
  const s = pick(unitScenarios);
  return {
    id: makeUid('g1m'),
    islandId: 'g1_measure',
    islandName: isEn ? 'Measure & Calendar' : 'Medida y Calendario',
    level,
    type: 'choice',
    prompt: isEn ? s.enPrompt : s.esPrompt,
    options: isEn
      ? ['Centimeter (cm)', 'Liter (L)', 'Kilogram (kg)']
      : ['Centímetro (cm)', 'Litro (L)', 'Kilogramo (kg)'],
    answer: isEn ? s.enAns : s.esAns,
    displayAnswer: isEn ? s.enAns : s.esAns,
    hint: isEn
      ? 'cm = length, Liter = liquids, Kilogram = weight.'
      : 'cm = largo, Litro = líquidos, Kilogramo = peso.',
    explanation: isEn ? s.enWhy : s.esWhy,
  };
}

// === ISLA 5: LISTAS, TABLAS DE CONTEO Y SERIES (DGE Mendoza) ===
function genG1Tables(level, lang = 'es') {
  const isEn = lang === 'en';
  const mode = Math.random() < 0.65 ? 'table' : 'path';

  if (mode === 'table') {
    const counts = shuffle([2, 3, 4, 5, 6, 7]).slice(0, 3);
    const rows = [
      { label: isEn ? 'Fish' : 'Peces', emoji: '🐟', count: counts[0] },
      { label: isEn ? 'Apples' : 'Manzanas', emoji: '🍎', count: counts[1] },
      { label: isEn ? 'Cookies' : 'Galletas', emoji: '🍪', count: counts[2] },
    ];
    const sorted = [...rows].sort((a, b) => b.count - a.count);
    const askWhat = level === 1 ? pick(['max', 'read']) : pick(['max', 'min', 'read']);

    if (askWhat === 'max') {
      return {
        id: makeUid('g1t'),
        islandId: 'g1_tables',
        islandName: isEn ? 'Lists & Tables' : 'Listas y Tablas',
        level,
        type: 'choice',
        prompt: isEn
          ? 'Look at Toothless’s snack table. Which food has the MOST?'
          : 'Mirá la tabla de comida de Chimuelo. ¿De cuál hay MÁS?',
        visual: { kind: 'simple-table', props: { rows } },
        options: rows.map((r) => r.label),
        answer: sorted[0].label,
        displayAnswer: sorted[0].label,
        hint: isEn ? 'Count the icons in each row and pick the longest row!' : 'Contá los dibujos de cada fila y elegí la más larga.',
        explanation: isEn
          ? `${sorted[0].label} has the most with ${sorted[0].count}.`
          : `Hay más ${sorted[0].label}, con ${sorted[0].count} en total.`,
      };
    }

    if (askWhat === 'min') {
      const lowest = sorted[sorted.length - 1];
      return {
        id: makeUid('g1t'),
        islandId: 'g1_tables',
        islandName: isEn ? 'Lists & Tables' : 'Listas y Tablas',
        level,
        type: 'choice',
        prompt: isEn
          ? 'Look at the table. Which food has the LEAST?'
          : 'Mirá la tabla. ¿De cuál hay MENOS?',
        visual: { kind: 'simple-table', props: { rows } },
        options: rows.map((r) => r.label),
        answer: lowest.label,
        displayAnswer: lowest.label,
        hint: isEn ? 'Pick the row with the fewest pictures.' : 'Elegí la fila que tiene menos dibujitos.',
        explanation: isEn
          ? `${lowest.label} has the least with only ${lowest.count}.`
          : `Hay menos ${lowest.label}, con solo ${lowest.count}.`,
      };
    }

    const target = pick(rows);
    return {
      id: makeUid('g1t'),
      islandId: 'g1_tables',
      islandName: isEn ? 'Lists & Tables' : 'Listas y Tablas',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: isEn
        ? `Look at the table. How many "${target.label}" are registered?`
        : `Mirá la tabla. ¿Cuántos "${target.label}" hay anotados?`,
      visual: { kind: 'simple-table', props: { rows } },
      answer: String(target.count),
      displayAnswer: String(target.count),
      inputPlaceholder: '?',
      hint: isEn ? `Count only the ${target.label} row.` : `Contá solamente la fila de ${target.label}.`,
      explanation: isEn
        ? `In the ${target.label} row there are ${target.count}.`
        : `En la fila de ${target.label} hay ${target.count}.`,
    };
  }

  const step = level === 1 ? 1 : level === 2 ? pick([2, 10]) : pick([2, 5, 10]);
  const start = step === 10 ? randInt(1, 5) * 10 : randInt(1, 12);
  const full = Array.from({ length: 5 }, (_, i) => start + i * step);
  const blankIdx = pick([2, 3, 4]);
  const items = full.map((v, i) => (i === blankIdx ? null : v));

  return {
    id: makeUid('g1t'),
    islandId: 'g1_tables',
    islandName: isEn ? 'Lists & Tables' : 'Listas y Tablas',
    level,
    type: 'sequence-input',
    acceptFormats: 'number',
    prompt: isEn
      ? 'Complete the missing number on Toothless’s path!'
      : '¡Completá el número que falta en el caminito de Chimuelo!',
    sequence: { items, answers: [String(full[blankIdx])], full },
    answer: String(full[blankIdx]),
    displayAnswer: String(full[blankIdx]),
    hint: isEn ? `This path jumps by +${step} each time.` : `Este caminito salta de +${step} en +${step}.`,
    explanation: `${full.join(' → ')}.`,
  };
}

export function generateGrade1Question(islandId, level = 1, lang = 'es') {
  if (islandId === 'g1_counting') return genG1Counting(level, lang);
  if (islandId === 'g1_addsub') return genG1AddSub(level, lang);
  if (islandId === 'g1_shapes') return genG1Shapes(level, lang);
  if (islandId === 'g1_measure') return genG1Measure(level, lang);
  return genG1Tables(level, lang);
}

export function generateGrade1Round(islandId, level = 1, count = 10, lang = 'es') {
  const qs = [];
  for (let i = 0; i < count; i++) {
    qs.push(generateGrade1Question(islandId, level, lang));
  }
  return qs;
}

export function generateGrade1Exam(mode = 'short', lang = 'es') {
  const perAxis = mode === 'full' ? 4 : 2;
  const axes = ['g1_counting', 'g1_addsub', 'g1_shapes', 'g1_measure', 'g1_tables'];
  const all = [];
  for (const ax of axes) {
    for (let i = 0; i < perAxis; i++) {
      all.push(generateGrade1Question(ax, i === 0 ? 1 : 2, lang));
    }
  }
  return shuffle(all);
}
