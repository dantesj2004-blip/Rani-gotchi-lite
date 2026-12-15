// ============================================================================
// engine.js  ·  EL CEREBRO DEL JUEGO (no toca el HTML, solo cambia `estado`)
// ----------------------------------------------------------------------------
// 👤 A MANO → todo el archivo: son las reglas del juego.
// Si algo puede salir mal, la función devuelve un texto con el motivo
// ('' = todo bien) y la pantalla (ui.js / app.js) lo enseña.
// ============================================================================
import { estado, crearRana } from './state.js';
import {
  MIN, HORA, HORAS_SIN_COMER_MUERTE, DURACION_SUENO_MIN, COSTE_REVIVIR, MONEDAS_INICIALES,
  RITMO, COMIDAS, MONEDAS_POR_LIMPIAR,
  MONEDAS_POR_GANAR_PPT, PPT_COSTE_ENERGIA, PPT_FELICIDAD, MAX_LETRAS_NOMBRE,
  SUCIEDAD_MINIMA_PREMIO, MINUTOS_PARA_RENOMBRAR, MAX_MASCOTAS,
  CUBO_MAX, RAREZAS, ZONAS, PESCA_HAMBRE_MINIMA
} from './config.js';
import { LOGROS } from './cosmeticos.js';
import { pezPorId, valorDe, saciaDe } from './peces.js';

/** 👤 A MANO (fácil) — Mantiene un valor entre 0 y 100. */
function limitar(valor) {
  return Math.max(0, Math.min(100, valor));
}

/** 👤 A MANO (fácil) — ¿Hay una rana viva que pueda hacer cosas? (no está muerta ni dormida) */
export function puedeActuar() {
  const r = estado.rana;
  return r !== null && !r.muerta && r.durmiendoHasta === null;
}

// ============================================================================
// 1. NOMBRES Y ADOPCIÓN
// ============================================================================

/**
 * 👤 A MANO (fácil) — Comprueba si un nombre vale. Devuelve el motivo del
 * error, o '' si es válido. Reglas:
 *   - no puede estar vacío (ni solo espacios)
 *   - máximo MAX_LETRAS_NOMBRE letras
 *   - no puede llamarse igual que otra de tus mascotas (da igual mayúsculas
 *     o minúsculas), tampoco que la muerta que vas a sustituir.
 */
export function validarNombre(nombre) {
  const limpio = nombre.trim();
  if (limpio === '') return 'Escribe un nombre.';
  if (limpio.length > MAX_LETRAS_NOMBRE) return `Máximo ${MAX_LETRAS_NOMBRE} letras.`;
  const repetida = estado.mascotas.find((m) => m.nombre.toLowerCase() === limpio.toLowerCase());
  if (repetida) return `No puede llamarse igual que ${repetida.nombre}.`;
  return '';
}

/** 👤 A MANO (fácil) — ¿Queda alguna mascota viva? */
export function hayVivas() {
  return estado.mascotas.some((m) => !m.muerta);
}

/**
 * 👤 A MANO (medio) — Adopta una mascota nueva y la deja seleccionada. Reglas:
 *   - Se pueden tener hasta MAX_MASCOTAS a la vez.
 *   - Si la seleccionada está muerta, la nueva la sustituye (sigue en el registro).
 *   - Si no queda ninguna viva, es empezar "de 0": las monedas vuelven a MONEDAS_INICIALES.
 *     Si quedan otras vivas, las monedas se conservan (son de todas).
 *   - El registro de muertas (cementerio) NO se borra.
 */
export function adoptar(nombre, color, especie) {
  const sustituye = estado.rana && estado.rana.muerta;
  if (!sustituye && estado.mascotas.length >= MAX_MASCOTAS) return `Máximo ${MAX_MASCOTAS} mascotas a la vez.`;
  const error = validarNombre(nombre);
  if (error) return error;
  if (!hayVivas()) estado.monedas = MONEDAS_INICIALES;
  if (sustituye) estado.mascotas = estado.mascotas.filter((m) => m !== estado.rana);
  estado.rana = crearRana(nombre.trim(), color, especie);
  estado.mascotas.push(estado.rana);
  return '';
}

/** 👤 A MANO (fácil) — Selecciona la mascota con ese id: pasa a ser la que se ve. */
export function elegirMascota(id) {
  const m = estado.mascotas.find((x) => x.id === id);
  if (m) estado.rana = m;
}

