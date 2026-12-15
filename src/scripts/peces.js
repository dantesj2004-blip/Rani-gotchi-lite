// ============================================================================
// peces.js  ·  El catálogo de peces de la pesca (solo para el PELÍCANO) y sus dibujos
// ----------------------------------------------------------------------------
// 👤 A MANO (fácil)  → el CATÁLOGO (PECES): añadir un pez = copiar una línea y cambiar datos.
// 👤 A MANO (medio)  → elegirPez(), tamanoAleatorio(), valorDe() y saciaDe().
// 🤖 CON IA          → el generador de dibujos (pixel-art): formaPez(), formaMedusa()...
//                      Dibuja cada pez con matemáticas (elipses, triángulos) en una
//                      rejilla de cuadritos y luego la convierte en un SVG, igual que
//                      sprites.js. Así no hay que dibujar 22 imágenes a mano.
// ============================================================================
import { RAREZAS, HORA_NOCHE, PESCA_PROB_BASURA } from './config.js';

// ============================================================================
// 1. EL CATÁLOGO  (👤 A MANO, fácil)
// ----------------------------------------------------------------------------
//  id        → nombre interno (único, sin espacios)
//  forma     → qué dibujo usa: 'pez' | 'alargado' | 'fusiforme' | 'redondo' | 'plano'
//              | 'medusa' | 'calamar' | 'rape' | 'cofre' | 'bota' | 'lata'
//  opciones  → ajustes del dibujo (tamaño, rayas, manchas...) — ver cada forma abajo
//  colores   → b = cuerpo · l = barriga clara · d = aletas oscuras · a = acento (rayas, manchas...)
//  rareza    → 'comun' | 'poco' | 'raro' | 'epico' | 'legendario' | 'basura' (ver RAREZAS en config.js:
//              cuanto más rara, más difícil es el dial)
//  zonas     → dónde sale: 'orilla' | 'mar' | 'abismo' (pueden ser varias)
//  momento   → 'siempre' o 'noche' (solo sale de noche, ver HORA_NOCHE en config.js)
//  min / max → tamaño en cm (cada pez sale de un tamaño al azar entre los dos)
//  valor     → monedas al venderlo (un pez de tamaño medio)
//  sacia     → cuánta hambre quita al comérselo (0 = no se puede comer)
// ============================================================================
export const PECES = [
  // ------------------------------ ORILLA ------------------------------
  { id: 'sardina', nombre: 'Sardina', forma: 'pez', opciones: { rx: 6, ry: 3.4, cola: 3, dorsal: 2 },
    colores: { b: '#8fb4cf', l: '#e6eef2', d: '#4f7391', a: '#4f7391' },
    rareza: 'comun', zonas: ['orilla', 'mar'], momento: 'siempre', min: 12, max: 22, valor: 3, sacia: 6,
    desc: 'Pequeña y plateada. Nunca viaja sola.' },
  { id: 'boqueron', nombre: 'Boquerón', forma: 'alargado', opciones: { largo: 17, grosor: 1.7, onda: 0.4 },
    colores: { b: '#a9c3d6', l: '#eef3f6', d: '#5f7f98', a: '#d8e4ec' },
    rareza: 'comun', zonas: ['orilla'], momento: 'siempre', min: 8, max: 15, valor: 2, sacia: 4,
    desc: 'Un bocado rápido para un pelícano con prisa.' },
  { id: 'carpa', nombre: 'Carpa', forma: 'pez', opciones: { rx: 8.5, ry: 5.6, cola: 4, dorsal: 3, manchas: [[-2, -2], [1, -3], [3, 0], [-4, 1]] },
    colores: { b: '#d99a3d', l: '#f2d28b', d: '#9c5f1d', a: '#b8741f' },
    rareza: 'comun', zonas: ['orilla'], momento: 'siempre', min: 25, max: 60, valor: 5, sacia: 12,
    desc: 'Le encantan los estanques tranquilos.' },
  { id: 'perca', nombre: 'Perca', forma: 'pez', opciones: { rx: 7.5, ry: 4.8, cola: 4, dorsal: 4, rayas: [-3, -1, 1, 3] },
    colores: { b: '#8cab4d', l: '#e3dca4', d: '#4d6b2a', a: '#3a5220' },
    rareza: 'poco', zonas: ['orilla'], momento: 'siempre', min: 20, max: 40, valor: 8, sacia: 14,
    desc: 'Rayas verdes y una aleta que pincha.' },
  { id: 'anguila', nombre: 'Anguila', forma: 'alargado', opciones: { largo: 28, grosor: 2.1, onda: 1.5 },
    colores: { b: '#4a5a3d', l: '#a9b58a', d: '#2f3a28', a: '#2f3a28' },
    rareza: 'poco', zonas: ['orilla'], momento: 'noche', min: 40, max: 90, valor: 10, sacia: 16,
    desc: 'Resbaladiza. Solo sale a pasear de noche.' },
  { id: 'payaso', nombre: 'Pez payaso', forma: 'pez', opciones: { rx: 5.2, ry: 4, cola: 3, dorsal: 2, rayas: [-2, 2] },
    colores: { b: '#ff8a2b', l: '#ffb067', d: '#e5610a', a: '#ffffff' },
    rareza: 'raro', zonas: ['orilla'], momento: 'siempre', min: 6, max: 11, valor: 20, sacia: 5,
    desc: 'Pequeño, naranja y muy, muy gracioso.' },
  { id: 'koi', nombre: 'Koi', forma: 'pez', opciones: { rx: 9, ry: 5.5, cola: 5, dorsal: 3, manchas: [[-4, -2], [-3, -1], [0, -3], [1, -2], [3, 1], [-2, 2], [5, -1]] },
    colores: { b: '#f4f1e8', l: '#ffffff', d: '#e8e2d2', a: '#e3502d' },
    rareza: 'raro', zonas: ['orilla'], momento: 'siempre', min: 30, max: 70, valor: 24, sacia: 14,
    desc: 'Dicen que trae suerte. A ti te trae monedas.' },

  // -------------------------------- MAR --------------------------------
  { id: 'dorada', nombre: 'Dorada', forma: 'pez', opciones: { rx: 8, ry: 5.6, cola: 4, dorsal: 3, manchas: [[5, -3], [4, -3], [5, -2]] },
    colores: { b: '#c9d3d8', l: '#f1f4f5', d: '#6d7f8a', a: '#e8b83c' },
    rareza: 'comun', zonas: ['mar'], momento: 'siempre', min: 25, max: 50, valor: 7, sacia: 12,
    desc: 'Lleva una mancha dorada entre los ojos.' },
  { id: 'atun', nombre: 'Atún', forma: 'fusiforme', opciones: { largo: 30, alto: 14, ry: 4.2, dorsal: 4 },
    colores: { b: '#35607f', l: '#cfd9de', d: '#1f3a4f', a: '#e8c13c' },
    rareza: 'poco', zonas: ['mar'], momento: 'siempre', min: 60, max: 150, valor: 14, sacia: 28,
    desc: 'Un torpedo azul. Da para comer varios días.' },
  { id: 'globo', nombre: 'Pez globo', forma: 'redondo', opciones: { rx: 6.5, ry: 6, espinas: true },
    colores: { b: '#e6c86a', l: '#f7ecc0', d: '#a88a2f', a: '#a88a2f' },
    rareza: 'poco', zonas: ['mar'], momento: 'siempre', min: 15, max: 30, valor: 18, sacia: 0,
    desc: '¡No se come! Es venenoso. Mejor véndelo.' },
  { id: 'calamar', nombre: 'Calamar', forma: 'calamar', opciones: {},
    colores: { b: '#e07a8c', l: '#f2b3bd', d: '#b04a5e', a: '#f2b3bd' },
    rareza: 'poco', zonas: ['mar'], momento: 'noche', min: 25, max: 60, valor: 16, sacia: 20,
    desc: 'Sale de noche a perseguir la luz de la luna.' },
  { id: 'raya', nombre: 'Raya', forma: 'plano', opciones: {},
    colores: { b: '#6f8aa0', l: '#c2d2dc', d: '#41586b', a: '#41586b' },
    rareza: 'raro', zonas: ['mar'], momento: 'siempre', min: 60, max: 150, valor: 28, sacia: 30,
    desc: 'Planea por el fondo como una manta.' },
  { id: 'espada', nombre: 'Pez espada', forma: 'fusiforme', opciones: { largo: 34, alto: 14, ry: 3.8, dorsal: 5, pico: 7 },
    colores: { b: '#4d6fa8', l: '#dfe6f0', d: '#2a3f6b', a: '#2a3f6b' },
    rareza: 'epico', zonas: ['mar'], momento: 'siempre', min: 150, max: 300, valor: 48, sacia: 40,
    desc: 'Con esa espada, nadie le pisa la cola.' },

  // ------------------------------- ABISMO -------------------------------
  { id: 'linterna', nombre: 'Pez linterna', forma: 'rape', opciones: {},
    colores: { b: '#3a3a55', l: '#6a6a8e', d: '#242438', a: '#fff3a0' },
    rareza: 'poco', zonas: ['abismo'], momento: 'siempre', min: 15, max: 40, valor: 18, sacia: 10,
    desc: 'Pesca con una linterna. Un colega de profesión.' },
  { id: 'medusa', nombre: 'Medusa luminosa', forma: 'medusa', opciones: {},
    colores: { b: '#b58cff', l: '#e3d3ff', d: '#7a52d6', a: '#8affea' },
    rareza: 'raro', zonas: ['abismo'], momento: 'noche', min: 15, max: 40, valor: 36, sacia: 0,
    desc: 'Brilla en la oscuridad. Pica, no se come.' },
  { id: 'luna', nombre: 'Pez luna', forma: 'redondo', opciones: { rx: 5.6, ry: 6.8, mola: true, manchas: [[-1, 1], [1, 2], [0, -2]] },
    colores: { b: '#9fb0b8', l: '#d5dde1', d: '#6a7c85', a: '#7e909a' },
    rareza: 'epico', zonas: ['abismo'], momento: 'siempre', min: 100, max: 250, valor: 60, sacia: 50,
    desc: 'Enorme, tranquilo y siempre despistado.' },
  { id: 'celacanto', nombre: 'Celacanto', forma: 'pez', opciones: { rx: 9.5, ry: 6, cola: 5, dorsal: 3, manchas: [[-5, -2], [-3, -3], [-1, -2], [2, -3], [4, -1], [-4, 1], [0, 0], [3, 2]] },
    colores: { b: '#4a6fa5', l: '#9cb5d6', d: '#2b4468', a: '#bcd1ee' },
    rareza: 'epico', zonas: ['abismo'], momento: 'siempre', min: 100, max: 180, valor: 70, sacia: 40,
    desc: 'Un fósil viviente. Lleva 400 millones de años esperando tu anzuelo.' },
  { id: 'calamargigante', nombre: 'Calamar gigante', forma: 'calamar', opciones: { gigante: true },
    colores: { b: '#9e2f3f', l: '#d86a7a', d: '#5e1424', a: '#ffd54a' },
    rareza: 'legendario', zonas: ['abismo'], momento: 'noche', min: 200, max: 500, valor: 130, sacia: 60,
    desc: 'La leyenda del abismo. Nadie te creerá.' },
  { id: 'dragon', nombre: 'Pez dragón dorado', forma: 'fusiforme', opciones: { largo: 32, alto: 15, ry: 4, dorsal: 5, espinas: true },
    colores: { b: '#f2b21c', l: '#ffe58a', d: '#c2410c', a: '#ff4d2e' },
    rareza: 'legendario', zonas: ['abismo'], momento: 'siempre', min: 80, max: 200, valor: 150, sacia: 45,
    desc: 'Escamas de oro y espinas de fuego.' },

  // ----------------------- TESOROS Y BASURA (no se comen) -----------------------
  { id: 'cofre', nombre: 'Cofre del tesoro', forma: 'cofre', opciones: {},
    colores: { b: '#9a6a3a', l: '#c48e55', d: '#5c3a1c', a: '#ffd54a' },
    rareza: 'raro', zonas: ['mar', 'abismo'], momento: 'siempre', min: 30, max: 50, valor: 40, sacia: 0,
    desc: 'Un cofre hundido. ¡Y con monedas dentro!' },
  { id: 'bota', nombre: 'Bota vieja', forma: 'bota', opciones: {},
    colores: { b: '#7a5c3e', l: '#a07c58', d: '#4a3624', a: '#a07c58' },
    rareza: 'basura', zonas: ['orilla', 'mar', 'abismo'], momento: 'siempre', min: 25, max: 35, valor: 1, sacia: 0,
    desc: 'Huele fatal. Nadie sabe de quién es.' },
  { id: 'lata', nombre: 'Lata oxidada', forma: 'lata', opciones: {},
    colores: { b: '#a9b4bc', l: '#e2e8ec', d: '#6b767e', a: '#d35a4a' },
    rareza: 'basura', zonas: ['orilla', 'mar', 'abismo'], momento: 'siempre', min: 8, max: 12, valor: 1, sacia: 0,
    desc: 'Al menos se puede reciclar.' }
];

