// Registro curricular oficial basado en DGE Mendoza (Res. 3556-DGE-19 / Aprendizajes Prioritarios de Matemática)
import { ISLANDS as GRADE4_ISLANDS } from './theoryData.js';

export const DGE_SOURCE_LABEL = {
  es: 'Alineado al DCP · DGE Mendoza (Res. 3556-DGE-19)',
  en: 'Aligned with DGE Mendoza Official Curriculum (Res. 3556-DGE-19)',
};

export const GRADES = [
  {
    id: 'grade1',
    number: 1,
    ageRange: '6 años',
    ageRangeEn: '6 yrs',
    nameEs: '1.º Grado',
    nameEn: '1st Grade',
    cycleEs: 'Unidad Pedagógica',
    playfulMode: true,
    ready: true,
    topicsEs: 'Numeración (hasta 100), sumas/restas, dobles y mitades, bordes curvos/rectos, calendario, cm/L/kg y listas/tablas',
    topicsEn: 'Numbers to 100, add/sub, doubles & halves, curved/straight edges, calendar, cm/L/kg & lists/tables',
    color: 'from-pink-500 to-rose-500',
  },
  {
    id: 'grade2',
    number: 2,
    ageRange: '7 años',
    ageRangeEn: '7 yrs',
    nameEs: '2.º Grado',
    nameEn: '2nd Grade',
    cycleEs: 'Unidad Pedagógica',
    playfulMode: true,
    ready: true,
    topicsEs: 'Numeración hasta 3 cifras (1.000), valor posicional, campo aditivo, dobles/triples/mitades, cuerpos (caras/aristas/vértices), cm/L/kg, calendario y tablas',
    topicsEn: 'Up to 3-digit numbers (1,000), place value, add/sub, doubles/triples/halves, 3D shapes, cm/L/kg, calendar & tables',
    color: 'from-orange-500 to-amber-500',
  },
  {
    id: 'grade3',
    number: 3,
    ageRange: '8 años',
    ageRangeEn: '8 yrs',
    nameEs: '3.º Grado',
    nameEn: '3rd Grade',
    cycleEs: 'Primer Ciclo',
    playfulMode: true,
    ready: false,
    topicsEs: '4 o más cifras, suma/resta + multiplicación y división, cuerpos (rueda/punta), medios y cuartos, reloj (horas y minutos), pictogramas/barras y azar en juegos',
    topicsEn: '4+ digits, add/sub + multiplication & division, 3D shapes, halves/quarters, clock (hours & mins), charts & chance',
    color: 'from-lime-500 to-emerald-500',
  },
  {
    id: 'grade4',
    number: 4,
    ageRange: '9 años',
    ageRangeEn: '9 yrs',
    nameEs: '4.º Grado',
    nameEn: '4th Grade',
    cycleEs: 'Segundo Ciclo',
    playfulMode: false,
    ready: true,
    topicsEs: 'Descomposición aditiva/multiplicativa (UM+C+D+U), operaciones exactas/aproximadas, cuadriláteros y poliedros, SIMELA, tablas/barras y azar',
    topicsEn: 'Place value (UM+C+D+U), operations, quadrilaterals & polyhedra, SIMELA length, charts & probability',
    color: 'from-emerald-500 to-teal-600',
  },
  {
    id: 'grade5',
    number: 5,
    ageRange: '10 años',
    ageRangeEn: '10 yrs',
    nameEs: '5.º Grado',
    nameEn: '5th Grade',
    cycleEs: 'Segundo Ciclo',
    playfulMode: false,
    ready: false,
    topicsEs: 'Fracciones y decimales (equivalencias, suma/resta), múltiplos y divisores, proporcionalidad directa, circunferencia/círculo, perímetros/áreas, Moda y azar',
    topicsEn: 'Fractions & decimals, multiples & factors, direct proportion, circles, perimeter/area, Mode & probability',
    color: 'from-cyan-500 to-blue-600',
  },
  {
    id: 'grade6',
    number: 6,
    ageRange: '11 años',
    ageRangeEn: '11 yrs',
    nameEs: '6.º Grado',
    nameEn: '6th Grade',
    cycleEs: 'Tercer Ciclo',
    playfulMode: false,
    ready: false,
    topicsEs: 'Divisibilidad, mult./div. de fracciones y decimales, porcentajes, suma de ángulos interiores, desarrollos planos, áreas (m², cm², ha, km²), promedio y frecuencia relativa',
    topicsEn: 'Divisibility, fraction/decimal ops, percentages, interior angles, 3D nets, area units, Mean & relative frequency',
    color: 'from-violet-500 to-indigo-600',
  },
  {
    id: 'grade7',
    number: 7,
    ageRange: '12 años',
    ageRangeEn: '12 yrs',
    nameEs: '7.º Grado',
    nameEn: '7th Grade',
    cycleEs: 'Tercer Ciclo',
    playfulMode: false,
    ready: false,
    topicsEs: 'Regularidades (álgebra inicial), relación D = d × c + r, razones y proporcionalidad directa/inversa, ángulos entre paralelas, volúmenes, Mediana y probabilidad',
    topicsEn: 'Patterns (early algebra), division relation D = d × c + r, ratios & proportions, parallel angles, volume, Median & probability',
    color: 'from-fuchsia-500 to-purple-700',
  },
];