/**
 * 👤 A MANO (fácil) — ¿Aún se puede cambiar el nombre? Solo durante los primeros
 * MINUTOS_PARA_RENOMBRAR minutos desde que se adoptó (rana.nacio).
 */
export function puedeRenombrar() {
  const r = estado.rana;
  return r !== null && Date.now() - r.nacio < MINUTOS_PARA_RENOMBRAR * MIN;
}

/**
 * 👤 A MANO (fácil) — Cambia el nombre de la rana viva.
 * Si ya no se puede (puedeRenombrar), devuelve el motivo.
 * (Aquí el nombre sí puede repetirse con el de una rana muerta antigua.)
 */
export function renombrar(nombre) {
  if (!puedeRenombrar()) return `Solo se puede cambiar el nombre los primeros ${MINUTOS_PARA_RENOMBRAR} minutos.`;
  const limpio = nombre.trim();
  if (limpio === '') return 'Escribe un nombre.';
  if (limpio.length > MAX_LETRAS_NOMBRE) return `Máximo ${MAX_LETRAS_NOMBRE} letras.`;
  const repetida = estado.mascotas.find((m) => m !== estado.rana && m.nombre.toLowerCase() === limpio.toLowerCase());
  if (repetida) return `Ya tienes una mascota llamada ${repetida.nombre}.`;
  estado.rana.nombre = limpio;
  return '';
}

// ============================================================================
// 2. ACCIONES DEL JUGADOR
// ============================================================================

/** 👤 A MANO (fácil) — Acariciar: +0.5 de felicidad. Devuelve true si se pudo. */
export function acariciar() {
  if (!puedeActuar()) return false;
  estado.rana.stats.felicidad = limitar(estado.rana.stats.felicidad + 0.5);
  return true;
}

/**
 * 👤 A MANO (medio) — Dar de comer. `idComida` es 'mosca', 'manzana'...
 *   1. Busca la comida en COMIDAS.
 *   2. Si no llegan las monedas para su `precio`, no come. Si llegan, se cobran.
 *      Y baja el hambre `sacia` puntos (con limitar).
 *   3. ¡IMPORTANTE! Apunta rana.ultimaComida = Date.now() → reinicia la cuenta de las 24 h.
 *   4. Suma 1 a rana.comidas.
 * Devuelve un texto para enseñar al jugador.
 */
export function alimentar(idComida) {
  if (!puedeActuar()) return 'Ahora no puede comer.';
  const comida = COMIDAS.find((c) => c.id === idComida);
  if (!comida) return 'Esa comida no existe.';

  if (estado.monedas < comida.precio) return `Te faltan ${comida.precio - estado.monedas} monedas.`;

  const r = estado.rana;
  estado.monedas -= comida.precio;
  r.stats.hambre = limitar(r.stats.hambre - comida.sacia);
  r.ultimaComida = Date.now();
  r.comidas += 1;
  return `¡Ñam! -${comida.precio} monedas.`;
}

/**
 * 👤 A MANO (fácil) — Limpiar: suciedad a 0. Solo si estaba sucia de verdad
 * (SUCIEDAD_MINIMA_PREMIO) da +5 de felicidad y monedas; si no, se podrían
 * conseguir monedas infinitas pulsando "Limpiar" sin parar.
 * Devuelve un texto para enseñar al jugador ('' si ahora no puede limpiarse).
 */
export function limpiar() {
  if (!puedeActuar()) return '';
  const r = estado.rana;
  const suciedadAntes = r.stats.suciedad;
  r.stats.suciedad = 0;
  if (suciedadAntes < SUCIEDAD_MINIMA_PREMIO) return 'Ya estaba limpia, no hay monedas.';
  r.stats.felicidad = limitar(r.stats.felicidad + 5);
  estado.monedas += MONEDAS_POR_LIMPIAR;
  return `¡Qué limpia! +${MONEDAS_POR_LIMPIAR} monedas.`;
}

/**
 * 👤 A MANO (medio) — Dormir. Guarda en durmiendoHasta el momento en que
 * despertará: ahora + DURACION_SUENO_MIN minutos (usa MIN de config.js).
 * Mientras duerme no puede hacer nada más (ver puedeActuar).
 */
export function dormir() {
  if (!puedeActuar()) return false;
  estado.rana.durmiendoHasta = Date.now() + DURACION_SUENO_MIN * MIN;
  return true;
}

