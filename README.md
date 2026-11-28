# 🐉 Mission NightFury: Entrenamiento Matemático (4.º Grado)

Aplicación web educativa, interactiva y gamificada pensada para **4.º grado de primaria (Argentina)**, ambientada en *Cómo entrenar a tu dragón* con **Chimuelo (Furia Nocturna)** como guía.

## ✨ Qué incluye

- **5 Islas completas** (Teoría visual en *El Libro de los Dragones* + Práctica procedimental infinita en 3 niveles):
  1. **Isla de los Números (hasta 10.000):** lectura y escritura, valor posicional, descomposición en `UM + C + D + U` y aditiva, armado desordenado y escalas numéricas (incluyendo trampas Nivel 3 con ceros intermedios y escalas descendentes cruzando el mil).
  2. **Isla de las Operaciones:** `×10`, `×100`, `×1.000`, organizaciones rectangulares en SVG (`filas × columnas`), multiplicación por una cifra con reserva y problemas estructurados en **Datos · Pregunta · Operación · Resultado**.
  3. **Isla de la Geometría:** clasificación en árbol de **Cuadriláteros** (*Paralelogramos*: cuadrado, rectángulo, rombo, romboide; *No paralelogramos*: trapecio, trapezoide) y **Poliedros** (cubo, prisma rectangular, prisma triangular y pirámide de base cuadrada) con **caras, vértices y aristas**.
  4. **Isla de las Medidas (Longitud):** `km`, `m`, `cm` y `mm`, elección de unidad y equivalencias dinámicas.
  5. **Isla de Datos y Azar:** sucesos *Seguro, Posible e Imposible* + gráficos de barras dinámicos en SVG (escalas de 1 en 1, 2 en 2 y 5 en 5).
- **Herramientas para el examen:**
  - ✏️ **Hoja Borrador** con lienzo de dibujo y plantilla manual de cuenta parada.
  - 🔥 **Modo Revancha** (*Bolsa de Errores*): cada ejercicio solo sale al responderlo bien.
  - 🏆 **La Gran Prueba de Vuelo:** simulacro corto (10) o completo (20) con **Diploma Oficial** imprimible y **tabla de rendimiento por eje**.
- **100% Frontend:** sin backend; todo el progreso (estrellas, medallas, errores y preferencia de sonido) persiste en `localStorage`, con efectos de sonido sintetizados mediante Web Audio API.

## 🚀 Cómo ejecutarlo localmente

```bash
npm install
npm run dev
```

Para generar el build de producción:

```bash
npm run build
```

## 🛠️ Stack

- [Vite](https://vite.dev/) + [React](https://react.dev/)
- [Tailwind CSS v4](https://tailwindcss.com/)
- [Lucide React](https://lucide.dev/)