// 5 Islas de 1.º Grado 100% alineadas a la columna "Unidad Pedagógica" del PDF oficial DGE Mendoza
export const GRADE1_ISLANDS = [
  {
    id: 'g1_counting',
    gradeId: 'grade1',
    number: 1,
    name: 'Isla de Numeración (1 al 100)',
    nameEn: 'Number Island (1 to 100)',
    shortName: 'Numeración',
    shortNameEn: 'Numbers',
    subtitle: 'Conteo, regularidades, anterior/posterior, decenas y orden',
    subtitleEn: 'Counting, before/after, tens & ones, and comparing numbers',
    badgeName: 'Huevo de Plata',
    badgeNameEn: 'Silver Egg',
    color: 'from-pink-500 to-rose-500',
    icon: 'compass',
  },
  {
    id: 'g1_addsub',
    gradeId: 'grade1',
    number: 2,
    name: 'Isla de Sumas, Restas, Dobles y Mitades',
    nameEn: 'Add, Subtract, Doubles & Halves',
    shortName: 'Operaciones',
    shortNameEn: 'Operations',
    subtitle: 'Unir, agregar, quitar, complementos al 10, dobles y mitades',
    subtitleEn: 'Join, add, take away, make 10, doubles & halves',
    badgeName: 'Chispa Feliz',
    badgeNameEn: 'Happy Spark',
    color: 'from-amber-400 to-orange-500',
    icon: 'zap',
  },
  {
    id: 'g1_shapes',
    gradeId: 'grade1',
    number: 3,
    name: 'Isla de Figuras y Cuerpos',
    nameEn: '2D & 3D Shapes Island',
    shortName: 'Geometría',
    shortNameEn: 'Geometry',
    subtitle: 'Lados, vértices, bordes curvos o rectos, cubo, esfera y cilindro',
    subtitleEn: 'Sides, vertices, curved vs straight edges, cube, sphere & cylinder',
    badgeName: 'Estrella de Forma',
    badgeNameEn: 'Shape Star',
    color: 'from-cyan-400 to-sky-500',
    icon: 'box',
  },
  {
    id: 'g1_measure',
    gradeId: 'grade1',
    number: 4,
    name: 'Isla de Medida y Calendario',
    nameEn: 'Measure & Calendar Island',
    shortName: 'Medida y Tiempo',
    shortNameEn: 'Measure & Time',
    subtitle: 'Días de la semana, meses del año, centímetro, litro y kilogramo',
    subtitleEn: 'Days of the week, months of the year, cm, liter & kilogram',
    badgeName: 'Brújula del Tiempo',
    badgeNameEn: 'Time Compass',
    color: 'from-emerald-400 to-teal-500',
    icon: 'ruler',
  },
  {
    id: 'g1_tables',
    gradeId: 'grade1',
    number: 5,
    name: 'Isla de Listas, Tablas y Series',
    nameEn: 'Lists, Tables & Patterns Island',
    shortName: 'Listas y Tablas',
    shortNameEn: 'Lists & Tables',
    subtitle: 'Leer tablas de conteo simples y completar caminitos numéricos',
    subtitleEn: 'Read simple tally tables and finish number paths',
    badgeName: 'Alas Veloz',
    badgeNameEn: 'Swift Wings',
    color: 'from-violet-500 to-purple-600',
    icon: 'bar-chart',
  },
];