/** 👤 A MANO (fácil) — Despertar (a mano con el botón, o sola cuando pasan los 10 min). */
export function despertar() {
  if (estado.rana) estado.rana.durmiendoHasta = null;
}

// ============================================================================
// 3. PIEDRA, PAPEL O TIJERA (la lógica de ganar/perder está en ppt.js)
// ============================================================================

/**
 * 👤 A MANO (medio) — Aplica el resultado de una ronda. `resultado` es
 * 'gana', 'empata' o 'pierde' (desde el punto de vista del JUGADOR).
 *   - Cada ronda gasta PPT_COSTE_ENERGIA de energía.
 *   - Suma felicidad según PPT_FELICIDAD[resultado].
 *   - Si gana el jugador: +MONEDAS_POR_GANAR_PPT monedas.
 *   - Actualiza el marcador rana.ppt (ganadas / empatadas / perdidas).
 */
export function aplicarResultadoPPT(resultado) {
  const r = estado.rana;
  r.stats.energia = limitar(r.stats.energia - PPT_COSTE_ENERGIA);
  r.stats.felicidad = limitar(r.stats.felicidad + PPT_FELICIDAD[resultado]);
  if (resultado === 'gana') {
    estado.monedas += MONEDAS_POR_GANAR_PPT;
    r.ppt.ganadas += 1;
  } else if (resultado === 'empata') {
    r.ppt.empatadas += 1;
  } else {
    r.ppt.perdidas += 1;
  }
}

// ============================================================================
// 3a. PESCA (solo el PELÍCANO; el minijuego está en pesca.js y los peces en peces.js)
// Un pez capturado se guarda como { id, cm }: su especie y lo que mide.
// ============================================================================

/** 👤 A MANO (fácil) — ¿La mascota seleccionada es un pelícano que puede pescar ahora? */
export function puedePescar() {
  return puedeActuar() && estado.rana.especie === 'pelicano';
}

/** 👤 A MANO (fácil) — El cubo del pelícano (las partidas antiguas no lo tienen: se crea vacío). */
export function cuboDe(r = estado.rana) {
  if (!r.cubo) r.cubo = [];
  return r.cubo;
}

/** 👤 A MANO (fácil) — Energía que cuesta lanzar la caña en una zona ('orilla', 'mar', 'abismo'). */
export function costePesca(idZona) {
  return ZONAS.find((z) => z.id === idZona).energia;
}

/** 👤 A MANO (fácil) — Gasta energía (o la devuelve con un número negativo). */
export function gastarEnergia(cantidad) {
  const r = estado.rana;
  r.stats.energia = limitar(r.stats.energia - cantidad);
}

/**
 * 👤 A MANO (medio) — Apunta una captura en el diario y alegra al pelícano
 * según la rareza (RAREZAS[...].felicidad en config.js).
 * Devuelve { nuevo, record }: ¿primera vez que se pesca esta especie? ¿es el más grande hasta ahora?
 */
export function registrarCaptura(item) {
  const pez = pezPorId(item.id);
  const ficha = estado.diarioPesca[item.id] || (estado.diarioPesca[item.id] = { n: 0, mayor: 0 });
  const nuevo = ficha.n === 0;
  const record = !nuevo && item.cm > ficha.mayor;
  ficha.n += 1;
  ficha.mayor = Math.max(ficha.mayor, item.cm);
  const r = estado.rana;
  r.stats.felicidad = limitar(r.stats.felicidad + RAREZAS[pez.rareza].felicidad);
  return { nuevo, record };
}

/** 👤 A MANO (fácil) — Mete un pez en el cubo. Devuelve el error ('' = todo bien). */
export function guardarPez(item) {
  const cubo = cuboDe();
  if (cubo.length >= CUBO_MAX) return `El cubo está lleno (${CUBO_MAX} peces).`;
  cubo.push(item);
  return '';
}

/** 👤 A MANO (fácil) — Saca del cubo el pez que está en esa posición. */
export function sacarDelCubo(posicion) {
  return cuboDe().splice(posicion, 1)[0];
}

/**
 * 👤 A MANO (medio) — El pelícano se come un pez. Funciona igual que alimentar():
 *   - baja el hambre `saciaDe(item)` puntos
 *   - ¡reinicia ultimaComida! → la cuenta de las 24 h empieza de nuevo (pescar también da de comer)
 *   - suma 1 a rana.comidas
 * No se puede si el pez no es comestible (globo, medusa, basura...) o si no tiene hambre.
 * Devuelve el error ('' = todo bien).
 */
