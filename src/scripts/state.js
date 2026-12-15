// ============================================================================
// state.js  ·  La forma de los datos del juego
// ----------------------------------------------------------------------------
// 👤 A MANO (fácil) → todo el archivo.
// TODO el estado vive en UN objeto `estado` que se guarda como JSON:
//   { mascotas, rana, monedas, cementerio, logros, puesto, diarioPesca }
// ============================================================================
import { MONEDAS_INICIALES } from './config.js';

export const estado = {
  mascotas: [],             // todas las mascotas (vivas o muertas sin sustituir)
  rana: null,               // la mascota SELECCIONADA (una de `mascotas`): la única que se ve
  monedas: 0,
  cementerio: [],
  logros: [],               // ids de logros comprados (se conservan al empezar de 0)
  puesto: {},               // cosmético puesto en cada hueco: { gorro: 'corona', ... }
  diarioPesca: {}           // peces descubiertos (de cualquier pelícano): { sardina: { n: 3, mayor: 21 }, ... }
};

/**
 * 👤 A MANO (fácil) — Crea una rana nueva con todo en perfecto estado.
 * `color` es [r, g, b]. Los tiempos se guardan como número (Date.now()).
 */
export function crearRana(nombre, color, especie = 'rana') {
  const ahora = Date.now();
  return {
    id: ahora,                // identificador único (sirve para encontrarla en el registro)
    nombre: nombre,
    especie: especie,         // 'rana' | 'cangrejo' | 'pelicano'
    color: color,
    nacio: ahora,
    ultimaComida: ahora,      // clave para la regla de las 24 horas
    ultimoTick: ahora,        // última vez que se actualizaron los medidores
    stats: { hambre: 0, felicidad: 100, energia: 100, suciedad: 0 },
    durmiendoHasta: null,     // null = despierta; si no, momento en el que despierta
    muerta: false,
    muertaEn: null,
    comidas: 0,               // contador para el registro
    ppt: { ganadas: 0, empatadas: 0, perdidas: 0 },
    cubo: []                  // peces guardados para luego (solo los usa el pelícano): [{ id, cm }, ...]
  };
}

/** 👤 A MANO (fácil) — Sustituye el contenido de `estado` con una partida cargada del disco. */
export function cargarEstado(datos) {
  // Las partidas antiguas solo tienen `rana`. En las nuevas, `rana` solo sirve
  // para saber cuál estaba seleccionada (por su id).
  estado.mascotas = datos.mascotas || (datos.rana ? [datos.rana] : []);
  const elegida = datos.rana ? datos.rana.id : null;
  estado.rana = estado.mascotas.find((m) => m.id === elegida) || estado.mascotas[0] || null;
  estado.monedas = datos.monedas ?? MONEDAS_INICIALES;
  estado.cementerio = datos.cementerio || [];
  estado.logros = datos.logros || [];   // las partidas antiguas no tienen logros
  estado.puesto = datos.puesto || {};
  estado.diarioPesca = datos.diarioPesca || {};   // las partidas antiguas no tienen diario de pesca
}

/** 👤 A MANO (fácil) — Días completos que ha vivido la rana (si está muerta, hasta su muerte). */
export function diasVividos(rana) {
  const fin = rana.muerta ? rana.muertaEn : Date.now();
  return Math.floor((fin - rana.nacio) / (24 * 60 * 60 * 1000));
}
