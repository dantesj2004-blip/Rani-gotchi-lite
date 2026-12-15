// ============================================================================
// ppt.js  ·  PIEDRA, PAPEL O TIJERA
// ----------------------------------------------------------------------------
// 👤 A MANO → todo el archivo: lógica, ronda, marcador y botones.
// ============================================================================
import { estado } from './state.js';
import { aplicarResultadoPPT, puedeActuar } from './engine.js';
import { PPT_COSTE_ENERGIA } from './config.js';
import { $, mostrar, animar, mensaje } from './ui.js';

const OPCIONES = [
  { id: 'piedra', emoji: '🪨', nombre: 'Piedra' },
  { id: 'papel', emoji: '📄', nombre: 'Papel' },
  { id: 'tijera', emoji: '✂️', nombre: 'Tijera' }
];

const emojiDe = (id) => OPCIONES.find((o) => o.id === id).emoji;

/**
 * 👤 A MANO (fácil) — ¿Quién gana? Recibe lo que ha sacado el JUGADOR y lo que
 * ha sacado la RANA ('piedra' | 'papel' | 'tijera').
 * Devuelve 'gana' (el jugador), 'empata' o 'pierde' (el jugador).
 * Reglas: piedra gana a tijera, tijera gana a papel, papel gana a piedra.
 */
export function quienGana(jugador, rana) {
  if (jugador === rana) return 'empata';
  const ganaA = { piedra: 'tijera', tijera: 'papel', papel: 'piedra' };
  return ganaA[jugador] === rana ? 'gana' : 'pierde';
}

/** 👤 A MANO (fácil) — La rana elige al azar entre las 3 opciones. Devuelve 'piedra', 'papel' o 'tijera'. */
export function elegirAlAzar() {
  const posicion = Math.floor(Math.random() * OPCIONES.length);
  return OPCIONES[posicion].id;
}

/**
 * 👤 A MANO (medio) — Juega UNA ronda cuando el jugador pulsa una opción:
 *   1. la rana elige (elegirAlAzar) y se calcula el resultado (quienGana)
 *   2. se aplica en el motor: aplicarResultadoPPT(resultado)
 *   3. se enseña el duelo "🪨 vs ✂️" y un texto de resultado
 *   4. si gana el jugador, la rana salta de alegría: animar('feliz', 900)
 *   5. se avisa a app.js (alCambiar) para que repinte y guarde
 */
function jugarRonda(jugador, alCambiar) {
  if (!puedeActuar()) return;
  const rana = elegirAlAzar();
  const resultado = quienGana(jugador, rana);
  aplicarResultadoPPT(resultado);

  $('#ppt-duelo').innerHTML = `<span>${emojiDe(jugador)}</span><small>vs</small><span>${emojiDe(rana)}</span>`;
  const textos = {
    gana: '¡Ganas! 🎉',
    empata: 'Empate',
    pierde: `¡Gana ${estado.rana.nombre}!`
  };
  const res = $('#ppt-resultado');
  res.textContent = textos[resultado];
  res.className = `ppt__resultado ${resultado}`;

  if (resultado === 'gana') animar('feliz', 900);
  pintarPPT();
  alCambiar();
}

// ---------------------------------------------------------------------------
// Pantalla del juego
// ---------------------------------------------------------------------------
/** 👤 A MANO (fácil) */
function pintarPPT() {
  const r = estado.rana;
  $('#ppt-marcador').replaceChildren(
    ...[`Ganadas ${r.ppt.ganadas}`, `Empates ${r.ppt.empatadas}`, `Perdidas ${r.ppt.perdidas}`].map((t) => {
      const chip = document.createElement('span');
      chip.className = 'chip';
      chip.textContent = t;
      return chip;
    })
  );
  const cansada = r.stats.energia < PPT_COSTE_ENERGIA;
  document.querySelectorAll('.ppt__opcion').forEach((b) => { b.disabled = cansada; });
  $('#ppt-ayuda').textContent = cansada
    ? `${r.nombre} está demasiado cansada. ¡Déjala dormir!`
    : `Cada ronda gasta ${PPT_COSTE_ENERGIA} de energía. Si ganas, ganas monedas.`;
}

/** 👤 A MANO (fácil) */
export function abrirPPT() {
  if (!puedeActuar()) return mensaje('Ahora no puede jugar.');
  $('#ppt-duelo').textContent = '¡Elige tu jugada!';
  $('#ppt-resultado').textContent = '';
  $('#ppt-resultado').className = 'ppt__resultado';
  pintarPPT();
  mostrar('ppt');
}

/** 👤 A MANO (medio) */
export function initPPT(alCambiar) {
  $('#ppt-opciones').replaceChildren(
    ...OPCIONES.map((o) => {
      const b = document.createElement('button');
      b.className = 'ppt__opcion';
      b.innerHTML = `<span>${o.emoji}</span><span>${o.nombre}</span>`;
      b.addEventListener('click', () => jugarRonda(o.id, alCambiar));
      return b;
    })
  );
}
