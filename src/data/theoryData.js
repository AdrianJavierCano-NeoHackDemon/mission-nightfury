export const ISLANDS = [
  {
    id: 'numbers',
    number: 1,
    name: 'Isla de los Números',
    shortName: 'Numeración',
    subtitle: 'Hasta 10.000, valor posicional y escalas',
    badgeName: 'Escama de los Miles',
    color: 'from-emerald-500 to-teal-600',
    accentBg: 'bg-emerald-100',
    accentText: 'text-emerald-800',
    accentBorder: 'border-emerald-300',
    icon: 'compass',
  },
  {
    id: 'operations',
    number: 2,
    name: 'Isla de las Operaciones',
    shortName: 'Operaciones',
    subtitle: '×10, ×100, ×1.000, filas × columnas y cuentas',
    badgeName: 'Ala de Cálculo',
    color: 'from-violet-500 to-indigo-600',
    accentBg: 'bg-violet-100',
    accentText: 'text-violet-800',
    accentBorder: 'border-violet-300',
    icon: 'zap',
  },
  {
    id: 'geometry',
    number: 3,
    name: 'Isla de la Geometría',
    shortName: 'Geometría',
    subtitle: 'Cuadriláteros y poliedros: caras, vértices y aristas',
    badgeName: 'Cristal Geométrico',
    color: 'from-cyan-500 to-blue-600',
    accentBg: 'bg-cyan-100',
    accentText: 'text-cyan-800',
    accentBorder: 'border-cyan-300',
    icon: 'box',
  },
  {
    id: 'measure',
    number: 4,
    name: 'Isla de las Medidas',
    shortName: 'Medida',
    subtitle: 'Longitud: km, m, cm y mm con equivalencias',
    badgeName: 'Brújula de Berk',
    color: 'from-amber-500 to-orange-600',
    accentBg: 'bg-amber-100',
    accentText: 'text-amber-800',
    accentBorder: 'border-amber-300',
    icon: 'ruler',
  },
  {
    id: 'stats',
    number: 5,
    name: 'Isla de Datos y Azar',
    shortName: 'Prob. y Estadística',
    subtitle: 'Seguro, posible, imposible y gráficos de barras',
    badgeName: 'Ojo de Furia Nocturna',
    color: 'from-fuchsia-500 to-purple-600',
    accentBg: 'bg-fuchsia-100',
    accentText: 'text-fuchsia-800',
    accentBorder: 'border-fuchsia-300',
    icon: 'bar-chart',
  },
];

