// ============================================================================
// ui.js  ·  Pintar el estado en la pantalla
// ----------------------------------------------------------------------------
// 👤 A MANO → todo el archivo: la lógica que actualiza el DOM.
// El aspecto (🤖 CON IA) está en index.html y estilos.css.
// ============================================================================
import { estado, diasVividos } from './state.js';
import { spriteUrl } from './sprites.js';
import { animo, puedeActuar, puedeRenombrar, msHastaMorir } from './engine.js';
import { HORA, MIN, COSTE_REVIVIR, COMIDAS } from './config.js';

export const $ = (selector) => document.querySelector(selector);

// ---------------------------------------------------------------------------
// Pantallas superpuestas (adopcion, muerte, comida, ppt, registro)
// ---------------------------------------------------------------------------
let pantallaActual = null; // null = se ve la pantalla principal

/** 👤 A MANO (fácil) */
export function mostrar(nombre) {
  pantallaActual = nombre;
  document.querySelectorAll('.pantalla').forEach((p) => {
    p.hidden = p.dataset.pantalla !== nombre;
  });
}

/** 👤 A MANO (fácil) */
export function cerrarPantalla() {
  mostrar(null);
}

/** 👤 A MANO (fácil) */
export function pantalla() {
  return pantallaActual;
}

// ---------------------------------------------------------------------------
// Mensajes cortos ("¡Ñam! +3 monedas")
// ---------------------------------------------------------------------------
let temporizadorMensaje = null;
/** 👤 A MANO (fácil) */
export function mensaje(texto) {
  $('#mensaje').textContent = texto;
  clearTimeout(temporizadorMensaje);
  temporizadorMensaje = setTimeout(() => { $('#mensaje').textContent = ''; }, 2500);
}

// ---------------------------------------------------------------------------
// Animación temporal de la rana (feliz / comiendo) y vuelta al reposo
// ---------------------------------------------------------------------------
let spriteTemporal = null;
let temporizadorSprite = null;
/** 👤 A MANO (medio) */
export function animar(nombreSprite, ms) {
  spriteTemporal = nombreSprite;
  clearTimeout(temporizadorSprite);
  temporizadorSprite = setTimeout(() => { spriteTemporal = null; render(); }, ms);
  render();
}

// ---------------------------------------------------------------------------
// Utilidades de formato
// ---------------------------------------------------------------------------

/**
 * 👤 A MANO (fácil) — Convierte milisegundos en un texto corto.
 *   ejemplo: 5 h 20 min → "5 h 20 min";  40 min → "40 min"
 * Pista: horas = Math.floor(ms / HORA); minutos = Math.floor((ms % HORA) / MIN)
 */
export function formatearTiempo(ms) {
  const horas = Math.floor(ms / HORA);
  const minutos = Math.floor((ms % HORA) / MIN);
  return horas > 0 ? `${horas} h ${minutos} min` : `${minutos} min`;
}

/** 👤 A MANO (fácil) — mm:ss para la cuenta atrás del sueño */
function mmss(ms) {
  const total = Math.max(0, Math.ceil(ms / 1000));
  return `${String(Math.floor(total / 60)).padStart(2, '0')}:${String(total % 60).padStart(2, '0')}`;
}

/** 👤 A MANO (fácil) */
export function fechaCorta(ts) {
  return new Date(ts).toLocaleString('es-ES', { day: 'numeric', month: 'short', hour: '2-digit', minute: '2-digit' });
}

// ---------------------------------------------------------------------------
// render(): lo pinta todo
// ---------------------------------------------------------------------------
let ultimoSprite = '';

