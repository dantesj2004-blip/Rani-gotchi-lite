// ============================================================================
// mascotas.js  ·  Desplegable para cambiar de mascota o adoptar una nueva
// ----------------------------------------------------------------------------
// 👤 A MANO → todo el archivo: abrir/cerrar el menú y pintar la lista.
// Solo se ve la mascota seleccionada (estado.rana); las demás siguen viviendo.
// ============================================================================
import { estado } from './state.js';
import { elegirMascota, animo } from './engine.js';
import { spriteUrl } from './sprites.js';
import { MAX_MASCOTAS } from './config.js';
import { $ } from './ui.js';

let alCambiar = () => {};
let alCrear = () => {};

/** 👤 A MANO (fácil) — Cierra el menú. */
export function cerrarMenuMascotas() {
  $('#menu-mascotas').hidden = true;
  $('#btn-mascotas').setAttribute('aria-expanded', 'false');
}

/**
 * 👤 A MANO (medio) — Rellena el menú: una fila por mascota y, al final, "Nueva mascota".
 *   <button class="menu-mascotas__item is-elegida">
 *     <img> <span class="menu-mascotas__nombre">Rani</span> <small>Contenta</small>
 *   </button>
 */
function pintarMenu() {
  const filas = estado.mascotas.map((m) => {
    const fila = document.createElement('button');
    fila.type = 'button';
    fila.className = 'menu-mascotas__item';
    fila.setAttribute('role', 'menuitemradio');
    const elegida = m === estado.rana;
    fila.classList.toggle('is-elegida', elegida);
    fila.setAttribute('aria-checked', elegida);
    const dormida = m.muerta || m.durmiendoHasta !== null;

    const img = document.createElement('img');
    img.src = spriteUrl(dormida ? 'dormida' : 'idle', m.color, undefined, m.especie);
    img.alt = '';
    const nombre = document.createElement('span');
    nombre.className = 'menu-mascotas__nombre';
    nombre.textContent = m.nombre;
    const estadoTxt = document.createElement('small');
    estadoTxt.textContent = animo(m);
    estadoTxt.classList.toggle('is-muerta', m.muerta);
    fila.append(img, nombre, estadoTxt);

    fila.addEventListener('click', () => {
      cerrarMenuMascotas();
      if (!elegida) {
        elegirMascota(m.id);
        alCambiar();
      }
    });
    return fila;
  });

  // Hueco libre: hay menos de MAX_MASCOTAS, o la seleccionada está muerta (la nueva la sustituye)
  const hayHueco = estado.mascotas.length < MAX_MASCOTAS || (estado.rana && estado.rana.muerta);
  const nueva = document.createElement('button');
  nueva.type = 'button';
  nueva.className = 'menu-mascotas__item menu-mascotas__nueva';
  nueva.setAttribute('role', 'menuitem');
  nueva.textContent = hayHueco ? '＋ Nueva mascota' : `Máximo ${MAX_MASCOTAS} mascotas`;
  nueva.disabled = !hayHueco;
  nueva.addEventListener('click', () => {
    cerrarMenuMascotas();
    alCrear();
  });

  $('#menu-mascotas').replaceChildren(...filas, nueva);
}

/** 👤 A MANO (fácil) — Abre el menú (repintándolo con los datos de ahora). */
function abrirMenu() {
  pintarMenu();
  $('#menu-mascotas').hidden = false;
  $('#btn-mascotas').setAttribute('aria-expanded', 'true');
}

/**
 * 👤 A MANO (medio) — Conecta el desplegable. app.js nos pasa:
 *   - cambiar(): se llama tras seleccionar otra mascota (para repintar)
 *   - crear(): se llama al pulsar "Nueva mascota" (abre la adopción)
 */
export function initMenuMascotas(cambiar, crear) {
  alCambiar = cambiar;
  alCrear = crear;
  $('#btn-mascotas').addEventListener('click', (e) => {
    e.stopPropagation();
    if ($('#menu-mascotas').hidden) abrirMenu();
    else cerrarMenuMascotas();
  });
  // Se cierra al pulsar fuera o con Escape
  document.addEventListener('click', (e) => {
    if (!$('#menu-mascotas').contains(e.target)) cerrarMenuMascotas();
  });
  document.addEventListener('keydown', (e) => {
    if (e.key === 'Escape') cerrarMenuMascotas();
  });
}