/** 👤 A MANO (fácil) — Busca un pez del catálogo por su id. */
export function pezPorId(id) {
  return PECES.find((p) => p.id === id);
}

// ============================================================================
// 2. REGLAS DE LA PESCA  (👤 A MANO, medio)
// ============================================================================

/** 👤 A MANO (fácil) — ¿Es de noche ahora? (entre HORA_NOCHE[0] y HORA_NOCHE[1], pasando por medianoche) */
export function esDeNoche(fecha = new Date()) {
  const hora = fecha.getHours();
  return hora >= HORA_NOCHE[0] || hora < HORA_NOCHE[1];
}

/**
 * 👤 A MANO (medio) — Elige qué pez muerde en una zona.
 *   1. Con probabilidad PESCA_PROB_BASURA sale basura (bota o lata).
 *   2. Si no, se filtran los peces de esa zona (y de noche, los nocturnos).
 *   3. Se sortea con PESOS: un pez 'comun' (peso 60) sale 60 veces más que uno 'legendario' (peso 1).
 *      Truco: sumar todos los pesos, sacar un número al azar entre 0 y esa suma,
 *      y recorrer la lista restando pesos hasta que el número llegue a 0.
 */
export function elegirPez(zonaId, noche = esDeNoche()) {
  if (Math.random() < PESCA_PROB_BASURA) {
    const basura = PECES.filter((p) => p.rareza === 'basura');
    return basura[Math.floor(Math.random() * basura.length)];
  }
  const candidatos = PECES.filter((p) =>
    p.rareza !== 'basura' && p.zonas.includes(zonaId) && (p.momento === 'siempre' || noche));
  const total = candidatos.reduce((suma, p) => suma + RAREZAS[p.rareza].peso, 0);
  let sorteo = Math.random() * total;
  for (const p of candidatos) {
    sorteo -= RAREZAS[p.rareza].peso;
    if (sorteo < 0) return p;
  }
  return candidatos[candidatos.length - 1];
}

