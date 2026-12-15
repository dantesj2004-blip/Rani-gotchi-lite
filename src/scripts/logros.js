// ============================================================================
// logros.js  ·  Pantalla de la tienda: comprar accesorios y ponérselos
// ----------------------------------------------------------------------------
// 👤 A MANO → todo el archivo (el aspecto de las tarjetas está en estilos.css).
// ============================================================================
import { estado } from './state.js';
import { comprarLogro, alternarCosmetico } from './engine.js';
import { LOGROS } from './cosmeticos.js';
import { spriteUrl } from './sprites.js';
import { $, mostrar } from './ui.js';

/** 👤 A MANO (medio) */
function crearTarjeta(logro, alCambiar) {
  const tengo = estado.logros.includes(logro.id);
  const puesto = estado.puesto[logro.hueco] === logro.id;

  const tarjeta = document.createElement('div');
  tarjeta.className = puesto ? 'logro is-puesto' : 'logro';

  const img = document.createElement('img');
  img.src = spriteUrl('idle', estado.rana.color, { [logro.hueco]: logro.id }, estado.rana.especie);
  img.alt = '';
  const titulo = document.createElement('strong');
  titulo.textContent = logro.nombre;
  const precio = document.createElement('small');
  precio.textContent = tengo ? 'Comprado' : `${logro.precio} monedas`;

  const boton = document.createElement('button');
  boton.dataset.logro = logro.id;
  if (tengo) {
    boton.className = 'btn-secundario';
    boton.textContent = puesto ? 'Quitar' : 'Poner';
  } else {
    boton.className = 'btn-mini';
    boton.textContent = 'Comprar';
    boton.disabled = estado.monedas < logro.precio;
  }
  boton.addEventListener('click', () => {
    if (tengo) alternarCosmetico(logro.id);
    else if (comprarLogro(logro.id)) return;
    pintarLogros(alCambiar);
    $(`[data-logro="${logro.id}"]`).focus();
    alCambiar();
  });

  tarjeta.append(img, titulo, precio, boton);
  return tarjeta;
}

/** 👤 A MANO (medio) */
function pintarLogros(alCambiar) {
  const lista = $('#logros-lista');
  const desplazamiento = lista.scrollTop; // para no volver arriba al comprar
  $('#logros-monedas').textContent = estado.monedas.toLocaleString('de-DE');
  $('#logros-resumen').textContent = 'Compra accesorios para tu rana.';
  lista.replaceChildren(...LOGROS.map((l) => crearTarjeta(l, alCambiar)));
  lista.scrollTop = desplazamiento;
}

/** 👤 A MANO (fácil) — `alCambiar` lo pasa app.js para repintar y guardar tras comprar o equipar. */
export function abrirLogros(alCambiar) {
  mostrar('logros');
  pintarLogros(alCambiar);
}