export function comerPez(item) {
  if (!puedeActuar()) return 'Ahora no puede comer.';
  const sacia = saciaDe(item);
  if (sacia === 0) return `${pezPorId(item.id).nombre}: ¡eso no se come!`;
  const r = estado.rana;
  if (r.stats.hambre < PESCA_HAMBRE_MINIMA) return `${r.nombre} no tiene hambre ahora.`;
  r.stats.hambre = limitar(r.stats.hambre - sacia);
  r.ultimaComida = Date.now();
  r.comidas += 1;
  return '';
}

/** 👤 A MANO (fácil) — Vende un pez por monedas. Devuelve cuántas monedas ha dado. */
export function venderPez(item) {
  const monedas = valorDe(item);
  estado.monedas += monedas;
  return monedas;
}

// ============================================================================
// 3b. TIENDA (el catálogo está en cosmeticos.js)
// ============================================================================

/** 👤 A MANO (medio) — Compra un accesorio con monedas y se lo pone. '' = todo bien. */
export function comprarLogro(id) {
  const logro = LOGROS.find((l) => l.id === id);
  if (!logro) return 'Ese artículo no existe.';
  if (estado.logros.includes(id)) return 'Ya tienes ese artículo.';
  if (estado.monedas < logro.precio) return `Te faltan ${logro.precio - estado.monedas} monedas.`;
  estado.monedas -= logro.precio;
  estado.logros.push(id);
  estado.puesto[logro.hueco] = id;
  return '';
}

/** 👤 A MANO (fácil) — Pone o quita un cosmético ya desbloqueado (solo uno por hueco). */
export function alternarCosmetico(id) {
  const logro = LOGROS.find((l) => l.id === id);
  if (!logro || !estado.logros.includes(id)) return;
  estado.puesto[logro.hueco] = estado.puesto[logro.hueco] === id ? null : id;
}

// ============================================================================
// 4. MUERTE Y RESURRECCIÓN
// ============================================================================

/**
 * 👤 A MANO (medio) — ¡LA REGLA MÁS IMPORTANTE DEL JUEGO!
 * Si han pasado HORAS_SIN_COMER_MUERTE horas (24) desde rana.ultimaComida,
 * la rana muere. Devuelve true si ha muerto.
 * Ojo con las unidades: Date.now() está en milisegundos y HORA (config.js)
 * son los milisegundos de una hora.
 * Pista: la muerte ocurrió en ultimaComida + 24 h (aunque la app estuviera
 * cerrada), no "ahora". Pasa ese momento a morir().
 */
export function comprobarMuerte(ahora) {
  const r = estado.rana;
  const limite = HORAS_SIN_COMER_MUERTE * HORA;
  if (ahora - r.ultimaComida >= limite) {
    morir(r.ultimaComida + limite);
    return true;
  }
  return false;
}

/**
 * 👤 A MANO (medio) — Marca la rana como muerta y la apunta en el registro.
 *   - rana.muerta = true, rana.muertaEn = cuando, y ya no duerme.
 *   - Añade una COPIA con los datos resumidos a estado.cementerio:
 *     { id, nombre, color, nacio, muertaEn, comidas, revivida: false }
 *   (el campo `revivida` sirve por si luego la reviven)
 */
function morir(cuando) {
  const r = estado.rana;
  if (r.muerta) return; // por si se llama dos veces
  r.muerta = true;
  r.muertaEn = cuando;
  r.durmiendoHasta = null;
  estado.cementerio.push({
    id: r.id,
    nombre: r.nombre,
    especie: r.especie,
    color: r.color,
    nacio: r.nacio,
    muertaEn: cuando,
    comidas: r.comidas,
    revivida: false
  });
}

/**
 * 👤 A MANO (medio) — Revivir a la rana muerta pagando COSTE_REVIVIR monedas.
 *   - Si no hay rana muerta → error. Si faltan monedas → error con cuántas faltan.
 *   - Resta las monedas, rana.muerta = false, rana.muertaEn = null.
 *   - ¡Hay que reiniciar rana.ultimaComida y rana.ultimoTick a ahora! Si no,
 *     moriría otra vez al instante.
 *   - Deja los medidores a medias (hambre 50, felicidad 50, energía 100, suciedad 0).
 *   - Marca `revivida = true` en su ficha del cementerio (búscala por id).
 * Devuelve '' si todo fue bien o el texto del error.
 */