/** 👤 A MANO (fácil) — Tamaño al azar en cm (los grandes salen menos: por eso el ** 1.6). */
export function tamanoAleatorio(pez) {
  return Math.round(pez.min + (pez.max - pez.min) * Math.random() ** 1.6);
}

/** Factor 0.75 … 1.25 según lo grande que sea el ejemplar dentro de su especie. */
function factorTamano(item) {
  const pez = pezPorId(item.id);
  const t = pez.max === pez.min ? 0.5 : (item.cm - pez.min) / (pez.max - pez.min);
  return 0.75 + 0.5 * Math.min(1, Math.max(0, t));
}

/** 👤 A MANO (fácil) — Monedas que da un pez capturado ({ id, cm }) al venderlo. */
export function valorDe(item) {
  return Math.max(1, Math.round(pezPorId(item.id).valor * factorTamano(item)));
}

/** 👤 A MANO (fácil) — Hambre que quita un pez capturado ({ id, cm }) al comerlo (0 = no se come). */
export function saciaDe(item) {
  const pez = pezPorId(item.id);
  return pez.sacia === 0 ? 0 : Math.max(1, Math.round(pez.sacia * factorTamano(item)));
}

// ============================================================================
// 3. EL GENERADOR DE DIBUJOS  (🤖 CON IA)
// ----------------------------------------------------------------------------
// Cada forma devuelve una rejilla (lista de filas de caracteres):
//   . vacío · b cuerpo · l barriga · d aleta oscura · a acento · e ojo (blanco)
//   p pupila · w blanco (dientes) · o contorno (se añade solo al final)
// ============================================================================
const CELDA = 3;                          // cada cuadrito = 3 px, como en sprites.js
const CONTORNO = '#232A26';               // el mismo contorno oscuro que la rana

