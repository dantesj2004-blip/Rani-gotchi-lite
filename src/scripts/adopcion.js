// ============================================================================
// adopcion.js  ·  Pantalla para crear la mascota: especie + nombre + color RGB
// ----------------------------------------------------------------------------
// 👤 A MANO → todo el archivo: elegir especie, leer deslizadores, vista previa y formulario.
// ============================================================================
import { adoptar } from './engine.js';
import { spriteUrl, ESPECIES } from './sprites.js';
import { aHex } from './color.js';
import { $, mostrar, cerrarPantalla } from './ui.js';

let especieElegida = 'rana';

/**
 * 👤 A MANO (fácil) — Lee los 3 deslizadores y devuelve [r, g, b] como NÚMEROS.
 * Ojo: input.value es un texto ("142"), hay que pasarlo a número con Number(...).
 */
function leerColor() {
  return [Number($('#rgb-r').value), Number($('#rgb-g').value), Number($('#rgb-b').value)];
}

/** 👤 A MANO (fácil) — Pone los 3 deslizadores en el color [r, g, b]. */
function ponerColor(color) {
  $('#rgb-r').value = color[0];
  $('#rgb-g').value = color[1];
  $('#rgb-b').value = color[2];
}

/**
 * 👤 A MANO (medio) — Se ejecuta cada vez que se mueve un deslizador o se elige especie:
 *   1. enseña el número junto a cada deslizador (#rgb-r-v, #rgb-g-v, #rgb-b-v)
 *   2. escribe el código hexadecimal en #rgb-hex
 *   3. repinta las 3 mascotas con ese color y marca la elegida
 */
function actualizarVistaPrevia() {
  const color = leerColor();
  $('#rgb-r-v').textContent = color[0];
  $('#rgb-g-v').textContent = color[1];
  $('#rgb-b-v').textContent = color[2];
  $('#rgb-hex').textContent = aHex(color);
  document.querySelectorAll('.especie').forEach((boton) => {
    const elegida = boton.dataset.especie === especieElegida;
    boton.querySelector('img').src = spriteUrl(elegida ? 'feliz' : 'idle', color, undefined, boton.dataset.especie);
    boton.classList.toggle('is-elegida', elegida);
    boton.setAttribute('aria-checked', elegida);
  });
}

/** 👤 A MANO (fácil) — Elige especie y pone su color de serie en los deslizadores. */
function elegirEspecie(id) {
  especieElegida = id;
  ponerColor(ESPECIES.find((e) => e.id === id).color);
  actualizarVistaPrevia();
}

/** 👤 A MANO (fácil) — Abre la pantalla. `cancelable` = enseñar el botón "Volver". */
export function abrirAdopcion(cancelable, textoAyuda) {
  $('#adopcion-texto').textContent = textoAyuda;
  $('#adopcion-cancelar').hidden = !cancelable;
  $('#adopcion-nombre').value = '';
  $('#adopcion-error').textContent = '';
  elegirEspecie('rana');
  mostrar('adopcion');
  setTimeout(() => $('#adopcion-nombre').focus(), 50);
}

/** 👤 A MANO (medio) — `alAdoptar` y `alCancelar` son funciones que nos pasa app.js para repintar (y guardar). */
export function initAdopcion(alAdoptar, alCancelar) {
  // Un botón por especie: <button class="especie" data-especie="cangrejo"><img><span>Cangrejo</span></button>
  for (const esp of ESPECIES) {
    const boton = document.createElement('button');
    boton.type = 'button';
    boton.className = 'especie';
    boton.dataset.especie = esp.id;
    boton.setAttribute('role', 'radio');
    const img = document.createElement('img');
    img.alt = '';
    const nombre = document.createElement('span');
    nombre.textContent = esp.nombre;
    boton.append(img, nombre);
    boton.addEventListener('click', () => elegirEspecie(esp.id));
    $('#adopcion-especies').append(boton);
  }

  ['#rgb-r', '#rgb-g', '#rgb-b'].forEach((id) => $(id).addEventListener('input', actualizarVistaPrevia));

  /**
   * 👤 A MANO (medio) — Al pulsar "Adoptar":
   *   1. evitar que el formulario recargue la página (e.preventDefault())
   *   2. llamar a adoptar(nombre, color, especie) del engine
   *   3. si devuelve un texto, es un error → enseñarlo en #adopcion-error y parar
   *   4. si devuelve '' → cerrar la pantalla y avisar con alAdoptar()
   */
  $('#form-adopcion').addEventListener('submit', (e) => {
    e.preventDefault();
    const error = adoptar($('#adopcion-nombre').value, leerColor(), especieElegida);
    if (error) {
      $('#adopcion-error').textContent = error;
      return;
    }
    cerrarPantalla();
    alAdoptar();
  });

  $('#adopcion-cancelar').addEventListener('click', () => {
    cerrarPantalla();
    alCancelar();
  });
}
