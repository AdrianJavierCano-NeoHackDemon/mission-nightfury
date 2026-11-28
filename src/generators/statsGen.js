// Generador procedimental infinito — Isla 5: Probabilidad y Estadística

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
  return `sta-${Date.now()}-${Math.random().toString(36).slice(2, 7)}`;
}

const PROBABILITY_BANK = [
  { situation: 'Sacar un pez de una canasta donde SOLAMENTE hay peces.', answer: 'Seguro', why: 'Como solo hay peces adentro, pase lo que pase vas a sacar un pez.' },
  { situation: 'Que al tirar un dado común (numerado del 1 al 6) salga un número menor que 7.', answer: 'Seguro', why: 'Todos los números del dado (1, 2, 3, 4, 5 y 6) son menores que 7.' },
  { situation: 'Sacar una bolita verde de una bolsa que tiene 10 bolitas verdes y ninguna de otro color.', answer: 'Seguro', why: 'No existe otra opción en la bolsa: seguro sale verde.' },
  { situation: 'Que después del día lunes venga el día martes.', answer: 'Seguro', why: 'En el calendario, después de lunes siempre viene martes.' },
  { situation: 'Que al tirar un dado común salga el número 5.', answer: 'Posible', why: 'El 5 está en el dado, así que puede salir… ¡o puede salir otro número!' },
  { situation: 'Sacar un caramelo de frutilla de una bolsa con caramelos de frutilla y de limón.', answer: 'Posible', why: 'Hay de los dos gustos, así que puede salir frutilla o limón.' },
  { situation: 'Que al lanzar una moneda al aire salga cara.', answer: 'Posible', why: 'Puede salir cara o puede salir ceca.' },
  { situation: 'Que el próximo fin de semana llueva en la isla de Berk.', answer: 'Posible', why: 'El clima puede cambiar: puede llover o puede estar soleado.' },
  { situation: 'Elegir sin mirar un dragón rojo de un corral donde hay 4 dragones rojos y 3 azules.', answer: 'Posible', why: 'Hay dragones rojos y también azules, por eso es posible pero no seguro.' },
  { situation: 'Que al tirar un dado común (del 1 al 6) salga el número 8.', answer: 'Imposible', why: 'Un dado común solo llega hasta el 6, nunca puede salir un 8.' },
  { situation: 'Sacar una manzana de una caja donde solamente hay naranjas.', answer: 'Imposible', why: 'Si no hay ninguna manzana adentro, es imposible sacarla.' },
  { situation: 'Sacar una bolita violeta de una bolsa que solo tiene bolitas amarillas y verdes.', answer: 'Imposible', why: 'No hay bolitas violetas en la bolsa, así que nunca va a salir una.' },
  { situation: 'Que un año tenga un mes de 40 días.', answer: 'Imposible', why: 'Ningún mes del calendario tiene más de 31 días.' },
];

function genProbabilityQuestion(level) {
  const item = pick(PROBABILITY_BANK);
  return {
    id: makeUid(),
    islandId: 'stats',
    islandName: 'Probabilidad y Estadística',
    level,
    type: 'choice',
    prompt: '¿Cómo es este suceso? Elegí si es Seguro, Posible o Imposible:',
    subPrompt: `“${item.situation}”`,
    options: ['Seguro', 'Posible', 'Imposible'],
    answer: item.answer,
    displayAnswer: item.answer,
    hint: 'Preguntate: ¿pasa sí o sí (Seguro), puede pasar o no (Posible), o nunca puede pasar (Imposible)?',
    explanation: `Es ${item.answer.toUpperCase()}. ${item.why}`,
  };
}

const CHART_THEMES = [
  { title: 'Dragones favoritos de 4.º grado', yLabel: 'Votos', categories: ['Chimuelo', 'Tormenta', 'Gorgontúa', 'Brincanubes'], unitWord: 'votos' },
  { title: 'Peces que comió Chimuelo', yLabel: 'Peces', categories: ['Lunes', 'Martes', 'Miércoles', 'Jueves'], unitWord: 'peces' },
  { title: 'Frutas preferidas en el recreo', yLabel: 'Chicos', categories: ['Manzana', 'Banana', 'Frutilla', 'Naranja'], unitWord: 'chicos' },
  { title: 'Juegos elegidos en Berk', yLabel: 'Votos', categories: ['Carreras', 'Ajedrez', 'Fútbol', 'Arco'], unitWord: 'votos' },
  { title: 'Libros leídos por equipo', yLabel: 'Libros', categories: ['Equipo A', 'Equipo B', 'Equipo C', 'Equipo D'], unitWord: 'libros' },
];