function nueva(w, h) {
  return Array.from({ length: h }, () => Array(w).fill('.'));
}
function pon(g, x, y, ch) {
  x = Math.round(x); y = Math.round(y);
  if (y >= 0 && y < g.length && x >= 0 && x < g[0].length) g[y][x] = ch;
}
function lleno(g, x, y) {
  return y >= 0 && y < g.length && x >= 0 && x < g[0].length && g[y][x] !== '.';
}
function elipse(g, cx, cy, rx, ry, ch, soloSi = null) {
  for (let y = 0; y < g.length; y++) {
    for (let x = 0; x < g[0].length; x++) {
      const dx = (x + 0.5 - cx) / rx;
      const dy = (y + 0.5 - cy) / ry;
      if (dx * dx + dy * dy <= 1 && (!soloSi || soloSi(x, y))) g[y][x] = ch;
    }
  }
}
function primeraFila(g, x) { for (let y = 0; y < g.length; y++) if (lleno(g, x, y)) return y; return -1; }
function ultimaFila(g, x) { for (let y = g.length - 1; y >= 0; y--) if (lleno(g, x, y)) return y; return -1; }

/** Rayas verticales, manchas y barriga clara que comparten casi todos los peces. */
function decorar(g, cx, cy, ry, { rayas = [], manchas = [], barriga = true } = {}) {
  for (let y = 0; y < g.length; y++) {
    for (let x = 0; x < g[0].length; x++) {
      if (g[y][x] === 'b' && barriga && y + 0.5 > cy + ry * 0.35) g[y][x] = 'l';
    }
  }
  for (const dx of rayas) {
    for (let y = 0; y < g.length; y++) if (g[y][Math.round(cx + dx)] === 'b' || g[y][Math.round(cx + dx)] === 'l') g[y][Math.round(cx + dx)] = 'a';
  }
  for (const [dx, dy] of manchas) {
    const x = Math.round(cx + dx), y = Math.round(cy + dy);
    if (g[y] && (g[y][x] === 'b' || g[y][x] === 'l')) g[y][x] = 'a';
  }
}

