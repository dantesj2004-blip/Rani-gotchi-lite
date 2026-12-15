// ============================================================================
// registro.js  ·  Lista de ranas muertas (el "cementerio")
// ----------------------------------------------------------------------------
// 👤 A MANO → todo el archivo.
// ============================================================================
import { estado } from './state.js';
import { spriteUrl } from './sprites.js';
import { $, mostrar, fechaCorta } from './ui.js';

/**
 * 👤 A MANO (medio) — Crea la "ficha" HTML de UNA rana muerta. `datos` es un
 * elemento de estado.cementerio: { id, nombre, color, nacio, muertaEn, comidas, revivida }.
 * Debe quedar así:
 *   <div class="ficha">
 *     <img src="(rana dormida con su color)">
 *     <div class="ficha__texto">
 *       <span class="ficha__nombre">Nombre</span>
 *       <span class="ficha__detalle">Vivió 3 días · 12 comidas</span>
 *       <span class="ficha__detalle">Murió el 28 nov, 14:20</span>
 *     </div>
 *     <span class="ficha__etiqueta">Revivida</span>      ← solo si datos.revivida
 *   </div>
 * Pista: document.createElement('div'), elemento.className = '...',
 *        elemento.textContent = '...', padre.append(hijo1, hijo2).
 */
function crearFicha(datos) {
  const ficha = document.createElement('div');
  ficha.className = 'ficha';

  const img = document.createElement('img');
  img.src = spriteUrl('dormida', datos.color, undefined, datos.especie);
  img.alt = '';

  const dias = Math.floor((datos.muertaEn - datos.nacio) / (24 * 60 * 60 * 1000));
  const texto = document.createElement('div');
  texto.className = 'ficha__texto';
  const nombre = document.createElement('span');
  nombre.className = 'ficha__nombre';
  nombre.textContent = datos.nombre;
  const vivio = document.createElement('span');
  vivio.className = 'ficha__detalle';
  vivio.textContent = `Vivió ${dias} ${dias === 1 ? 'día' : 'días'} · ${datos.comidas} comidas`;
  const murio = document.createElement('span');
  murio.className = 'ficha__detalle';
  murio.textContent = `Murió el ${fechaCorta(datos.muertaEn)}`;
  texto.append(nombre, vivio, murio);

  ficha.append(img, texto);
  if (datos.revivida) {
    const etiqueta = document.createElement('span');
    etiqueta.className = 'ficha__etiqueta';
    etiqueta.textContent = 'Revivida';
    ficha.append(etiqueta);
  }
  return ficha;
}

/** 👤 A MANO (fácil) — Abre el registro con las más recientes primero. */
export function abrirRegistro() {
  const lista = $('#registro-lista');
  if (estado.cementerio.length === 0) {
    const vacio = document.createElement('p');
    vacio.className = 'texto-suave registro__vacio';
    vacio.textContent = 'Todavía no ha muerto ninguna rana. ¡Cuida bien de la tuya!';
    lista.replaceChildren(vacio);
  } else {
    const masRecientesPrimero = [...estado.cementerio].reverse();
    lista.replaceChildren(...masRecientesPrimero.map(crearFicha));
  }
  mostrar('registro');
}