function buildBarChartData(level) {
  const theme = pick(CHART_THEMES);
  let step, values, maxVal;

  if (level === 1) {
    step = 1;
    values = shuffle([2, 3, 4, 5, 6, 7, 8]).slice(0, 4);
    maxVal = 9;
  } else if (level === 2) {
    step = 2;
    values = shuffle([2, 4, 6, 8, 10, 12, 14]).slice(0, 4);
    maxVal = 16;
  } else {
    step = pick([2, 5]);
    if (step === 2) {
      values = shuffle([4, 6, 8, 10, 12, 14, 16, 18]).slice(0, 4);
      maxVal = 20;
    } else {
      values = shuffle([5, 10, 15, 20, 25, 30, 35]).slice(0, 4);
      maxVal = 40;
    }
  }

  return {
    title: theme.title,
    yLabel: theme.yLabel,
    unitWord: theme.unitWord,
    step,
    maxVal,
    data: theme.categories.map((label, idx) => ({ label, value: values[idx] })),
  };
}

function genBarChartQuestion(level) {
  const chart = buildBarChartData(level);
  const sorted = [...chart.data].sort((a, b) => b.value - a.value);
  const highest = sorted[0];
  const lowest = sorted[sorted.length - 1];

  const visual = {
    kind: 'barchart',
    props: { title: chart.title, yLabel: chart.yLabel, step: chart.step, maxVal: chart.maxVal, data: chart.data },
  };

  if (level === 1) {
    const qType = pick(['max', 'read', 'min']);
    if (qType === 'max') {
      return {
        id: makeUid(),
        islandId: 'stats',
        islandName: 'Probabilidad y Estadística',
        level,
        type: 'choice',
        prompt: 'Mirá el gráfico de barras. ¿Cuál tuvo la MAYOR cantidad?',
        visual,
        options: chart.data.map((d) => d.label),
        answer: highest.label,
        displayAnswer: highest.label,
        hint: 'Buscá la barra más alta de todas y leé su nombre abajo.',
        explanation: `La barra más alta es ${highest.label}, con ${highest.value} ${chart.unitWord}.`,
      };
    }
    if (qType === 'min') {
      return {
        id: makeUid(),
        islandId: 'stats',
        islandName: 'Probabilidad y Estadística',
        level,
        type: 'choice',
        prompt: 'Mirá el gráfico de barras. ¿Cuál tuvo la MENOR cantidad?',
        visual,
        options: chart.data.map((d) => d.label),
        answer: lowest.label,
        displayAnswer: lowest.label,
        hint: 'Buscá la barra más bajita de todas.',
        explanation: `La barra más bajita es ${lowest.label}, con solo ${lowest.value} ${chart.unitWord}.`,
      };
    }
    const target = pick(chart.data);
    return {
      id: makeUid(),
      islandId: 'stats',
      islandName: 'Probabilidad y Estadística',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: `Según el gráfico, ¿cuántos ${chart.unitWord} obtuvo "${target.label}"?`,
      visual,
      answer: String(target.value),
      displayAnswer: String(target.value),
      inputPlaceholder: 'Cantidad',
      hint: `Buscá "${target.label}" abajo, subí hasta la punta de su barra y mirá el número a la izquierda.`,
      explanation: `La barra de ${target.label} llega exactamente hasta el ${target.value}.`,
    };
  }

  if (level === 2) {
    const qType = pick(['diff', 'read', 'sum']);
    if (qType === 'read') {
      const target = pick(chart.data);
      return {
        id: makeUid(),
        islandId: 'stats',
        islandName: 'Probabilidad y Estadística',
        level,
        type: 'input',
        acceptFormats: 'number',
        prompt: `Fijate bien en la escala (va de ${chart.step} en ${chart.step}). ¿Qué valor tiene "${target.label}"?`,
        visual,
        answer: String(target.value),
        displayAnswer: String(target.value),
        inputPlaceholder: 'Cantidad',
        hint: `Seguí la línea desde la cima de la barra de ${target.label} hasta el eje vertical.`,
        explanation: `La barra de ${target.label} llega a ${target.value} ${chart.unitWord}.`,
      };
    }
    if (qType === 'diff') {
      const a = sorted[0];
      const b = sorted[2];
      const diff = a.value - b.value;
      return {
        id: makeUid(),
        islandId: 'stats',
        islandName: 'Probabilidad y Estadística',
        level,
        type: 'input',
        acceptFormats: 'number',
        prompt: `¿Cuántos ${chart.unitWord} MÁS tuvo "${a.label}" que "${b.label}"?`,
        visual,
        answer: String(diff),
        displayAnswer: String(diff),
        inputPlaceholder: 'Diferencia',
        hint: `Leé el valor de ${a.label} (${a.value}) y el de ${b.label} (${b.value}), y hacé la resta.`,
        explanation: `${a.label} tiene ${a.value} y ${b.label} tiene ${b.value}. Hacemos ${a.value} − ${b.value} = ${diff}.`,
      };
    }
    const [a, b] = shuffle(chart.data).slice(0, 2);
    const sum = a.value + b.value;
    return {
      id: makeUid(),
      islandId: 'stats',
      islandName: 'Probabilidad y Estadística',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: `¿Cuántos ${chart.unitWord} juntan "${a.label}" y "${b.label}" entre los dos?`,
      visual,
      answer: String(sum),
      displayAnswer: String(sum),
      inputPlaceholder: 'Suma',
      hint: `Buscá el valor de ${a.label} y el de ${b.label}, y sumalos.`,
      explanation: `${a.label} tiene ${a.value} y ${b.label} tiene ${b.value}. Sumamos ${a.value} + ${b.value} = ${sum}.`,
    };
  }

  const qType = pick(['diff', 'sum', 'total']);
  if (qType === 'diff') {
    const a = sorted[0];
    const b = sorted[sorted.length - 1];
    const diff = a.value - b.value;
    return {
      id: makeUid(),
      islandId: 'stats',
      islandName: 'Probabilidad y Estadística',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: `¡Atención a la escala de ${chart.step} en ${chart.step}! ¿Cuántos ${chart.unitWord} MÁS tiene "${a.label}" que "${b.label}"?`,
      visual,
      answer: String(diff),
      displayAnswer: String(diff),
      inputPlaceholder: 'Diferencia',
      hint: `Primero mirá el valor de ${a.label} (${a.value}) y el de ${b.label} (${b.value}), luego restá.`,
      explanation: `${a.label} = ${a.value} y ${b.label} = ${b.value}. La diferencia es ${a.value} − ${b.value} = ${diff}.`,
    };
  }

  if (qType === 'sum') {
    const [a, b] = [sorted[0], sorted[1]];
    const sum = a.value + b.value;
    return {
      id: makeUid(),
      islandId: 'stats',
      islandName: 'Probabilidad y Estadística',
      level,
      type: 'input',
      acceptFormats: 'number',
      prompt: `Escala de ${chart.step} en ${chart.step}: ¿cuántos ${chart.unitWord} suman "${a.label}" y "${b.label}" juntos?`,
      visual,
      answer: String(sum),
      displayAnswer: String(sum),
      inputPlaceholder: 'Total entre ambos',
      hint: `Leé ${a.label} (${a.value}) y ${b.label} (${b.value}), y sumalos.`,
      explanation: `Sumamos ${a.value} + ${b.value} = ${sum} ${chart.unitWord}.`,
    };
  }

  const total = chart.data.reduce((acc, d) => acc + d.value, 0);
  return {
    id: makeUid(),
    islandId: 'stats',
    islandName: 'Probabilidad y Estadística',
    level,
    type: 'input',
    acceptFormats: 'number',
    allowScratchpad: true,
    prompt: `Desafío Maestro (escala de ${chart.step} en ${chart.step}): ¿cuántos ${chart.unitWord} hay en TOTAL sumando las 4 barras?`,
    visual,
    answer: String(total),
    displayAnswer: String(total),
    inputPlaceholder: 'Total de las 4 barras',
    hint: `Sumá los valores de las 4 columnas: ${chart.data.map((d) => d.value).join(' + ')}.`,
    explanation: `Sumamos todas las barras: ${chart.data.map((d) => d.value).join(' + ')} = ${total}.`,
  };
}

export function generateStatsQuestion(level = 1) {
  return Math.random() < 0.4 ? genProbabilityQuestion(level) : genBarChartQuestion(level);
}

export function generateStatsRound(level = 1, count = 10) {
  const questions = [];
  for (let i = 0; i < count; i++) {
    questions.push(i % 3 === 0 ? genProbabilityQuestion(level) : genBarChartQuestion(level));
  }
  return shuffle(questions);
}