/** 👤 A MANO (medio) */
export function render() {
  $('#monedas').textContent = estado.monedas.toLocaleString('de-DE');
  const r = estado.rana;
  if (!r) return;

  // --- Cabecera ---
  const nombreEl = $('#nombre');
  if (nombreEl.textContent !== r.nombre) nombreEl.textContent = r.nombre;
  const dias = diasVividos(r);
  $('#chip-dias').textContent = dias === 1 ? '1 día' : `${dias} días`;
  $('#chip-animo').textContent = animo();

  // --- Cambio de nombre: el lápiz desaparece pasado el plazo ---
  const renombrable = puedeRenombrar();
  if (!renombrable) {
    $('#form-renombrar').hidden = true;
    $('#btn-mascotas').hidden = false;
  }
  $('#btn-renombrar').hidden = !renombrable || !$('#form-renombrar').hidden;

  // --- Barras (👤 A MANO fácil: ancho = valor %) ---
  for (const stat of Object.keys(r.stats)) {
    const valor = Math.round(r.stats[stat]);
    // puede haber varias barras del mismo medidor (la energía también sale al jugar)
    document.querySelectorAll(`.barra[data-stat="${stat}"]`).forEach((barra) => {
      barra.querySelector('.barra__valor').textContent = `${valor}%`;
      barra.querySelector('.barra__relleno').style.setProperty('--valor', `${valor}%`);
    });
  }

  // --- Dibujo de la rana ---
  const durmiendo = r.durmiendoHasta !== null;
  let sprite = 'idle';
  if (r.muerta || durmiendo) sprite = 'dormida';
  else if (spriteTemporal) sprite = spriteTemporal;
  const clave = sprite + r.especie + r.color.join(',') + JSON.stringify(estado.puesto);
  if (clave !== ultimoSprite) {            // solo se cambia la imagen si hace falta (evita parpadeos)
    ultimoSprite = clave;
    $('#rana').src = spriteUrl(sprite, r.color, estado.puesto, r.especie);
  }
  $('#btn-rana').classList.toggle('is-feliz', sprite === 'feliz');
  $('#btn-rana').classList.toggle('is-muerta', r.muerta);

  // --- Zzz con cuenta atrás ---
  const zzz = $('#globo-zzz');
  zzz.hidden = !durmiendo;
  if (durmiendo) zzz.textContent = `Zzz ${mmss(r.durmiendoHasta - Date.now())}`;

  // --- Aviso: cuánto le queda antes de morir de hambre ---
  const aviso = $('#aviso');
  if (r.muerta) {
    aviso.textContent = '';
  } else {
    const ms = msHastaMorir();
    aviso.textContent = `Debe comer en ${formatearTiempo(ms)} o morirá`;
    aviso.classList.toggle('is-aviso', ms < 6 * HORA && ms >= 2 * HORA);
    aviso.classList.toggle('is-peligro', ms < 2 * HORA);
  }

  // --- Botones ---
  const libre = puedeActuar();
  document.querySelectorAll('.btn-accion').forEach((b) => {
    const a = b.dataset.accion;
    if (a === 'registro') b.disabled = false;
    else if (a === 'dormir' || a === 'logros') b.disabled = r.muerta;   // dormida: sirve para "Despertar"
    else b.disabled = !libre;
  });
  $('#txt-dormir').textContent = durmiendo ? 'Despertar' : 'Dormir';
  // El pelícano no juega a piedra-papel-tijera: pesca
  const pesca = r.especie === 'pelicano';
  $('#txt-jugar').textContent = pesca ? 'Pescar' : 'Jugar';
  $('#img-jugar').src = pesca ? 'assets/iconos/pescar.svg' : 'assets/iconos/jugar.svg';

  // --- Comidas: solo se pueden pulsar las que se pueden pagar ---
  for (const c of COMIDAS) {
    const boton = $(`[data-comida="${c.id}"]`);
    if (boton) boton.disabled = estado.monedas < c.precio;
  }

  // --- Pantalla de muerte (se actualiza si está abierta) ---
  if (r.muerta) renderMuerte(r, dias);
}

/** 👤 A MANO (fácil) */
function renderMuerte(r, dias) {
  const clave = 'muerta' + r.especie + r.color.join(',');
  if ($('#muerte-rana').dataset.clave !== clave) {
    $('#muerte-rana').dataset.clave = clave;
    $('#muerte-rana').src = spriteUrl('dormida', r.color, undefined, r.especie);
  }
  $('#muerte-titulo').textContent = `${r.nombre} ha muerto`;
  $('#muerte-texto').textContent =
    `Pasó un día entero sin comer. Vivió ${dias} ${dias === 1 ? 'día' : 'días'}. ` +
    `Tienes ${estado.monedas.toLocaleString('de-DE')} monedas.`;
  const puede = estado.monedas >= COSTE_REVIVIR;
  $('#btn-revivir').disabled = !puede;
  $('#btn-revivir').textContent = `Revivir (${COSTE_REVIVIR.toLocaleString('de-DE')} monedas)`;
}