export function revivir() {
  const r = estado.rana;
  if (!r || !r.muerta) return 'No hay ninguna rana muerta.';
  if (estado.monedas < COSTE_REVIVIR) {
    return `Te faltan ${COSTE_REVIVIR - estado.monedas} monedas.`;
  }
  const ahora = Date.now();
  estado.monedas -= COSTE_REVIVIR;
  r.muerta = false;
  r.muertaEn = null;
  r.ultimaComida = ahora;
  r.ultimoTick = ahora;
  r.stats = { hambre: 50, felicidad: 50, energia: 100, suciedad: 0 };
  const ficha = estado.cementerio.find((f) => f.id === r.id);
  if (ficha) ficha.revivida = true;
  return '';
}

// ============================================================================
// 5. EL RELOJ DEL JUEGO (se llama cada segundo)
// ============================================================================

/**
 * 👤 A MANO (difícil) — Hace pasar el tiempo: sube el hambre y la suciedad, baja la
 * energía y la felicidad, gestiona el sueño y comprueba la muerte.
 * Calcula cuántos minutos pasaron desde el último tick, así que también
 * funciona si la app estuvo cerrada o el ordenador dormido.
 * (Es una aproximación sencilla: aplica el ritmo de golpe en vez de minuto a minuto.)
 */
export function avanzar() {
  const r = estado.rana;
  if (!r || r.muerta) return;
  const ahora = Date.now();

  if (comprobarMuerte(ahora)) return;

  const minutos = (ahora - r.ultimoTick) / MIN;
  r.ultimoTick = ahora;
  if (minutos <= 0) return; // el reloj del sistema se movió hacia atrás

  const s = r.stats;
  if (r.durmiendoHasta !== null) {
    s.energia = limitar(s.energia + RITMO.energiaSueno * minutos);
    s.hambre = limitar(s.hambre + RITMO.hambreSueno * minutos);
    s.suciedad = limitar(s.suciedad + RITMO.suciedadSueno * minutos);
    if (ahora >= r.durmiendoHasta) despertar();
    return;
  }

  s.hambre = limitar(s.hambre + RITMO.hambre * minutos);
  s.suciedad = limitar(s.suciedad + RITMO.suciedad * minutos);
  s.energia = limitar(s.energia + RITMO.energia * minutos);
  let perdida = -RITMO.felicidad;            // pérdida base de felicidad por minuto
  if (s.hambre > 70) perdida += 0.08;        // con hambre se pone triste más rápido
  if (s.suciedad > 70) perdida += 0.08;      // sucia también
  if (s.energia < 20) perdida += 0.05;       // y cansada
  s.felicidad = limitar(s.felicidad - perdida * minutos);
}

/**
 * 👤 A MANO (medio) — Hace pasar el tiempo para TODAS las mascotas, no solo la que
 * se ve. Truco: selecciona cada una un momento, llama a avanzar() y vuelve a dejar
 * la que estaba. Devuelve los nombres de las que han muerto en este paso.
 */
export function avanzarTodas() {
  const seleccionada = estado.rana;
  const muertas = [];
  for (const m of estado.mascotas) {
    const estabaViva = !m.muerta;
    estado.rana = m;
    avanzar();
    if (estabaViva && m.muerta) muertas.push(m.nombre);
  }
  estado.rana = seleccionada;
  return muertas;
}

// ============================================================================
// 6. DATOS DERIVADOS PARA LA PANTALLA
// ============================================================================

/** 👤 A MANO (fácil) — Estado de ánimo en una palabra, según los medidores (por defecto, de la seleccionada). */
export function animo(r = estado.rana) {
  if (r.muerta) return 'Muerta';
  if (r.durmiendoHasta !== null) return 'Durmiendo';
  if (r.stats.hambre >= 80) return 'Hambrienta';
  if (r.stats.suciedad >= 80) return 'Sucia';
  if (r.stats.energia <= 15) return 'Cansada';
  return r.stats.felicidad >= 60 ? 'Contenta' : 'Normal';
}

/** 👤 A MANO (fácil) — Milisegundos que le quedan antes de morir de hambre (0 si ya pasó). */
export function msHastaMorir() {
  const r = estado.rana;
  const limite = HORAS_SIN_COMER_MUERTE * HORA;
  return Math.max(0, r.ultimaComida + limite - Date.now());
}
