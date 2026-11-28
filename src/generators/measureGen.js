// Generador procedimental infinito — Isla 4: Medida (Longitud: km, m, cm, mm)
import { formatAr } from './numbersGen.js';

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

function makeUid() {
  return `mea-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const OBJECT_UNIT_BANK = [
  { item: 'la distancia que vuela Chimuelo desde Berk hasta otra isla lejana', unit: 'km (kilómetros)', why: 'Las distancias largas entre lugares o ciudades se miden en kilómetros.' },
  { item: 'la distancia de un viaje en auto desde Buenos Aires hasta Mar del Plata', unit: 'km (kilómetros)', why: 'Los viajes en ruta son muy largos y se miden en kilómetros.' },
  { item: 'el largo de una pista de aterrizaje para dragones', unit: 'm (metros)', why: 'Lugares grandes como patios, aulas o pistas se miden en metros.' },
  { item: 'la altura de la puerta de tu aula', unit: 'm (metros)', why: 'Una puerta mide alrededor de 2 metros.' },
  { item: 'el largo de la cancha de fútbol de la escuela', unit: 'm (metros)', why: 'Una cancha se mide en metros.' },
  { item: 'el ancho de la ventana del Gran Salón de Berk', unit: 'm (metros)', why: 'Las aberturas grandes como puertas y ventanas se miden en metros.' },
  { item: 'el largo de tu lápiz negro', unit: 'cm (centímetros)', why: 'Los objetos escolares como lápices o reglas se miden en centímetros.' },
  { item: 'el alto de tu cuaderno de Matemática', unit: 'cm (centímetros)', why: 'Un cuaderno mide cerca de 20 a 30 centímetros.' },
  { item: 'el largo de una zapatilla de 4.º grado', unit: 'cm (centímetros)', why: 'El calzado se mide en centímetros.' },
  { item: 'el largo de un pez pequeño que come Chimuelo', unit: 'cm (centímetros)', why: 'Un pez pequeño mide unos 15 a 25 centímetros.' },
  { item: 'el grosor de una moneda', unit: 'mm (milímetros)', why: 'Las cosas muy finitas como una moneda se miden en milímetros.' },
  { item: 'el largo de una hormiga chiquita', unit: 'mm (milímetros)', why: 'Los insectos diminutos miden apenas unos pocos milímetros.' },
  { item: 'el grosor de la punta de un lápiz o de una uña', unit: 'mm (milímetros)', why: 'Algo tan chiquito y finito se mide en milímetros.' },
];

const ALL_UNITS = ['km (kilómetros)', 'm (metros)', 'cm (centímetros)', 'mm (milímetros)'];

function genChooseUnit(level) {
  const entry = pick(OBJECT_UNIT_BANK);
  return {
    id: makeUid(),
    islandId: 'measure',
    islandName: 'Medida (Longitud)',
    level,
    type: 'choice',
    prompt: `¿Qué unidad de medida conviene usar para medir ${entry.item}?`,
    options: ALL_UNITS,
    answer: entry.unit,
    displayAnswer: entry.unit,
    hint: 'Pensá en el tamaño real: km para rutas/islas, m para puertas/aulas, cm para útiles, mm para cosas diminutas.',
    explanation: `Lo más adecuado es usar ${entry.unit}. ${entry.why}`,
  };
}

function genForwardConversion(level) {
  const convType = pick(['m_to_cm', 'km_to_m', 'cm_to_mm']);

  if (convType === 'm_to_cm') {
    const val = level === 1 ? randInt(1, 9) : randInt(2, 25);
    const ans = val * 100;
    return {
      id: makeUid(),
      islandId: 'measure',
      islandName: 'Medida (Longitud)',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: 'Completá la equivalencia de longitud:',
      subPrompt: `${val} m = ___ cm`,
      inputSuffix: 'cm',
      answer: String(ans),
      displayAnswer: `${formatAr(ans)} cm`,
      inputPlaceholder: 'Número',
      hint: 'Recordá que 1 m = 100 cm. ¡Multiplicá por 100!',
      explanation: `Como 1 metro tiene 100 centímetros, hacemos ${val} × 100 = ${formatAr(ans)} cm.`,
    };
  }

  if (convType === 'km_to_m') {
    const val = level === 1 ? randInt(1, 5) : randInt(2, 9);
    const ans = val * 1000;
    return {
      id: makeUid(),
      islandId: 'measure',
      islandName: 'Medida (Longitud)',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: 'Completá la equivalencia de longitud:',
      subPrompt: `${val} km = ___ m`,
      inputSuffix: 'm',
      answer: String(ans),
      displayAnswer: `${formatAr(ans)} m`,
      inputPlaceholder: 'Número',
      hint: 'Recordá que 1 km = 1.000 m. ¡Agregale tres ceros!',
      explanation: `Como 1 kilómetro equivale a 1.000 metros, ${val} × 1.000 = ${formatAr(ans)} m.`,
    };
  }

  const val = level === 1 ? randInt(2, 9) : randInt(10, 45);
  const ans = val * 10;
  return {
    id: makeUid(),
    islandId: 'measure',
    islandName: 'Medida (Longitud)',
    level,
    type: 'input',
    acceptFormats: 'number',
    prompt: 'Completá la equivalencia de longitud:',
    subPrompt: `${val} cm = ___ mm`,
    inputSuffix: 'mm',
    answer: String(ans),
    displayAnswer: `${formatAr(ans)} mm`,
    inputPlaceholder: 'Número',
    hint: 'Recordá que 1 cm = 10 mm. ¡Multiplicá por 10!',
    explanation: `Como 1 centímetro equivale a 10 milímetros, ${val} × 10 = ${formatAr(ans)} mm.`,
  };
}

function genReverseConversion(level) {
  const convType = pick(['cm_to_m', 'm_to_km', 'mm_to_cm']);
  const useChoice = level === 1;

  if (convType === 'cm_to_m') {
    const ans = randInt(2, 9);
    const val = ans * 100;
    const base = {
      id: makeUid(),
      islandId: 'measure',
      islandName: 'Medida (Longitud)',
      level,
      prompt: 'Convertí esta medida a metros:',
      subPrompt: `${formatAr(val)} cm = ___ m`,
      inputSuffix: 'm',
      hint: 'Cada 100 cm es 1 metro. Sacale dos ceros al número.',
      explanation: `Como 100 cm = 1 m, entonces ${formatAr(val)} cm = ${ans} m.`,
    };
    if (useChoice) {
      return {
        ...base,
        type: 'choice',
        options: shuffle([`${ans} m`, `${ans * 10} m`, `${ans * 100} m`, `${ans + 2} m`]),
        answer: `${ans} m`,
        displayAnswer: `${ans} m`,
      };
    }
    return {
      ...base,
      type: 'input',
      acceptFormats: 'number',
      answer: String(ans),
      displayAnswer: `${ans} m`,
      inputPlaceholder: 'Metros',
    };
  }

  if (convType === 'm_to_km') {
    const ans = randInt(2, 9);
    const val = ans * 1000;
    const base = {
      id: makeUid(),
      islandId: 'measure',
      islandName: 'Medida (Longitud)',
      level,
      prompt: 'Convertí esta distancia a kilómetros:',
      subPrompt: `${formatAr(val)} m = ___ km`,
      inputSuffix: 'km',
      hint: 'Cada 1.000 metros es 1 kilómetro. Sacale tres ceros.',
      explanation: `Como 1.000 m = 1 km, entonces ${formatAr(val)} m = ${ans} km.`,
    };
    if (useChoice) {
      return {
        ...base,
        type: 'choice',
        options: shuffle([`${ans} km`, `${ans * 10} km`, `${ans * 100} km`, `${ans + 1} km`]),
        answer: `${ans} km`,
        displayAnswer: `${ans} km`,
      };
    }
    return {
      ...base,
      type: 'input',
      acceptFormats: 'number',
      answer: String(ans),
      displayAnswer: `${ans} km`,
      inputPlaceholder: 'Kilómetros',
    };
  }

  const ans = randInt(3, 18);
  const val = ans * 10;
  return {
    id: makeUid(),
    islandId: 'measure',
    islandName: 'Medida (Longitud)',
    level,
    type: 'input',
    acceptFormats: 'number',
    prompt: 'Convertí esta medida a centímetros:',
    subPrompt: `${val} mm = ___ cm`,
    inputSuffix: 'cm',
    answer: String(ans),
    displayAnswer: `${ans} cm`,
    inputPlaceholder: 'Centímetros',
    hint: 'Cada 10 mm es 1 cm. Sacale un cero.',
    explanation: `Como 10 mm = 1 cm, entonces ${val} mm = ${ans} cm.`,
  };
}

function genCompoundOrCompare(level) {
  const variant = pick(['m_cm', 'km_m', 'cm_mm', 'compare']);

  if (variant === 'm_cm') {
    const m = randInt(1, 6);
    const cm = pick([20, 25, 35, 50, 75, 80]);
    const ans = m * 100 + cm;
    return {
      id: makeUid(),
      islandId: 'measure',
      islandName: 'Medida (Longitud)',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: 'Pasá toda esta medida a centímetros:',
      subPrompt: `${m} m y ${cm} cm = ___ cm`,
      inputSuffix: 'cm',
      answer: String(ans),
      displayAnswer: `${ans} cm`,
      inputPlaceholder: 'cm totales',
      hint: `Primero pasá ${m} m a centímetros (${m * 100} cm) y después sumale ${cm} cm.`,
      explanation: `${m} m = ${m * 100} cm. Si le sumamos ${cm} cm, nos da ${ans} cm.`,
    };
  }

  if (variant === 'km_m') {
    const km = randInt(1, 5);
    const m = pick([200, 250, 500, 750, 800]);
    const ans = km * 1000 + m;
    return {
      id: makeUid(),
      islandId: 'measure',
      islandName: 'Medida (Longitud)',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: 'Chimuelo voló esta distancia. Pasala toda a metros:',
      subPrompt: `${km} km y ${m} m = ___ m`,
      inputSuffix: 'm',
      answer: String(ans),
      displayAnswer: `${formatAr(ans)} m`,
      inputPlaceholder: 'metros totales',
      hint: `Pasá ${km} km a metros (${formatAr(km * 1000)} m) y sumale ${m} m.`,
      explanation: `${km} km = ${formatAr(km * 1000)} m. Sumando los ${m} m obtenemos ${formatAr(ans)} m.`,
    };
  }

  if (variant === 'cm_mm') {
    const cm = randInt(2, 9);
    const mm = randInt(2, 8);
    const ans = cm * 10 + mm;
    return {
      id: makeUid(),
      islandId: 'measure',
      islandName: 'Medida (Longitud)',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: 'Pasá esta medida a milímetros:',
      subPrompt: `${cm} cm y ${mm} mm = ___ mm`,
      inputSuffix: 'mm',
      answer: String(ans),
      displayAnswer: `${ans} mm`,
      inputPlaceholder: 'mm totales',
      hint: `${cm} cm son ${cm * 10} mm. Sumale los ${mm} mm que sobran.`,
      explanation: `${cm} cm = ${cm * 10} mm, más ${mm} mm = ${ans} mm.`,
    };
  }

  const m = randInt(2, 5);
  const cmOther = m * 100 + pick([-50, -20, 30, 50]);
  const aLabel = `${m} m`;
  const bLabel = `${cmOther} cm`;
  const winner = m * 100 > cmOther ? aLabel : bLabel;
  return {
    id: makeUid(),
    islandId: 'measure',
    islandName: 'Medida (Longitud)',
    level,
    type: 'choice',
    prompt: '¡Ojo con las unidades! ¿Cuál de estas dos longitudes es MÁS LARGA?',
    subPrompt: `${aLabel}   o   ${bLabel}`,
    options: [aLabel, bLabel, 'Miden exactamente lo mismo'],
    answer: winner,
    displayAnswer: winner,
    hint: `Pasá ${aLabel} a centímetros (${m * 100} cm) para poder comparar en la misma unidad.`,
    explanation: `${aLabel} equivale a ${m * 100} cm. Al comparar ${m * 100} cm con ${bLabel}, la más larga es ${winner}.`,
  };
}

export function generateMeasureQuestion(level = 1) {
  const generators =
    level === 3
      ? [genForwardConversion, genReverseConversion, genCompoundOrCompare, genCompoundOrCompare, genChooseUnit]
      : [genChooseUnit, genForwardConversion, genReverseConversion];
  return pick(generators)(level);
}

export function generateMeasureRound(level = 1, count = 10) {
  const generators =
    level === 3
      ? [genCompoundOrCompare, genReverseConversion, genForwardConversion, genCompoundOrCompare, genChooseUnit]
      : [genChooseUnit, genForwardConversion, genReverseConversion];
  const questions = [];
  for (let i = 0; i < count; i++) questions.push(generators[i % generators.length](level));
  return shuffle(questions);
}