function ojo(g, x, y) {
  pon(g, x, y, 'e');
  if (lleno(g, Math.round(x) + 1, Math.round(y))) pon(g, x + 1, y, 'p');
}

/** Pez "normal" de lado, mirando a la derecha. */
function formaPez({ rx = 8, ry = 5, cola = 4, dorsal = 3, rayas = [], manchas = [] }) {
  const W = Math.ceil(rx * 2 + cola + 3), H = Math.ceil(ry * 2 + dorsal + 5);
  const g = nueva(W, H);
  const cx = cola + 1 + rx, cy = dorsal + 2 + ry;
  elipse(g, cx, cy, rx, ry, 'b');
  decorar(g, cx, cy, ry, { rayas, manchas });
  // cola: triángulo que se ensancha hacia la izquierda
  for (let i = 0; i < cola; i++) {
    const x = Math.floor(cx - rx + 1 - i);
    const medio = 1 + (i * ry * 1.0) / cola;
    for (let y = Math.ceil(cy - medio); y < cy + medio; y++) pon(g, x, y, 'd');
  }
  // aleta dorsal y aleta de la barriga
  for (let xi = Math.round(cx - 3); xi <= Math.round(cx + 2); xi++) {
    const alto = Math.max(0, dorsal - Math.abs(xi - (cx - 1)));
    const y0 = primeraFila(g, xi);
    for (let k = 1; k <= alto; k++) pon(g, xi, y0 - k, 'd');
  }
  const yb = ultimaFila(g, Math.round(cx));
  pon(g, cx - 1, yb + 1, 'd'); pon(g, cx, yb + 1, 'd');
  pon(g, cx, cy + 1, 'd'); pon(g, cx - 1, cy + 1, 'd');           // aleta del costado
  ojo(g, cx + rx * 0.55, cy - ry * 0.28);
  return g;
}

/** Pez largo y fino (anguila, boquerón) con el cuerpo en onda. */
function formaAlargado({ largo = 24, grosor = 2, onda = 1.2 }) {
  const H = Math.ceil(grosor * 2 + onda * 2) + 5;
  const g = nueva(largo, H);
  const cuerpoY = (x) => H / 2 + Math.sin(x * 0.45) * onda;
  for (let x = 0; x < largo; x++) {
    const cy = cuerpoY(x);
    const ry = grosor * Math.min(1, (x + 1) / 5) * (0.65 + 0.35 * Math.min(1, (largo - x) / 3));
    for (let y = 0; y < H; y++) if (Math.abs(y + 0.5 - cy) <= ry) g[y][x] = y + 0.5 > cy + ry * 0.2 ? 'l' : 'b';
  }
  for (let x = 3; x < largo - 4; x++) { const y = primeraFila(g, x); if (y > 0) pon(g, x, y - 1, 'd'); } // aleta dorsal
  for (let i = 0; i < 2; i++) { const y = Math.round(cuerpoY(0)); pon(g, 0, y - 1 + i, 'd'); }               // cola
  ojo(g, largo - 4, Math.round(cuerpoY(largo - 4) - 0.6));
  return g;
}