export const THEORY_DATA = {
  numbers: {
    intro:
      '¡Hola, amiguitos! Para leer y escribir números grandes hasta el 10.000 sin equivocarse, el gran secreto de los vikingos de Berk es mirar el PUNTO de los miles y la posición de cada dígito.',
    sections: [
      {
        title: '1. El punto mágico de los miles',
        description:
          'Contamos tres lugares desde atrás (derecha a izquierda) y ponemos un puntito. ¡Ese punto se lee "MIL"!',
        highlights: [
          { label: '4.520', detail: 'Se lee: cuatro MIL quinientos veinte.' },
          { label: '5.004', detail: '¡Ojo con los ceros! Se lee: cinco MIL cuatro.' },
          { label: '3.080', detail: 'No hay centenas ni unidades sueltas: tres MIL ochenta.' },
          { label: '10.000', detail: 'Diez MIL (el jefe final de esta isla).' },
        ],
        tip: 'Truco de Chimuelo: Si un número dice "cinco mil cuatro", después del punto SIEMPRE tiene que haber 3 cifras. Como "cuatro" tiene solo 1 cifra, rellenamos con ceros adelante: 5.004.',
      },
      {
        title: '2. Tabla de Valor Posicional',
        description:
          'Cada dígito vale distinto según la casilla en la que está parado. Mirá el número 4.528:',
        visualType: 'place-value-table',
        tip: 'El 4 en 4.528 no vale 4, ¡vale 4.000 porque está en las Unidades de Mil!',
      },
      {
        title: '3. Descomponer y armar números (UM + C + D + U)',
        description:
          'Podemos desarmar un número de DOS formas: según su valor posicional (UM + C + D + U) o sumando cuánto vale cada cifra.',
        highlights: [
          {
            label: 'Por posición (UM + C + D + U)',
            detail: '4.528 = 4 UM + 5 C + 2 D + 8 U (4 Unidades de Mil, 5 Centenas, 2 Decenas y 8 Unidades).',
          },
          {
            label: 'Con ceros intermedios',
            detail: '5.004 = 5 UM + 0 C + 0 D + 4 U (o simplemente 5 UM + 4 U). ¡El 0 guarda el lugar!',
          },
          {
            label: 'Suma de valores',
            detail: '4.528 = 4.000 + 500 + 20 + 8.',
          },
          {
            label: '¡Trampa desordenada!',
            detail: '6 D + 3 UM + 5 U → Ordenamos UM, C, D, U: 3 UM + 0 C + 6 D + 5 U = 3.065.',
          },
        ],
        tip: 'Recordá las siglas: UM = Unidad de Mil (1.000), C = Centena (100), D = Decena (10) y U = Unidad (1).',
      },
      {
        title: '4. Cómo descubrir la regla en una escala',
        description:
          'En una serie numérica, mirá dos números vecinos y fijate qué cifra cambió y si sube (+) o baja (-).',
        highlights: [
          { label: '2.340 → 2.350 → 2.360', detail: 'Cambian las decenas: va de +10 en +10.' },
          { label: '4.100 → 4.000 → 3.900', detail: '¡Trampa de examen! Baja de -100 en -100 y cruza el 4.000 hacia el 3.900.' },
        ],
      },
    ],
  },

  operations: {
    intro:
      'En la Isla de las Operaciones vas a volar rapidísimo con trucos de cálculo mental, multiplicaciones por una cifra y organizaciones rectangulares.',
    sections: [
      {
        title: '1. Multiplicar por 10, 100 y 1.000 (¡Truco de plasma!)',
        description:
          'No hace falta hacer la cuenta parada: solo copiás el número y le agregás la cantidad de ceros que tiene el 10, 100 o 1.000.',
        highlights: [
          { label: '× 10 (1 cero)', detail: '34 × 10 = 340' },
          { label: '× 100 (2 ceros)', detail: '34 × 100 = 3.400' },
          { label: '× 1.000 (3 ceros)', detail: '7 × 1.000 = 7.000' },
        ],
        tip: 'Truco de Chimuelo: Contá los ceros con los dedos: 1 cero (×10), 2 ceros (×100), 3 ceros (×1.000). ¡Y agregá el puntito del mil si tiene 4 cifras!',
      },
      {
        title: '2. Organizaciones rectangulares (Filas × Columnas)',
        description:
          'Cuando los objetos están ordenados en filas y columnas iguales, ¡no los cuentes uno por uno! Multiplicá la cantidad de filas por la cantidad de columnas.',
        visualType: 'rectangular-grid-example',
        tip: 'Contá cuántas filas hay (acostadas ↔) y cuántas columnas (paradas ↕). Ejemplo: 3 filas × 5 columnas = 15 peces.',
      },
      {
        title: '3. Multiplicación por una cifra paso a paso',
        description:
          'Siempre empezamos multiplicando desde atrás (las unidades) hacia adelante. Si da 10 o más, anotamos la unidad abajo y "nos llevamos" la decena arriba de la columna siguiente.',
        visualType: 'vertical-mult-example',
        tip: 'Recordá primero MULTIPLICAR y recién después SUMAR lo que te llevaste. ¡Podés usar la Hoja Borrador cuando quieras!',
      },
      {
        title: '4. Cómo resolver un problema (Datos · Pregunta · Operación · Resultado)',
        description:
          'Antes de hacer cuentas en un problema, ordená siempre tus ideas en 4 pasos claros:',
        highlights: [
          { label: '1. Datos', detail: 'Anotá los números y qué significa cada uno (ej: 4 canastas, 15 peces en cada una).' },
          { label: '2. Pregunta', detail: 'Leé bien qué te piden averiguar (ej: ¿Cuántos peces hay en total?).' },
          { label: '3. Operación', detail: 'Elegí qué cuenta resuelve la pregunta (+, − o ×) y hacela en tu Hoja Borrador.' },
          { label: '4. Resultado', detail: 'Escribí el número final respondiendo a la pregunta (ej: 60 peces).' },
        ],
      },
    ],
  },

  geometry: {
    intro:
      '¡Atención, amiguitos! En Geometría hay dos grandes equipos: las figuras PLANAS (como un dibujo en una hoja) y los CUERPOS geométricos (tienen volumen, ocupan lugar en el espacio y se pueden agarrar).',
    sections: [
      {
        title: '1. Cuadriláteros: Paralelogramos y No Paralelogramos',
        description:
          'Los cuadriláteros son polígonos planos de 4 lados y 4 vértices. Según sus lados paralelos se dividen en DOS grandes equipos: PARALELOGRAMOS (lados paralelos dos a dos) y NO PARALELOGRAMOS (no tienen lados paralelos dos a dos).',
        visualType: 'quadrilaterals-gallery',
        tip: 'Truco de memoria de Chimuelo: Los 4 PARALELOGRAMOS son Cuadrado, Rectángulo, Rombo y Romboide. Los 2 NO PARALELOGRAMOS son Trapecio (2 lados paralelos) y Trapezoide (0 lados paralelos).',
      },
      {
        title: '2. Poliedros (Cuerpos geométricos con caras planas)',
        description:
          'Los poliedros tienen volumen y todas sus caras son figuras planas (polígonos). Sus elementos clave son:',
        highlights: [
          { label: 'Caras', detail: 'Son las superficies planas que forman el cuerpo (las "paredes", el "piso" y el "techo").' },
          { label: 'Vértices', detail: 'Son las puntas o esquinas donde se juntan las aristas.' },
          { label: 'Aristas', detail: 'Son los bordes o rayitas donde se unen dos caras.' },
        ],
        visualType: 'polyhedra-gallery',
        tip: 'Truco de memoria: El Cubo y el Prisma Rectangular tienen exactamente los mismos números: ¡6 caras, 8 vértices y 12 aristas!',
      },
    ],
  },

  measure: {
    intro:
      'Para medir longitudes (qué tan largo, alto o lejos está algo), usamos distintas unidades según el tamaño. ¡No medimos una hormiga en kilómetros ni un vuelo entre islas en milímetros!',
    sections: [
      {
        title: '1. ¿Cuándo usar cada unidad?',
        description: 'Elegí la unidad según lo grande o chiquito que sea lo que medís:',
        highlights: [
          { label: 'Kilómetro (km)', detail: 'Distancias muy largas: entre dos ciudades, rutas o de una isla de Berk a otra.' },
          { label: 'Metro (m)', detail: 'Cosas grandes: la altura de una puerta, el largo del aula, una cancha o un dragón.' },
          { label: 'Centímetro (cm)', detail: 'Objetos medianos/chicos: un lápiz, una cartuchera, un cuaderno o tu zapatilla.' },
          { label: 'Milímetro (mm)', detail: 'Cosas súper finitas o chiquitas: una hormiga, la punta de un lápiz o el grosor de una moneda.' },
        ],
      },
      {
        title: '2. Tabla de Equivalencias (¡Para saber de memoria!)',
        description: 'Usá estas reglas para pasar de una unidad a otra:',
        visualType: 'measure-table',
        tip: 'Truco de Chimuelo: Para pasar de metros a centímetros, multiplicás por 100 (agregás dos ceros). Para pasar de centímetros a metros, le sacás dos ceros.',
      },
    ],
  },

  stats: {
    intro:
      'En esta última isla vas a dominar dos superpoderes: predecir si algo puede pasar (Probabilidad) y leer gráficos de barras con ojos de ciencia (Estadística).',
    sections: [
      {
        title: '1. Sucesos: Seguro, Posible e Imposible',
        description: 'Cuando pensamos en algo que puede ocurrir al azar, lo clasificamos en 3 categorías:',
        highlights: [
          { label: 'SEGURO', detail: 'Va a pasar SÍ O SÍ, 100% garantizado. Ej: sacar un pez de una bolsa que solo tiene peces.' },
          { label: 'POSIBLE', detail: 'Puede pasar o puede no pasar (depende de la suerte). Ej: que al tirar un dado salga un 4, o que mañana llueva.' },
          { label: 'IMPOSIBLE', detail: 'No puede pasar NUNCA, de ninguna manera. Ej: que al tirar un dado común (del 1 al 6) salga un 9.' },
        ],
        tip: 'Preguntate siempre: "¿Puede pasar otra cosa?" Si NO puede pasar otra cosa → SEGURO. Si NUNCA puede pasar → IMPOSIBLE. Si a veces sí y a veces no → POSIBLE.',
      },
      {
        title: '2. Cómo leer un Gráfico de Barras',
        description:
          'Un gráfico de barras compara cantidades usando columnas de distinto alto. ¡Siempre mirá primero la escala de números de la izquierda!',
        visualType: 'barchart-example',
        tip: '¡Ojo en Nivel 3! A veces los números del costado van de 2 en 2 (2, 4, 6...) o de 5 en 5 (5, 10, 15...). Seguí la línea punteada desde la punta de cada barra hasta el número de la izquierda.',
      },
    ],
  },
};