export const GRADE1_THEORY = {
  g1_counting: {
    introEs:
      'Según el plan de la DGE Mendoza, en 1.º grado exploramos los números hasta el 100, contamos colecciones, comparamos cuál es mayor y descubrimos cómo se arman con decenas y unidades.',
    introEn:
      'In 1st Grade (DGE Mendoza curriculum), we explore numbers up to 100, count objects, compare numbers, and learn tens and ones.',
    sections: [
      {
        titleEs: '1. Contar, comparar y armar decenas',
        titleEn: '1. Count, compare & make tens',
        descriptionEs: 'Cada vez que juntamos 10 unidades formamos 1 DECENA (10).',
        descriptionEn: 'Every group of 10 ones makes 1 TEN (10).',
        highlightsEs: [
          { label: 'Anterior (−1) y Posterior (+1)', detail: 'Antes del 15 está el 14; después del 15 viene el 16.' },
          { label: 'Decenas y Unidades', detail: '2 decenas + 4 unidades = 20 + 4 = 24.' },
        ],
        highlightsEn: [
          { label: 'Before (−1) & After (+1)', detail: 'Before 15 is 14; after 15 is 16.' },
          { label: 'Tens & Ones', detail: '2 tens + 4 ones = 20 + 4 = 24.' },
        ],
        tipEs: 'Truco de Chimuelo: Si comparás dos números de 2 cifras, mirá primero la cifra de adelante (las decenas).',
        tipEn: 'Toothless tip: When comparing two 2-digit numbers, look at the first digit (tens) first!',
      },
    ],
  },
  g1_addsub: {
    introEs:
      'En 1.º grado resolvemos problemas de juntar, agregar, ganar, quitar y perder, y además aprendemos un superpoder clave del plan de Mendoza: ¡DOBLES Y MITADES!',
    introEn:
      'In 1st Grade we solve joining, adding, and taking away problems, plus a key DGE Mendoza skill: DOUBLES AND HALVES!',
    sections: [
      {
        titleEs: '1. Sumas (+), Restas (−), Dobles y Mitades',
        titleEn: '1. Add (+), Subtract (−), Doubles & Halves',
        descriptionEs: 'Mirá cómo funciona cada truco:',
        descriptionEn: 'See how each trick works:',
        highlightsEs: [
          { label: 'Complemento al 10', detail: '¿Cuánto le falta al 7 para llegar a 10? ¡Le faltan 3 (7 + 3 = 10)!' },
          { label: 'El DOBLE', detail: 'Es sumar el mismo número dos veces: el doble de 4 es 4 + 4 = 8.' },
          { label: 'La MITAD', detail: 'Es repartir en 2 partes iguales: la mitad de 10 es 5.' },
        ],
        highlightsEn: [
          { label: 'Make 10', detail: 'How many more to make 10 from 7? 3 more (7 + 3 = 10)!' },
          { label: 'DOUBLE', detail: 'Add the same number twice: double 4 is 4 + 4 = 8.' },
          { label: 'HALF', detail: 'Split into 2 equal parts: half of 10 is 5.' },
        ],
        tipEs: 'Truco de Chimuelo: Saber de memoria las sumas que dan 10 (6+4, 7+3, 8+2, 5+5) te hace volar rapidísimo.',
        tipEn: 'Toothless tip: Knowing pairs that make 10 (6+4, 7+3, 8+2, 5+5) makes you fly super fast!',
      },
    ],
  },
  g1_shapes: {
    introEs:
      'Observamos figuras planas (sus lados, vértices y si tienen bordes rectos o curvos) y cuerpos geométricos (si ruedan como una pelota o tienen caras planas como un dado).',
    introEn:
      'We explore 2D shapes (sides, vertices, curved vs straight edges) and 3D solids (whether they roll like a ball or have flat faces like a die).',
    sections: [
      {
        titleEs: '1. Bordes rectos vs. curvos y cuerpos que ruedan',
        titleEn: '1. Straight vs curved edges & rolling 3D shapes',
        descriptionEs: 'Fijate en las pistas de cada forma:',
        descriptionEn: 'Look at the clues for each shape:',
        highlightsEs: [
          { label: 'Bordes rectos', detail: 'Cuadrado (4 lados), Rectángulo (4 lados) y Triángulo (3 lados).' },
          { label: 'Borde curvo', detail: 'El Círculo es redondo y no tiene vértices (puntas).' },
          { label: 'Cuerpos geométricos', detail: 'La Esfera (pelota) y el Cilindro (lata) ruedan; el Cubo (dado) tiene 6 caras planas.' },
        ],
        highlightsEn: [
          { label: 'Straight edges', detail: 'Square (4 sides), Rectangle (4 sides), and Triangle (3 sides).' },
          { label: 'Curved edge', detail: 'A Circle is round and has 0 corners.' },
          { label: '3D Shapes', detail: 'Sphere (ball) and Cylinder (can) roll; Cube (die) has 6 flat faces.' },
        ],
      },
    ],
  },
  g1_measure: {
    introEs:
      'En 1.º grado usamos el CALENDARIO (días de la semana y meses del año) y conocemos las unidades que usamos todos los días: centímetro (largo), litro (líquidos) y kilogramo (peso).',
    introEn:
      'In 1st Grade we use the CALENDAR (days of the week & months of the year) and everyday units: centimeter (length), liter (liquids), and kilogram (weight).',
    sections: [
      {
        titleEs: '1. El calendario y las medidas cotidianas',
        titleEn: '1. Calendar & everyday measurement',
        descriptionEs: 'Recordá estas referencias súper útiles:',
        descriptionEn: 'Remember these handy clues:',
        highlightsEs: [
          { label: '7 días de la semana', detail: 'Lunes, Martes, Miércoles, Jueves, Viernes, Sábado y Domingo.' },
          { label: '12 meses del año', detail: 'Empieza en Enero y termina en Diciembre.' },
          { label: 'Centímetro (cm)', detail: 'Para medir qué tan largo es un lápiz o un cuaderno.' },
          { label: 'Litro (L) y Kilogramo (kg)', detail: 'Litro para leche o agua; Kilogramo para pesar frutas o tu mochila.' },
        ],
        highlightsEn: [
          { label: '7 days of the week', detail: 'Monday, Tuesday, Wednesday, Thursday, Friday, Saturday, Sunday.' },
          { label: '12 months of the year', detail: 'Starts in January and ends in December.' },
          { label: 'Centimeter (cm)', detail: 'To measure how long a pencil or notebook is.' },
          { label: 'Liter (L) & Kilogram (kg)', detail: 'Liter for milk or water; Kilogram to weigh apples or your backpack.' },
        ],
      },
    ],
  },
  g1_tables: {
    introEs:
      'Las listas y tablas nos ayudan a organizar información para responder preguntas rápido: ¿cuál tiene más?, ¿cuál tiene menos?, ¿cuántos hay en total?',
    introEn:
      'Lists and tables help us organize data to answer questions fast: which has more, which has less, and how many in total?',
    sections: [
      {
        titleEs: '1. Leer una tabla simple y seguir series',
        titleEn: '1. Reading simple tables & number paths',
        descriptionEs: 'Contá cuántos íconos hay en cada fila de la tabla y compará los totales.',
        descriptionEn: 'Count how many icons are in each row of the table and compare the totals.',
        highlightsEs: [
          { label: 'Tablas de conteo', detail: 'Cada dibujo o marca vale 1 voto o 1 objeto.' },
          { label: 'Caminitos numéricos', detail: 'Mirá de cuánto en cuánto salta: +1, +2 o +10.' },
        ],
        highlightsEn: [
          { label: 'Tally tables', detail: 'Each picture or mark counts as 1 vote or 1 item.' },
          { label: 'Number paths', detail: 'Look at the jump size: +1, +2, or +10.' },
        ],
      },
    ],
  },
};

