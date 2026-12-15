// ============================================================================
// app.js  ·  ARRANQUE: conecta botones con el motor y arranca el reloj
// ----------------------------------------------------------------------------
// 👤 A MANO → todo el archivo: botones, repintado, carga y reloj.
// ============================================================================
import { estado, cargarEstado } from './state.js';
import { cargar, guardar } from './storage.js';
import { avanzarTodas, acariciar, alimentar, limpiar, dormir, despertar, revivir, renombrar, puedeActuar, hayVivas } from './engine.js';
import { render, $, mostrar, cerrarPantalla, pantalla, mensaje, animar } from './ui.js';
import { initAdopcion, abrirAdopcion } from './adopcion.js';
import { initMenuMascotas } from './mascotas.js';
import { initPPT, abrirPPT } from './ppt.js';
import { initPesca, abrirPesca } from './pesca.js';
import { abrirRegistro } from './registro.js';
import { abrirLogros } from './logros.js';
import { COMIDAS, MONEDAS_INICIALES } from './config.js';

/**
 * 👤 A MANO (medio) — Repinta, guarda y abre la pantalla que toque:
 *   - sin rana           → adopción (primera vez, sin botón "Volver")
 *   - rana muerta        → pantalla de muerte (si no hay otra pantalla abierta)
 */
function refrescar(guardarEnDisco = true) {
  if (!estado.rana) {
    if (pantalla() !== 'adopcion') abrirAdopcion(false, 'Elige su nombre y su color.');
  } else if (estado.rana.muerta && !['muerte', 'adopcion', 'registro'].includes(pantalla())) {
    mostrar('muerte'); // también cierra la comida / el juego si estaban abiertos
  }
  render();
  if (guardarEnDisco) guardar(estado);
}

/**
 * 👤 A MANO (medio) — Qué hace cada botón de la barra inferior.
 *   'alimentar' → abre el panel de comida     (mostrar('comida'))
 *   'jugar'     → abre piedra-papel-tijera    (abrirPPT())
 *                 (si la mascota es un PELÍCANO, abre la pesca: abrirPesca())
 *   'dormir'    → si ya duerme, despertar(); si no, dormir()
 *   'limpiar'   → limpiar() y, si funcionó, animar('feliz', 900) y un mensaje
 *   'registro'  → abrirRegistro()
 */
function hacerAccion(accion) {
  if (accion === 'alimentar') {
    if (puedeActuar()) mostrar('comida');
  } else if (accion === 'jugar') {
    if (estado.rana.especie === 'pelicano') abrirPesca();   // el pelícano pesca en vez de jugar a piedra-papel-tijera
    else abrirPPT();
  } else if (accion === 'dormir') {
    if (estado.rana.durmiendoHasta !== null) despertar();
    else dormir();
  } else if (accion === 'limpiar') {
    const texto = limpiar();
    if (texto) {
      animar('feliz', 900);
      mensaje(texto);
    }
  } else if (accion === 'logros') {
    abrirLogros(() => refrescar());
  } else if (accion === 'registro') {
    abrirRegistro();
  }
  refrescar();
}

/** 👤 A MANO (fácil) — El jugador elige una comida en el panel. */
function elegirComida(id) {
  const texto = alimentar(id);
  cerrarPantalla();
  animar('comiendo', 1400);
  mensaje(texto);
  refrescar();
}

/** 👤 A MANO (medio) — Crea los botones del panel de comida a partir de COMIDAS (config.js). */
function crearPanelComida() {
  $('#comidas').replaceChildren(
    ...COMIDAS.map((c) => {
      const b = document.createElement('button');
      b.className = 'comida';
      b.innerHTML = `<img src="${c.img}" alt="" width="48" height="48"><span>${c.nombre}</span><small>Sacia +${c.sacia}</small><span class="chip chip--monedas"><img src="assets/comida/moneda.svg" alt="" width="14" height="14">${c.precio}</span>`;
      b.dataset.comida = c.id;
      b.addEventListener('click', () => elegirComida(c.id));
      return b;
    })
  );
}