/** Pez de torpedo (atún, pez espada, dragón): cola en horquilla y aleta dorsal alta. */
function formaFusiforme({ largo = 28, alto = 13, ry = 3.8, dorsal = 4, pico = 0, espinas = false }) {
  const rx = (largo - pico) * 0.36, cola = 6;
  const g = nueva(largo + 2, alto + dorsal + 3);
  const cx = cola + 1 + rx, cy = dorsal + 2 + alto / 2 - 1;
  elipse(g, cx, cy, rx, ry, 'b');
  decorar(g, cx, cy, ry);
  for (let i = 0; i < cola; i++) {                                // cola en V
    const x = Math.floor(cx - rx + 1 - i);
    const medio = 1 + i * (alto / 2.1) / cola;
    for (let y = Math.ceil(cy - medio); y < cy + medio; y++) {
      if (i >= 2 && Math.abs(y + 0.5 - cy) < (i - 1) * 0.55) continue;
      pon(g, x, y, 'd');
    }
  }
  for (let xi = Math.round(cx - 4); xi <= Math.round(cx + 2); xi++) {   // aleta dorsal alta, inclinada hacia atrás
    const alt = Math.max(0, dorsal - Math.max(0, Math.round(xi - (cx - 3))));
    const y0 = primeraFila(g, xi);
    for (let k = 1; k <= alt; k++) pon(g, xi, y0 - k, 'd');
  }
  const yb = ultimaFila(g, Math.round(cx - 1));
  pon(g, cx - 1, yb + 1, 'd'); pon(g, cx - 2, yb + 1, 'd'); pon(g, cx - 2, yb + 2, 'd');
  if (espinas) {
    for (let xi = Math.round(cx - rx + 2); xi < Math.round(cx + rx - 2); xi += 2) pon(g, xi, primeraFila(g, xi) - 1, 'a');
    pon(g, cx - 1, cy, 'a'); pon(g, cx + 1, cy - 1, 'a'); pon(g, cx + 3, cy, 'a'); pon(g, cx - 3, cy - 1, 'a');
  }
  for (let i = 0; i < pico; i++) pon(g, cx + rx + i, cy - 1, 'd');  // la espada
  ojo(g, cx + rx * 0.62, cy - ry * 0.3);
  return g;
}

/** Pez redondo: pez globo (con espinas) o pez luna (con aletas altas). */
function formaRedondo({ rx = 6.5, ry = 6, espinas = false, mola = false, manchas = [] }) {
  const W = Math.ceil(rx * 2 + 8), H = Math.ceil(ry * 2 + 8);
  const g = nueva(W, H);
  const cx = W - rx - 3, cy = H / 2;
  elipse(g, cx, cy, rx, ry, 'b');
  decorar(g, cx, cy, ry, { manchas });
  if (mola) {
    for (let i = 0; i < 6; i++) {                                  // aletas altas arriba y abajo
      for (let k = 0; k <= 5 - i; k++) {
        pon(g, cx - rx * 0.4 - i, primeraFila(g, Math.round(cx - rx * 0.4)) - k, 'd');
        pon(g, cx - rx * 0.4 - i, ultimaFila(g, Math.round(cx - rx * 0.4)) + k, 'd');
      }
    }
    for (let y = Math.round(cy - ry * 0.6); y <= Math.round(cy + ry * 0.6); y++) pon(g, cx - rx - 1, y, 'd'); // cola redondeada
  } else {
    for (let i = 0; i < 3; i++) for (let k = -1 - i; k <= 1 + i; k++) pon(g, cx - rx - 1 - i, cy + k, 'd'); // colita
    pon(g, cx, cy + 1, 'd'); pon(g, cx - 1, cy + 1, 'd'); pon(g, cx - 1, cy + 2, 'd');                      // aleta
  }
  if (espinas) {
    const bordes = [];
    for (let y = 0; y < H; y++) for (let x = 0; x < W; x++) {
      if (g[y][x] === '.') continue;
      for (const [dx, dy] of [[1, 0], [-1, 0], [0, 1], [0, -1]]) {
        if (g[y + dy] && g[y + dy][x + dx] === '.') bordes.push([x + dx, y + dy]);
      }
    }
    bordes.forEach(([x, y], i) => { if (i % 5 === 0) g[y][x] = 'a'; });
  }
  ojo(g, cx + rx * 0.45, cy - ry * 0.3);
  pon(g, cx + rx * 0.8, cy + ry * 0.25, 'p');                      // boquita
  return g;
}

