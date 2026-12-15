// ============================================================================
// color.js  ·  3 funciones pequeñas con matemáticas de colores
// ----------------------------------------------------------------------------
// 👤 A MANO (fácil-medio) → todo el archivo.
// El jugador elige UN color [r, g, b] y la rana necesita 4 tonos de ese color
// (sombra, principal, luz y brillo). Aquí se calculan.
// ============================================================================

/**
 * 👤 A MANO (medio) — Mezcla dos colores.
 *  cantidad = 0  → devuelve `a`
 *  cantidad = 1  → devuelve `b`
 *  cantidad = 0.5 → punto medio
 * Pista: para cada canal, resultado = a + (b - a) * cantidad. Redondea con Math.round.
 */
export function mezclar(a, b, cantidad) {
  return [
    Math.round(a[0] + (b[0] - a[0]) * cantidad),
    Math.round(a[1] + (b[1] - a[1]) * cantidad),
    Math.round(a[2] + (b[2] - a[2]) * cantidad)
  ];
}

/**
 * 👤 A MANO (fácil) — Convierte [r, g, b] en texto "#rrggbb".
 * Pista: numero.toString(16) da el número en hexadecimal; con padStart(2, '0')
 * te aseguras de que siempre tenga 2 cifras (el 5 sería "5" y debe ser "05").
 */
export function aHex(rgb) {
  return '#' + rgb.map((n) => n.toString(16).padStart(2, '0')).join('');
}

/**
 * 👤 A MANO (fácil) — Calcula los 4 tonos de la rana a partir del color elegido.
 *   oscuro    = el color mezclado con negro
 *   principal = el color tal cual
 *   claro     = el color mezclado con blanco (un poco)
 *   muyClaro  = el color mezclado con blanco (bastante)
 * Los números 0.45, 0.25 y 0.55 son a ojo: probad otros si no os gusta.
 */
export function tonos(rgb) {
  const NEGRO = [0, 0, 0];
  const BLANCO = [255, 255, 255];
  return {
    oscuro: aHex(mezclar(rgb, NEGRO, 0.45)),
    principal: aHex(rgb),
    claro: aHex(mezclar(rgb, BLANCO, 0.25)),
    muyClaro: aHex(mezclar(rgb, BLANCO, 0.55))
  };
}
