// ============================================================================
// cosmeticos.js  ·  Catálogo de la tienda y dibujo de sus accesorios
// ----------------------------------------------------------------------------
// 👤 A MANO → catálogo (nombre, hueco, precio) y la función capas().
// 🤖 CON IA → los gráficos: colores y rectángulos de cada `dibujo`.
//
// `hueco` es la zona donde se lleva (solo uno por hueco). `dibujo` = lista de
// [color, x, y, ancho, alto] sobre el lienzo de la rana (99 x 96).
// ============================================================================

const NEGRO = '#232A26';
const ROJO = '#e0525c';
const ORO = '#ffd54a';
const AZUL = '#5c9cff';
const BLANCO = '#f2f2ee';
const MARRON = '#6b4226';
const MORADO = '#5d5a86'; // la chistera: en negro no se veía sobre el fondo oscuro

export const LOGROS = [
  { id: 'pajarita', nombre: 'Pajarita', hueco: 'cuello', precio: 30,
    dibujo: [[ROJO, 36, 57, 9, 12], [ROJO, 54, 57, 9, 12], [NEGRO, 45, 60, 9, 6]] },
  { id: 'gorra', nombre: 'Gorra', hueco: 'gorro', precio: 50,
    dibujo: [[AZUL, 30, -9, 39, 6], [AZUL, 24, -3, 51, 12], [BLANCO, 45, 0, 9, 6], [NEGRO, 24, 9, 69, 3]] },
  { id: 'gafas', nombre: 'Gafas redondas', hueco: 'gafas', precio: 60,
    dibujo: [
      [ORO, 12, 6, 21, 3], [ORO, 12, 24, 21, 3], [ORO, 9, 9, 3, 15], [ORO, 33, 9, 3, 15],
      [ORO, 66, 6, 21, 3], [ORO, 66, 24, 21, 3], [ORO, 63, 9, 3, 15], [ORO, 87, 9, 3, 15],
      [ORO, 36, 15, 27, 3]
    ] },
  { id: 'bigote', nombre: 'Bigote', hueco: 'bigote', precio: 80,
    dibujo: [[MARRON, 36, 33, 27, 6], [MARRON, 30, 36, 15, 6], [MARRON, 54, 36, 15, 6], [MARRON, 27, 33, 3, 6], [MARRON, 69, 33, 3, 6]] },
  { id: 'chaplin', nombre: 'Bigote Chaplin', hueco: 'bigote', precio: 90,
    dibujo: [[NEGRO, 42, 30, 15, 9]] },
  { id: 'barba', nombre: 'Barba', hueco: 'barba', precio: 100,
    dibujo: [[MARRON, 24, 45, 9, 9], [MARRON, 66, 45, 9, 9], [MARRON, 27, 51, 45, 9], [MARRON, 33, 60, 33, 9], [MARRON, 42, 69, 15, 6]] },
  { id: 'sol', nombre: 'Gafas de sol', hueco: 'gafas', precio: 120,
    dibujo: [[NEGRO, 9, 9, 27, 15], [NEGRO, 63, 9, 27, 15], [NEGRO, 36, 12, 27, 3], [BLANCO, 15, 12, 6, 3], [BLANCO, 69, 12, 6, 3]] },
  { id: 'chistera', nombre: 'Chistera', hueco: 'gorro', precio: 200,
    dibujo: [[MORADO, 33, -27, 33, 33], [ROJO, 33, -6, 33, 6], [MORADO, 21, 6, 57, 6]] },
  { id: 'barba-sabia', nombre: 'Barba blanca', hueco: 'barba', precio: 300,
    dibujo: [[BLANCO, 24, 45, 9, 12], [BLANCO, 66, 45, 9, 12], [BLANCO, 27, 51, 45, 12], [BLANCO, 33, 63, 33, 12], [BLANCO, 39, 75, 21, 9], [BLANCO, 45, 84, 9, 6]] },
  { id: 'corona', nombre: 'Corona', hueco: 'gorro', precio: 500,
    dibujo: [[ORO, 30, -3, 39, 15], [ORO, 30, -15, 6, 12], [ORO, 46.5, -18, 6, 15], [ORO, 63, -15, 6, 12], [ROJO, 46.5, 3, 6, 6], [AZUL, 36, 3, 3, 6], [AZUL, 60, 3, 3, 6]] }
];

// Orden de pintado: lo último queda por encima
const HUECOS = ['barba', 'cuello', 'bigote', 'gafas', 'gorro'];

/**
 * 👤 A MANO (medio) — Devuelve el SVG (rectángulos) de los cosméticos puestos: { hueco: idLogro }.
 * `desfase` = { hueco: px } para bajar cada hueco según la cara de la mascota.
 */
export function capas(puesto, desfase = {}) {
  return HUECOS.map((hueco) => {
    const logro = LOGROS.find((l) => l.id === puesto[hueco]);
    if (!logro) return '';
    const dy = desfase[hueco] || 0;
    return logro.dibujo
      .map(([color, x, y, w, h]) => `<rect x="${x}" y="${y + dy}" width="${w}" height="${h}" fill="${color}"/>`)
      .join('');
  }).join('');
}