/** Raya vista desde arriba: alas en rombo, cola fina. */
function formaPlano() {
  const g = nueva(30, 17);
  const cx = 15, cy = 8.5, rx = 11, ry = 6.5;
  for (let y = 0; y < 17; y++) for (let x = 0; x < 30; x++) {
    if (Math.abs(x + 0.5 - cx) / rx + Math.abs(y + 0.5 - cy) / ry <= 1) g[y][x] = 'b';
  }
  elipse(g, cx + 8, cy, 4.2, 2.8, 'b');                            // la cabeza
  elipse(g, cx + 1, cy, 5, 3, 'l');                                // zona clara del lomo
  for (const [dx, dy] of [[-5, -2], [-3, 2], [-7, 0], [-2, -3], [3, -2], [4, 2], [-1, 4], [-1, -5]]) pon(g, cx + dx, cy + dy, 'a');
  for (let x = 0; x < cx - rx; x++) pon(g, x, cy, 'd');            // cola
  pon(g, cx - rx - 1, cy - 1, 'd');
  ojo(g, cx + 8, cy - 2); ojo(g, cx + 8, cy + 2);
  return g;
}

/** Medusa: cúpula con "falda" y tentáculos. */
function formaMedusa() {
  const g = nueva(19, 24);
  const cx = 9.5;
  elipse(g, cx, 9, 8, 7.5, 'b', (x, y) => y <= 9);
  elipse(g, cx, 7, 4.5, 3.5, 'l', (x, y) => y <= 9);
  for (let x = 2; x <= 16; x++) pon(g, x, 10, (x % 2) ? 'd' : 'b');  // falda ondulada
  const largos = [7, 10, 8, 11, 8, 10, 7];
  largos.forEach((largo, i) => {
    const x = 3 + i * 2;
    for (let k = 0; k < largo; k++) pon(g, x + (k % 4 < 2 ? 0 : 1), 11 + k, k === largo - 1 ? 'a' : 'd');
  });
  pon(g, cx - 2, 8, 'p'); pon(g, cx + 2, 8, 'p');
  return g;
}

/** Calamar: manto en punta con aletas, cabeza con ojo y tentáculos. */
function formaCalamar({ gigante = false }) {
  const g = nueva(gigante ? 36 : 31, gigante ? 17 : 15);
  const cy = Math.floor(g.length / 2);
  const ry = gigante ? 4.4 : 3.6, largo = gigante ? 21 : 17;
  for (let x = 1; x < largo; x++) {
    const r = ry * Math.min(1, x / 7);
    for (let y = 0; y < g.length; y++) if (Math.abs(y + 0.5 - cy) <= r) g[y][x] = y + 0.5 > cy + r * 0.3 ? 'l' : 'b';
  }
  for (let x = 1; x < 8; x++) {                                    // aletas de la cola
    const r = ry * Math.min(1, x / 7), extra = Math.ceil(x / 2) + 1;
    for (let k = 0; k < extra; k++) { pon(g, x, cy - Math.ceil(r) - k, 'd'); pon(g, x, cy + Math.ceil(r) + k - 1, 'd'); }
  }
  elipse(g, largo + 2, cy, 3.4, gigante ? 3.6 : 3.2, 'b');        // cabeza
  const ex = largo + 3;
  pon(g, ex, cy - 1, 'e'); pon(g, ex, cy, 'e'); pon(g, ex + 1, cy - 1, 'p'); pon(g, ex + 1, cy, 'p');
  const x0 = largo + 5;
  [[-2, 5], [-1, 6], [0, 7], [1, 6], [2, 5]].forEach(([dy, len]) => {   // tentáculos
    for (let k = 0; k < len + (gigante ? 3 : 0); k++) pon(g, x0 + k, cy + dy, 'd');
  });
  for (const dy of [-1, 1]) for (let k = 0; k < 10 + (gigante ? 4 : 0); k++) pon(g, x0 + k, cy + dy * 3, k > 7 ? 'a' : 'd'); // los dos largos
  return g;
}

/** Rape / pez linterna: boca llena de dientes y una luz colgando. */
function formaRape() {
  const g = nueva(27, 23);
  const cx = 12, cy = 14;
  elipse(g, cx, cy, 8.5, 6.5, 'b');
  decorar(g, cx, cy, 6.5);
  for (let i = 0; i < 4; i++) for (let k = -1 - i; k <= 1 + i; k++) pon(g, cx - 9 - i, cy + k, 'd'); // cola
  for (let x = Math.round(cx + 3); x <= Math.round(cx + 8); x++) {   // boca con dientes
    pon(g, x, cy + 1, 'p');
    if (x % 2) pon(g, x, cy, 'w'); else pon(g, x, cy + 2, 'w');
  }
  [[2, -7], [3, -8], [4, -9], [5, -9], [6, -8]].forEach(([dx, dy]) => pon(g, cx + dx, cy + dy, 'd')); // la caña
  pon(g, cx + 6, cy - 7, 'a'); pon(g, cx + 7, cy - 7, 'a'); pon(g, cx + 6, cy - 6, 'a'); pon(g, cx + 7, cy - 6, 'a'); // luz
  ojo(g, cx + 3, cy - 3);
  pon(g, cx - 1, cy + 6, 'd'); pon(g, cx, cy + 6, 'd'); pon(g, cx - 1, cy + 7, 'd');
  return g;
}

