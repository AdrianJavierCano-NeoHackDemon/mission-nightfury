// Generador procedimental infinito — Isla 2: Operaciones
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
  return `ops-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

function genPowerOfTen(level) {
  const mult = level === 1 ? pick([10, 100]) : pick([10, 100, 1000]);
  let base;
  if (mult === 1000) base = randInt(2, 9);
  else if (mult === 100) base = level === 1 ? randInt(2, 9) : randInt(11, 95);
  else base = level === 1 ? randInt(12, 85) : randInt(105, 950);

  const product = base * mult;

  if (level === 3 && Math.random() < 0.45) {
    return {
      id: makeUid(),
      islandId: 'operations',
      islandName: 'Operaciones',
      level,
      type: 'choice',
      allowScratchpad: true,
      prompt: '¿Por cuánto hay que multiplicar para obtener este resultado?',
      subPrompt: `${formatAr(base)} × ___ = ${formatAr(product)}`,
      options: shuffle(['10', '100', '1.000', '10.000']),
      answer: formatAr(mult),
      displayAnswer: formatAr(mult),
      hint: 'Contá cuántos ceros nuevos aparecieron al final del resultado.',
      explanation: `Al pasar de ${formatAr(base)} a ${formatAr(product)} se agregaron ${
        String(mult).length - 1
      } cero(s), así que se multiplicó por ${formatAr(mult)}.`,
    };
  }

  return {
    id: makeUid(),
    islandId: 'operations',
    islandName: 'Operaciones',
    level,
    type: 'input',
    acceptFormats: 'number',
    allowScratchpad: true,
    prompt: 'Resolvé este cálculo mental de vuelo rápido:',
    subPrompt: `${formatAr(base)} × ${formatAr(mult)} = ?`,
    answer: String(product),
    displayAnswer: formatAr(product),
    inputPlaceholder: 'Escribí el resultado',
    hint: `Copiá el ${formatAr(base)} y agregale los ${String(mult).length - 1} cero(s) del ${formatAr(mult)}.`,
    explanation: `Al multiplicar por ${formatAr(mult)} agregamos ${
      String(mult).length - 1
    } cero(s) a la derecha: ${formatAr(base)} × ${formatAr(mult)} = ${formatAr(product)}.`,
  };
}

function genRectangularGrid(level) {
  const themes = [
    { icon: 'fish', plural: 'peces para Chimuelo' },
    { icon: 'shield', plural: 'escudos vikingos en la pared' },
    { icon: 'egg', plural: 'huevos de dragón en el nido' },
    { icon: 'chair', plural: 'sillas en el Gran Salón de Berk' },
  ];
  const theme = pick(themes);

  let rows, cols;
  if (level === 1) {
    rows = randInt(2, 4);
    cols = randInt(3, 6);
  } else if (level === 2) {
    rows = randInt(4, 6);
    cols = randInt(5, 8);
  } else {
    rows = randInt(5, 8);
    cols = randInt(6, 9);
  }
  const total = rows * cols;

  return {
    id: makeUid(),
    islandId: 'operations',
    islandName: 'Operaciones',
    level,
    type: 'input',
    acceptFormats: 'number',
    allowScratchpad: true,
    prompt: `Mirá cómo están ordenados estos ${theme.plural}. ¿Cuántos hay en total?`,
    visual: { kind: 'grid', props: { rows, cols, icon: theme.icon } },
    answer: String(total),
    displayAnswer: String(total),
    inputPlaceholder: 'Total',
    hint: `Contá las filas (${rows}) y las columnas (${cols}), y hacé ${rows} × ${cols}.`,
    explanation: `Hay ${rows} filas con ${cols} elementos en cada una. Multiplicamos ${rows} × ${cols} = ${total}.`,
  };
}

function genSingleDigitMult(level) {
  let a, b;

  if (level === 1) {
    b = pick([2, 3, 4]);
    const maxDigit = Math.floor(9 / b);
    a = randInt(1, maxDigit) * 100 + randInt(0, maxDigit) * 10 + randInt(1, maxDigit);
  } else if (level === 2) {
    b = randInt(3, 6);
    a = randInt(45, 289);
  } else {
    b = randInt(4, 9);
    a = randInt(2, 8) * 100 + randInt(5, 9) * 10 + randInt(4, 9);
  }

  const product = a * b;
  const u = a % 10;
  const d = Math.floor((a % 100) / 10);
  const c = Math.floor(a / 100);

  const stepU = u * b;
  const carry1 = Math.floor(stepU / 10);
  const stepD = d * b + carry1;
  const carry2 = Math.floor(stepD / 10);
  const stepC = c * b + carry2;

  const stepsExplanation =
    c > 0
      ? `Paso a paso: ${u}×${b}=${stepU}${carry1 > 0 ? ` (pongo ${stepU % 10}, me llevo ${carry1})` : ''}; ` +
        `${d}×${b}${carry1 > 0 ? `+${carry1}` : ''}=${stepD}${
          carry2 > 0 ? ` (pongo ${stepD % 10}, me llevo ${carry2})` : ''
        }; ` +
        `${c}×${b}${carry2 > 0 ? `+${carry2}` : ''}=${stepC}. Resultado: ${formatAr(product)}.`
      : `Paso a paso: ${u}×${b}=${stepU}${carry1 > 0 ? ` (pongo ${stepU % 10}, me llevo ${carry1})` : ''}; ` +
        `${d}×${b}${carry1 > 0 ? `+${carry1}` : ''}=${stepD}. Resultado: ${formatAr(product)}.`;

  return {
    id: makeUid(),
    islandId: 'operations',
    islandName: 'Operaciones',
    level,
    type: 'input',
    acceptFormats: 'number',
    allowScratchpad: true,
    prompt: 'Hacé esta multiplicación (¡podés abrir la Hoja Borrador si la necesitás!):',
    subPrompt: `${formatAr(a)} × ${b} = ?`,
    answer: String(product),
    displayAnswer: formatAr(product),
    inputPlaceholder: 'Resultado',
    hint: `Empezá multiplicando atrás: ${u} × ${b} = ${stepU}. No te olvides de sumar lo que te llevás.`,
    explanation: stepsExplanation,
  };
}

function genBerkWordProblem(level) {
  if (level === 1) {
    const scenarios = [
      () => {
        const baskets = randInt(3, 6);
        const fishPerBasket = pick([10, 12, 15, 20]);
        const ans = baskets * fishPerBasket;
        return {
          story: `Hipo preparó ${baskets} canastas con ${fishPerBasket} peces en cada una para Chimuelo.`,
          datos: [`${baskets} canastas`, `${fishPerBasket} peces en cada canasta`],
          pregunta: '¿Cuántos peces hay en total?',
          operationOptions: ['Suma (+)', 'Resta (−)', 'Multiplicación (×)'],
          operationAnswer: 'Multiplicación (×)',
          operationExpr: `${baskets} × ${fishPerBasket} = ${formatAr(ans)}`,
          unit: 'peces',
          ans,
          hint: `Como cada canasta tiene la misma cantidad (${fishPerBasket}), la operación es una multiplicación: ${baskets} × ${fishPerBasket}.`,
        };
      },
      () => {
        const morning = randInt(120, 340);
        const afternoon = randInt(110, 250);
        const ans = morning + afternoon;
        return {
          story: `En el taller de Berk hicieron ${morning} escudos a la mañana y ${afternoon} escudos a la tarde.`,
          datos: [`${morning} escudos a la mañana`, `${afternoon} escudos a la tarde`],
          pregunta: '¿Cuántos escudos hicieron en todo el día?',
          operationOptions: ['Suma (+)', 'Resta (−)', 'Multiplicación (×)'],
          operationAnswer: 'Suma (+)',
          operationExpr: `${morning} + ${afternoon} = ${formatAr(ans)}`,
          unit: 'escudos',
          ans,
          hint: 'Para juntar los escudos de la mañana y la tarde, la operación es una suma.',
        };
      },
      () => {
        const total = randInt(450, 890);
        const used = randInt(120, 310);
        const ans = total - used;
        return {
          story: `En el Gran Salón había ${total} sillas, pero se llevaron ${used} para el torneo de dragones.`,
          datos: [`Había ${total} sillas`, `Se llevaron ${used} sillas`],
          pregunta: '¿Cuántas sillas quedaron?',
          operationOptions: ['Suma (+)', 'Resta (−)', 'Multiplicación (×)'],
          operationAnswer: 'Resta (−)',
          operationExpr: `${total} − ${used} = ${formatAr(ans)}`,
          unit: 'sillas',
          ans,
          hint: 'Como se llevaron sillas y queremos saber cuántas quedaron, la operación es una resta.',
        };
      },
    ];
    const s = pick(scenarios)();
    return {
      id: makeUid(),
      islandId: 'operations',
      islandName: 'Operaciones',
      level,
      type: 'word-problem',
      acceptFormats: 'number',
      allowScratchpad: true,
      prompt: s.story,
      problem: {
        datos: s.datos,
        pregunta: s.pregunta,
        operationOptions: s.operationOptions,
        operationAnswer: s.operationAnswer,
        unit: s.unit,
      },
      answer: String(s.ans),
      displayAnswer: `${s.operationAnswer} → ${formatAr(s.ans)} ${s.unit}`,
      inputPlaceholder: 'Resultado',
      hint: s.hint,
      explanation: `Operación: ${s.operationAnswer} (${s.operationExpr}). Resultado: ${formatAr(s.ans)} ${s.unit}.`,
    };
  }

  if (level === 2) {
    const scenarios = [
      () => {
        const rows = randInt(6, 9);
        const perRow = randInt(24, 68);
        const ans = rows * perRow;
        return {
          story: `Para la fiesta de Berk acomodaron ${rows} filas con ${perRow} sillas en cada fila.`,
          datos: [`${rows} filas`, `${perRow} sillas en cada fila`],
          pregunta: '¿Cuántas sillas acomodaron en total?',
          operationOptions: ['Suma (+)', 'Resta (−)', 'Multiplicación (×)'],
          operationAnswer: 'Multiplicación (×)',
          operationExpr: `${perRow} × ${rows} = ${formatAr(ans)}`,
          unit: 'sillas',
          ans,
          hint: `Es un problema de filas con la misma cantidad: elegí Multiplicación y hacé ${perRow} × ${rows}.`,
        };
      },
      () => {
        const packs = randInt(14, 38);
        const ans = packs * 100;
        return {
          story: `Astrid compró ${packs} bolsas de galletas para dragones y cada bolsa trae 100 galletas.`,
          datos: [`${packs} bolsas de galletas`, '100 galletas en cada bolsa'],
          pregunta: '¿Cuántas galletas compró en total?',
          operationOptions: ['Suma (+)', 'Resta (−)', 'Multiplicación (×)'],
          operationAnswer: 'Multiplicación (×)',
          operationExpr: `${packs} × 100 = ${formatAr(ans)}`,
          unit: 'galletas',
          ans,
          hint: 'Elegí Multiplicación y usá el truco de multiplicar por 100 (agregá dos ceros).',
        };
      },
      () => {
        const total = randInt(1200, 3500);
        const eaten = randInt(350, 980);
        const ans = total - eaten;
        return {
          story: `En el depósito de Berk había ${formatAr(total)} peces guardados y los dragones comieron ${eaten}.`,
          datos: [`Había ${formatAr(total)} peces`, `Comieron ${eaten} peces`],
          pregunta: '¿Cuántos peces quedaron guardados?',
          operationOptions: ['Suma (+)', 'Resta (−)', 'Multiplicación (×)'],
          operationAnswer: 'Resta (−)',
          operationExpr: `${formatAr(total)} − ${eaten} = ${formatAr(ans)}`,
          unit: 'peces',
          ans,
          hint: 'Como comieron una parte, tenés que hacer una resta.',
        };
      },
    ];
    const s = pick(scenarios)();
    return {
      id: makeUid(),
      islandId: 'operations',
      islandName: 'Operaciones',
      level,
      type: 'word-problem',
      acceptFormats: 'number',
      allowScratchpad: true,
      prompt: s.story,
      problem: {
        datos: s.datos,
        pregunta: s.pregunta,
        operationOptions: s.operationOptions,
        operationAnswer: s.operationAnswer,
        unit: s.unit,
      },
      answer: String(s.ans),
      displayAnswer: `${s.operationAnswer} → ${formatAr(s.ans)} ${s.unit}`,
      inputPlaceholder: 'Resultado',
      hint: s.hint,
      explanation: `Operación: ${s.operationAnswer} (${s.operationExpr}). Resultado: ${formatAr(s.ans)} ${s.unit}.`,
    };
  }

  const twoStepScenarios = [
    () => {
      const morning = randInt(12, 24);
      const night = randInt(10, 19);
      const days = randInt(3, 6);
      const perDay = morning + night;
      const ans = perDay * days;
      return {
        story: `Chimuelo come ${morning} peces a la mañana y ${night} peces a la noche todos los días.`,
        datos: [`${morning} peces a la mañana`, `${night} peces a la noche`, `Durante ${days} días`],
        pregunta: `¿Cuántos peces come en ${days} días?`,
        operationOptions: ['Suma y Multiplicación', 'Multiplicación y Resta', 'Solo Resta'],
        operationAnswer: 'Suma y Multiplicación',
        operationExpr: `Paso 1: ${morning} + ${night} = ${perDay} · Paso 2: ${perDay} × ${days} = ${formatAr(ans)}`,
        unit: 'peces',
        ans,
        hint: `Primero sumá cuántos peces come en 1 día (${morning} + ${night}) y después multiplicá por ${days}.`,
      };
    },
    () => {
      const boxes = randInt(4, 7);
      const perBox = randInt(115, 245);
      const extra = randInt(80, 250);
      const fromBoxes = boxes * perBox;
      const ans = fromBoxes + extra;
      return {
        story: `En la armería de Berk hay ${boxes} cajas con ${perBox} escudos cada una, y además hay ${extra} escudos sueltos.`,
        datos: [`${boxes} cajas con ${perBox} escudos cada una`, `${extra} escudos sueltos`],
        pregunta: '¿Cuántos escudos hay en total?',
        operationOptions: ['Multiplicación y Suma', 'Multiplicación y Resta', 'Suma y Resta'],
        operationAnswer: 'Multiplicación y Suma',
        operationExpr: `Paso 1: ${perBox} × ${boxes} = ${formatAr(fromBoxes)} · Paso 2: ${formatAr(fromBoxes)} + ${extra} = ${formatAr(ans)}`,
        unit: 'escudos',
        ans,
        hint: `Paso 1: multiplicá ${perBox} × ${boxes}. Paso 2: sumale los ${extra} escudos sueltos.`,
      };
    },
    () => {
      const groups = randInt(4, 7);
      const perGroup = randInt(35, 65);
      const broken = randInt(25, 60);
      const totalMade = groups * perGroup;
      const ans = totalMade - broken;
      return {
        story: `Los jinetes armaron ${groups} paquetes con ${perGroup} flechas cada uno, pero ${broken} flechas se rompieron en el entrenamiento.`,
        datos: [`${groups} paquetes de ${perGroup} flechas`, `Se rompieron ${broken} flechas`],
        pregunta: '¿Cuántas flechas sanas quedaron?',
        operationOptions: ['Multiplicación y Resta', 'Multiplicación y Suma', 'Solo Suma'],
        operationAnswer: 'Multiplicación y Resta',
        operationExpr: `Paso 1: ${perGroup} × ${groups} = ${formatAr(totalMade)} · Paso 2: ${formatAr(totalMade)} − ${broken} = ${formatAr(ans)}`,
        unit: 'flechas',
        ans,
        hint: `Primero multiplicá ${perGroup} × ${groups} para saber el total y después restá las ${broken} rotas.`,
      };
    },
  ];

  const s = pick(twoStepScenarios)();
  return {
    id: makeUid(),
    islandId: 'operations',
    islandName: 'Operaciones',
    level,
    type: 'word-problem',
    acceptFormats: 'number',
    allowScratchpad: true,
    prompt: s.story,
    problem: {
      datos: s.datos,
      pregunta: s.pregunta,
      operationOptions: s.operationOptions,
      operationAnswer: s.operationAnswer,
      unit: s.unit,
    },
    answer: String(s.ans),
    displayAnswer: `${s.operationAnswer} → ${formatAr(s.ans)} ${s.unit}`,
    inputPlaceholder: 'Resultado final',
    hint: s.hint,
    explanation: `Operación: ${s.operationAnswer} (${s.operationExpr}). Resultado: ${formatAr(s.ans)} ${s.unit}.`,
  };
}

export function generateOperationsQuestion(level = 1) {
  const generators = [genPowerOfTen, genRectangularGrid, genSingleDigitMult, genBerkWordProblem];
  return pick(generators)(level);
}

export function generateOperationsRound(level = 1, count = 10) {
  const generators = [genPowerOfTen, genRectangularGrid, genSingleDigitMult, genBerkWordProblem];
  const questions = [];
  for (let i = 0; i < count; i++) questions.push(generators[i % generators.length](level));
  return shuffle(questions);
}