export const GRADE2_ISLANDS = [
  {
    id: 'g2_numbers',
    gradeId: 'grade2',
    number: 1,
    name: 'Isla de los Cienes (hasta 1.000)',
    nameEn: 'Hundreds Island (up to 1,000)',
    shortName: 'Numeración',
    shortNameEn: 'Numbers',
    subtitle: 'Números de 3 cifras, valor posicional (C, D, U) y escalas',
    subtitleEn: '3-digit numbers, place value (H, T, O) & number patterns',
    badgeName: 'Escama de los Cienes',
    badgeNameEn: 'Hundreds Scale',
    color: 'from-orange-500 to-amber-500',
    icon: 'compass',
  },
  {
    id: 'g2_ops',
    gradeId: 'grade2',
    number: 2,
    name: 'Isla de Sumas, Restas, Dobles y Triples',
    nameEn: 'Add, Sub, Doubles, Triples & Halves',
    shortName: 'Operaciones',
    shortNameEn: 'Operations',
    subtitle: 'Problemas aditivos, complementos al 100, dobles, triples y mitades',
    subtitleEn: 'Word problems, make 100, doubles, triples & halves',
    badgeName: 'Llama Triple',
    badgeNameEn: 'Triple Flame',
    color: 'from-rose-500 to-pink-600',
    icon: 'zap',
  },
  {
    id: 'g2_geometry',
    gradeId: 'grade2',
    number: 3,
    name: 'Isla de Figuras y Cuerpos',
    nameEn: '2D & 3D Geometry Island',
    shortName: 'Geometría',
    shortNameEn: 'Geometry',
    subtitle: 'Figuras planas vs. cuerpos geométricos: caras, aristas y vértices',
    subtitleEn: '2D vs 3D shapes: faces, edges & vertices',
    badgeName: 'Cubo Mágico',
    badgeNameEn: 'Magic Cube',
    color: 'from-sky-500 to-indigo-600',
    icon: 'box',
  },
  {
    id: 'g2_measure',
    gradeId: 'grade2',
    number: 4,
    name: 'Isla de Medida y Calendario',
    nameEn: 'Measure & Calendar Island',
    shortName: 'Medida y Tiempo',
    shortNameEn: 'Measure & Time',
    subtitle: 'Semanas, meses, regla (cm), litro (L) y kilogramo (kg)',
    subtitleEn: 'Weeks, months, ruler (cm), liter (L) & kilogram (kg)',
    badgeName: 'Reloj de Berk',
    badgeNameEn: 'Berk Clock',
    color: 'from-emerald-500 to-teal-600',
    icon: 'ruler',
  },
  {
    id: 'g2_tables',
    gradeId: 'grade2',
    number: 5,
    name: 'Isla de Listas y Tablas',
    nameEn: 'Lists & Tables Island',
    shortName: 'Tablas de Datos',
    shortNameEn: 'Data Tables',
    subtitle: 'Interpretar tablas, calcular totales y diferencias',
    subtitleEn: 'Read tables, find totals & differences',
    badgeName: 'Ojo Observador',
    badgeNameEn: 'Sharp Eye',
    color: 'from-violet-500 to-purple-600',
    icon: 'bar-chart',
  },
];