// --- Dibujos a mano (objetos): se escriben tal cual, sin contorno (se añade solo) ---
const MANUAL = {
  cofre: [
    'llllllllllll',
    'bbbbbbbbbbbb',
    'bddbbbbbbddb',
    'dddddaaddddd',
    'bbbbbaabbbbb',
    'bddbbaabbddb',
    'bbbbbbbbbbbb',
    'bbbbbbbbbbbb',
    'dddddddddddd'
  ],
  bota: [
    '..ddddd.....',
    '..bbbbb.....',
    '..bllbb.....',
    '..bbbbb.....',
    '..bbbbbb....',
    '..bbbbbbbb..',
    '.bbbbbbbbbb.',
    '.bbbbbbbbbbb',
    '.dddddddddd.'
  ],
  lata: [
    '.llllll.',
    'bbbbbbbb',
    'blbbbbbb',
    'aaaaaaaa',
    'aaaaaaaa',
    'blbbbbbb',
    'bbbbbbbb',
    '.dddddd.'
  ]
};

const FORMAS = {
  pez: formaPez, alargado: formaAlargado, fusiforme: formaFusiforme, redondo: formaRedondo,
  plano: formaPlano, medusa: formaMedusa, calamar: formaCalamar, rape: formaRape
};

/** Recorta los bordes vacíos y añade 1 cuadrito de margen para el contorno. */
function recortar(g) {
  let x0 = 99, x1 = -1, y0 = 99, y1 = -1;
  g.forEach((fila, y) => fila.forEach((c, x) => {
    if (c !== '.') { x0 = Math.min(x0, x); x1 = Math.max(x1, x); y0 = Math.min(y0, y); y1 = Math.max(y1, y); }
  }));
  const r = nueva(x1 - x0 + 3, y1 - y0 + 3);
  for (let y = y0; y <= y1; y++) for (let x = x0; x <= x1; x++) r[y - y0 + 1][x - x0 + 1] = g[y][x];
  return r;
}

/** Rodea todo el dibujo con un contorno oscuro de 1 cuadrito. */
function contorno(g) {
  const copia = g.map((f) => [...f]);
  for (let y = 0; y < g.length; y++) for (let x = 0; x < g[0].length; x++) {
    if (g[y][x] !== '.') continue;
    if (lleno(g, x + 1, y) || lleno(g, x - 1, y) || lleno(g, x, y + 1) || lleno(g, x, y - 1)) copia[y][x] = 'o';
  }
  return copia;
}

const cache = new Map();

/**
 * 🤖 CON IA — Devuelve una URL lista para <img src="..."> con el dibujo del pez `id`.
 * (Mismo truco que spriteUrl en sprites.js: SVG → data URL.) Se guarda en caché.
 */
export function pezUrl(id) {
  if (cache.has(id)) return cache.get(id);
  const pez = pezPorId(id);
  const bruto = MANUAL[pez.forma] ? MANUAL[pez.forma].map((f) => [...f]) : FORMAS[pez.forma](pez.opciones);
  const g = contorno(recortar(bruto));
  const colores = { o: CONTORNO, p: CONTORNO, e: '#ffffff', w: '#f4f1e8', ...pez.colores };
  const trazos = {};
  g.forEach((fila, y) => {
    let x = 0;
    while (x < fila.length) {                                      // une cuadritos seguidos del mismo color
      const c = fila[x];
      let fin = x;
      while (fin < fila.length && fila[fin] === c) fin++;
      if (c !== '.') (trazos[c] ||= []).push(`M${x * CELDA} ${y * CELDA}h${(fin - x) * CELDA}v${CELDA}h-${(fin - x) * CELDA}z`);
      x = fin;
    }
  });
  const w = g[0].length * CELDA, h = g.length * CELDA;
  const caminos = Object.entries(trazos).map(([c, d]) => `<path d="${d.join('')}" fill="${colores[c]}"/>`).join('');
  const svg = `<svg xmlns="http://www.w3.org/2000/svg" width="${w}" height="${h}" viewBox="0 0 ${w} ${h}" shape-rendering="crispEdges">${caminos}</svg>`;
  const url = 'data:image/svg+xml;charset=utf-8,' + encodeURIComponent(svg);
  cache.set(id, url);
  return url;
}