/** 👤 A MANO (medio) */
function conectarBotones() {
  // Botones de la barra inferior
  document.querySelectorAll('[data-accion]').forEach((b) => {
    b.addEventListener('click', () => hacerAccion(b.dataset.accion));
  });

  // Cerrar pantallas con la X o con Escape
  document.querySelectorAll('[data-cerrar]').forEach((b) => b.addEventListener('click', () => { cerrarPantalla(); refrescar(false); }));
  document.addEventListener('keydown', (e) => {
    const cerrable = ['comida', 'ppt', 'pesca', 'registro', 'logros'];
    if (e.key === 'Escape' && cerrable.includes(pantalla())) { cerrarPantalla(); refrescar(false); }
  });

  // Acariciar a la rana
  $('#btn-rana').addEventListener('click', () => {
    if (acariciar()) { animar('feliz', 900); refrescar(); }
  });

  // Cambiar nombre (👤 A MANO fácil: mostrar/ocultar el formulario y llamar a renombrar())
  $('#btn-renombrar').addEventListener('click', () => {
    $('#form-renombrar').hidden = false;
    $('#btn-renombrar').hidden = true;
    $('#btn-mascotas').hidden = true;
    $('#input-renombrar').value = estado.rana.nombre;
    $('#input-renombrar').focus();
    $('#input-renombrar').select();
  });
  $('#form-renombrar').addEventListener('submit', (e) => {
    e.preventDefault();
    const error = renombrar($('#input-renombrar').value);
    if (error) return mensaje(error);
    $('#form-renombrar').hidden = true;
    $('#btn-renombrar').hidden = false;
    $('#btn-mascotas').hidden = false;
    refrescar();
  });

  // Pantalla de muerte
  $('#btn-revivir').addEventListener('click', () => {
    const error = revivir();
    $('#muerte-error').textContent = error;
    if (error) return;
    cerrarPantalla();
    mensaje('¡Ha vuelto a la vida!');
    refrescar();
  });
  $('#btn-nueva').addEventListener('click', () => {
    abrirAdopcion(true, hayVivas()
      ? `${estado.rana.nombre} ya no está. La nueva mascota ocupará su sitio.`
      : `${estado.rana.nombre} ya no está. Empiezas de 0 (con ${MONEDAS_INICIALES} monedas). Ponle otro nombre a la nueva mascota.`);
  });
  $('#btn-ver-registro').addEventListener('click', abrirRegistro);
}

// ---------------------------------------------------------------------------
// Arranque
// ---------------------------------------------------------------------------
crearPanelComida();
conectarBotones();
initAdopcion(() => refrescar(), () => refrescar(false));
initPPT(() => refrescar());
initPesca(() => refrescar());
initMenuMascotas(
  () => { cerrarPantalla(); refrescar(); },           // al cambiar: se cierra lo que hubiera abierto (p. ej. la muerte)
  () => abrirAdopcion(true, 'Elige mascota, nombre y color.')
);

/** 👤 A MANO (fácil) — Avanza el tiempo de todas y avisa si muere alguna que no se está viendo. */
function pasarTiempo() {
  for (const nombre of avanzarTodas()) {
    if (nombre !== estado.rana.nombre) mensaje(`${nombre} ha muerto de hambre.`);
  }
}

const datos = await cargar();
if (datos) cargarEstado(datos);
pasarTiempo();        // recupera el tiempo que estuvo la app cerrada (y puede matar a alguna)
refrescar();

// Reloj del juego: cada segundo avanza el tiempo y repinta; guarda cada 10 s.
let segundos = 0;
setInterval(() => {
  pasarTiempo();
  segundos += 1;
  refrescar(segundos % 10 === 0);
}, 1000);

window.addEventListener('beforeunload', () => guardar(estado));