export const GRADE2_THEORY = {
  g2_numbers: {
    introEs:
      'En 2.º grado (DGE Mendoza) trabajamos con números de hasta 3 cifras (hasta 1.000). Cada cifra ocupa un lugar: Centenas (cienes), Decenas (dieces) y Unidades (unos).',
    introEn:
      'In 2nd Grade (DGE Mendoza curriculum) we work with 3-digit numbers up to 1,000 using Hundreds, Tens, and Ones.',
    sections: [
      {
        titleEs: '1. Cienes, Dieces y Unos',
        titleEn: '1. Hundreds, Tens & Ones',
        descriptionEs: 'Mirá cómo se arma el número 438:',
        descriptionEn: 'See how 438 is built:',
        highlightsEs: [
          { label: '438 = 400 + 30 + 8', detail: '4 cienes + 3 dieces + 8 unos.' },
          { label: 'Cruzar la centena', detail: 'Antes del 300 está el 299; después del 299 viene el 300.' },
        ],
        highlightsEn: [
          { label: '438 = 400 + 30 + 8', detail: '4 hundreds + 3 tens + 8 ones.' },
          { label: 'Crossing hundreds', detail: 'Before 300 is 299; after 299 comes 300.' },
        ],
      },
    ],
  },
  g2_ops: {
    introEs:
      'En 2.º grado resolvemos sumas y restas más grandes y dominamos los cálculos de DOBLES, TRIPLES y MITADES.',
    introEn:
      'In 2nd Grade we solve bigger additions & subtractions and master DOUBLES, TRIPLES, and HALVES.',
    sections: [
      {
        titleEs: '1. Dobles, Triples y Mitades',
        titleEn: '1. Doubles, Triples & Halves',
        descriptionEs: 'Tres trucos que te ayudan a calcular rapidísimo:',
        descriptionEn: 'Three tricks for super fast mental math:',
        highlightsEs: [
          { label: 'DOBLE (×2)', detail: 'Sumar 2 veces: doble de 15 = 15 + 15 = 30.' },
          { label: 'TRIPLE (×3)', detail: 'Sumar 3 veces: triple de 6 = 6 + 6 + 6 = 18.' },
          { label: 'MITAD', detail: 'Repartir en 2 iguales: mitad de 20 = 10.' },
        ],
        highlightsEn: [
          { label: 'DOUBLE (×2)', detail: 'Add twice: double 15 = 15 + 15 = 30.' },
          { label: 'TRIPLE (×3)', detail: 'Add 3 times: triple 6 = 6 + 6 + 6 = 18.' },
          { label: 'HALF', detail: 'Split into 2 equal parts: half of 20 = 10.' },
        ],
      },
    ],
  },
  g2_geometry: {
    introEs:
      'Diferenciamos figuras planas (tienen lados y vértices) de cuerpos geométricos (tienen volumen, caras, aristas y vértices).',
    introEn:
      'We tell 2D flat shapes (sides & corners) apart from 3D solids (volume, faces, edges & vertices).',
    sections: [
      {
        titleEs: '1. Figuras planas vs. Cuerpos',
        titleEn: '1. Flat 2D Shapes vs 3D Solids',
        descriptionEs: 'El cubo tiene 6 caras cuadradas y 8 vértices; la pirámide de base cuadrada tiene 5 vértices.',
        descriptionEn: 'A cube has 6 square faces and 8 vertices; a square pyramid has 5 vertices.',
      },
    ],
  },
  g2_measure: {
    introEs:
      'Usamos el calendario para calcular duraciones en días, semanas y meses, y elegimos entre regla (cm), litro (L) y kilogramo (kg).',
    introEn:
      'We use the calendar to measure days, weeks, and months, and choose between ruler (cm), liter (L), and kilogram (kg).',
    sections: [
      {
        titleEs: '1. Tiempo y Unidades Cotidianas',
        titleEn: '1. Time & Everyday Units',
        descriptionEs: '1 semana = 7 días · 2 semanas = 14 días · 1 año = 12 meses.',
        descriptionEn: '1 week = 7 days · 2 weeks = 14 days · 1 year = 12 months.',
      },
    ],
  },
  g2_tables: {
    introEs:
      'Las tablas organizan datos para saber totales (sumando filas) y diferencias (restando la fila mayor menos la menor).',
    introEn:
      'Tables organize data so we can find totals (adding rows) and differences (subtracting rows).',
    sections: [
      {
        titleEs: '1. Leer y comparar tablas',
        titleEn: '1. Reading & Comparing Tables',
        descriptionEs: 'Contá cada fila con calma antes de sumar o restar.',
        descriptionEn: 'Count each row carefully before adding or subtracting.',
      },
    ],
  },
};

export function getIslandsForGrade(gradeId) {
  if (gradeId === 'grade1') return GRADE1_ISLANDS;
  if (gradeId === 'grade2') return GRADE2_ISLANDS;
  if (gradeId === 'grade4') return GRADE4_ISLANDS;
  return [];
}
