// ============================================================================
// pesca.js  ·  MINIJUEGO DE PESCA (solo cuando la mascota es un PELÍCANO)
// ----------------------------------------------------------------------------
// 👤 A MANO → casi todo: las fases del juego, el dial y los botones.
// 🤖 CON IA → el aspecto (index.html, estilos.css) y los dibujos de los peces (peces.js).
//
// Cómo se juega (como en Dredge):
//   1. Se elige una zona (Orilla / Mar / Abismo) y se pulsa "Lanzar caña" (gasta energía).
//   2. Se espera a que pique algo ("espera" → "pica").
//   3. Sale el DIAL: una aguja gira y hay que pulsar "¡TIRAR!" justo cuando pasa por la
//      zona verde. Los peces raros piden más aciertos, con la zona más pequeña y la
//      aguja más rápida. Cada fallo gasta un trozo de hilo (♥): sin hilo, el pez se escapa.
//   4. Si lo consigues, eliges: Comer (quita hambre), Vender (monedas), Guardar (cubo) o Soltar.
//
// LAS FASES (variable `fase`) — el juego es una máquina de estados:
//   'inactivo'  → la pantalla está cerrada
//   'listo'     → esperando a que el jugador lance la caña
//   'espera'    → caña lanzada, esperando que pique
//   'pica'      → ¡ha picado! (0,7 s de aviso)
//   'tirando'   → el dial está girando
//   'resultado' → se ve el pez pescado y hay que decidir qué hacer con él
// ============================================================================
import { estado } from './state.js';
import {
  puedePescar, cuboDe, costePesca, gastarEnergia, registrarCaptura,
  guardarPez, sacarDelCubo, comerPez, venderPez
} from './engine.js';
import { PECES, pezPorId, pezUrl, elegirPez, tamanoAleatorio, esDeNoche, valorDe, saciaDe } from './peces.js';
import { ZONAS, RAREZAS, CUBO_MAX, PESCA_VIDAS, PESCA_ESPERA_MS, PESCA_HAMBRE_MINIMA } from './config.js';
import { spriteUrl } from './sprites.js';
import { $, mostrar, pantalla, mensaje, animar } from './ui.js';

const TOLERANCIA = 3;                 // grados de margen a cada lado de la zona verde (para que sea justo)
const CIRCUNFERENCIA = 2 * Math.PI * 46; // el dial es un círculo de radio 46

let alCambiar = () => {};             // app.js nos pasa refrescar(): repinta la app y guarda la partida
let fase = 'inactivo';
let vista = 'pescar';                 // pestaña abierta: 'pescar' | 'cubo' | 'diario'
let zonaId = 'orilla';
let pez = null;                       // el pez del catálogo que ha picado
let cm = 0;                           // lo que mide este ejemplar
let capturado = null;                 // { id, cm } del pez recién pescado (fase 'resultado')
let costeGastado = 0;                 // energía de este lanzamiento (por si hay que devolverla)
let dial = null;                      // { angulo, dir, vel, ini, ancho, golpes, hechos, vidas, ultimo }
let fotograma = 0;                    // id de requestAnimationFrame
let temporizadores = [];
let textoEstado = { texto: '', clase: '' };
let avisoCubo = '';
let detalleDiario = null;             // id del pez seleccionado en el diario
let claveSprite = '';

// ---------------------------------------------------------------------------
// Utilidades pequeñas
// ---------------------------------------------------------------------------

/** 👤 A MANO (fácil) — Ejecuta `fn` dentro de `ms` milisegundos (y se puede cancelar de golpe). */
function esperar(fn, ms) {
  temporizadores.push(setTimeout(fn, ms));
}

/** 👤 A MANO (fácil) — Cancela todo lo que estuviera programado y el giro del dial. */
function pararTodo() {
  temporizadores.forEach(clearTimeout);
  temporizadores = [];
  cancelAnimationFrame(fotograma);
}

/** 👤 A MANO (fácil) — Cambia de fase y lo apunta en el HTML (el CSS usa data-fase para animar la boya). */
function ponerFase(nueva) {
  fase = nueva;
  $('#pesca-escena').dataset.fase = nueva;
}

/** 👤 A MANO (fácil) — Cambia el texto de la línea de estado ('is-bien' = verde, 'is-mal' = rojo). */
function texto(mensajeNuevo, clase = '') {
  textoEstado = { texto: mensajeNuevo, clase };
  pintarTexto();
}

function pintarTexto() {
  const r = estado.rana;
  const el = $('#pesca-estado');
  const coste = costePesca(zonaId);
  if (fase === 'listo' && r.stats.energia < coste) {
    el.textContent = `${r.nombre} está demasiado cansada (necesita ${coste} de energía).`;
    el.className = 'pesca__estado is-mal';
  } else {
    el.textContent = textoEstado.texto;
    el.className = `pesca__estado ${textoEstado.clase}`;
  }
}

/** ¿Sigue abierta la pantalla de pesca? Si se cerró (o murió la mascota) por otro lado, lo deja todo limpio. */
function sigueAbierta() {
  if (fase !== 'inactivo' && pantalla() !== 'pesca') cancelarPesca();
  return fase !== 'inactivo';
}

// ---------------------------------------------------------------------------
// Pintar la pantalla
// ---------------------------------------------------------------------------

/** 👤 A MANO (medio) — Repinta TODO lo que depende del estado (monedas, pestañas, zonas, botón...). */
function pintar() {
  const r = estado.rana;
  if (!r) return;
  $('#pesca-monedas').textContent = estado.monedas.toLocaleString('de-DE');
  $('#pesca-cubo-n').textContent = `${cuboDe().length}/${CUBO_MAX}`;
  $('#pesca-diario-n').textContent = `${PECES.filter((p) => estado.diarioPesca[p.id]).length}/${PECES.length}`;
  $('#pesca-escena').dataset.momento = esDeNoche() ? 'noche' : 'dia';

  // Pestañas (solo se cambia de pestaña con la caña recogida)
  document.querySelectorAll('.pesca__tab').forEach((t) => {
    t.classList.toggle('is-activa', t.dataset.tab === vista);
    t.setAttribute('aria-selected', t.dataset.tab === vista);
    t.disabled = fase !== 'listo';
  });
  document.querySelectorAll('.pesca__vista').forEach((v) => { v.hidden = v.dataset.vista !== vista; });

  // El pelícano de la escena (con sus accesorios)
  const clave = r.color.join(',') + JSON.stringify(estado.puesto);
  if (clave !== claveSprite) {
    claveSprite = clave;
    $('#pesca-pelicano').src = spriteUrl('idle', r.color, estado.puesto, 'pelicano');
  }

  // Zonas
  document.querySelectorAll('.pesca__zona').forEach((b) => {
    const elegida = b.dataset.zona === zonaId;
    b.classList.toggle('is-elegida', elegida);
    b.setAttribute('aria-checked', elegida);
    b.disabled = fase !== 'listo';
  });

  // Botón principal: cambia según la fase
  const boton = $('#pesca-accion');
  const coste = costePesca(zonaId);
  boton.classList.toggle('is-tirar', fase === 'tirando');
  boton.disabled = false;
  if (fase === 'listo') {
    boton.textContent = `Lanzar caña (−${coste} energía)`;
    boton.disabled = r.stats.energia < coste;
  } else if (fase === 'espera') {
    boton.textContent = 'Esperando…';
    boton.disabled = true;
  } else if (fase === 'pica') {
    boton.textContent = '¡Algo pica!';
    boton.disabled = true;
  } else if (fase === 'tirando') {
    boton.textContent = '¡TIRAR!';
  } else {
    boton.textContent = 'Elige qué hacer con el pez';
    boton.disabled = true;
  }
  pintarTexto();

  if (vista === 'cubo') pintarCubo();
  if (vista === 'diario') pintarDiario();
}

/** 👤 A MANO (medio) — Crea los botones de las zonas a partir de ZONAS (config.js). */
function crearZonas() {
  $('#pesca-zonas').replaceChildren(
    ...ZONAS.map((z) => {
      const b = document.createElement('button');
      b.type = 'button';
      b.className = 'pesca__zona';
      b.dataset.zona = z.id;
      b.setAttribute('role', 'radio');
      b.innerHTML = `<span>${z.icono} ${z.nombre}</span><small>−${z.energia} energía</small>`;
      b.addEventListener('click', () => {
        if (fase !== 'listo') return;
        zonaId = z.id;
        texto(esDeNoche() ? 'Es de noche: ¡salen peces nocturnos! 🌙' : 'Lanza la caña y espera a que pique.');
        pintar();
      });
      return b;
    })
  );
}

// ---------------------------------------------------------------------------
// 1. LANZAR Y ESPERAR
// ---------------------------------------------------------------------------

/** 👤 A MANO (fácil) — Coloca la boya en un sitio al azar del agua y dibuja el hilo hasta ella. */
function colocarBoya() {
  const x = Math.round(190 + Math.random() * 160);
  const y = Math.round(96 + Math.random() * 30);
  $('#pesca-boya').setAttribute('transform', `translate(${x} ${y})`);
  $('#pesca-linea').setAttribute('d', `M112 46Q${Math.round((112 + x) / 2)} ${Math.round((46 + y) / 2 + 16)} ${x} ${y}`);
}

/**
 * 👤 A MANO (medio) — Pulsar "Lanzar caña":
 *   1. cobra la energía de la zona  2. sortea qué pez muerde y cuánto mide
 *   3. pasa a la fase 'espera' y programa la picada dentro de un tiempo al azar
 */
function lanzar() {
  if (fase !== 'listo' || !puedePescar()) return;
  const coste = costePesca(zonaId);
  if (estado.rana.stats.energia < coste) return pintar();
  gastarEnergia(coste);
  costeGastado = coste;
  pez = elegirPez(zonaId);
  cm = tamanoAleatorio(pez);
  colocarBoya();
  ponerFase('espera');
  texto('Esperando a que pique…');
  const [minimo, maximo] = PESCA_ESPERA_MS;
  esperar(picar, minimo + Math.random() * (maximo - minimo));
  pintar();
  alCambiar();
}

/** 👤 A MANO (fácil) — ¡Ha picado! Se avisa 0,7 s y empieza el dial. */
function picar() {
  if (!sigueAbierta()) return;
  ponerFase('pica');
  texto('¡Algo ha picado!', 'is-bien');
  pintar();
  esperar(empezarTirar, 700);
}

// ---------------------------------------------------------------------------
// 2. EL DIAL (el corazón del minijuego)
// ---------------------------------------------------------------------------

/**
 * 👤 A MANO (medio) — Elige una zona verde nueva. Se coloca POR DELANTE de la aguja
 * (según hacia dónde gire) para que dé tiempo a verla venir. Los ángulos van de 0 a 360.
 */
function nuevaZona() {
  const centro = dial.angulo + dial.dir * (75 + Math.random() * 210);
  dial.ini = (((centro - dial.ancho / 2) % 360) + 360) % 360;
  const zona = $('#dial-zona');
  const largo = (dial.ancho / 360) * CIRCUNFERENCIA;
  zona.setAttribute('stroke-dasharray', `${largo.toFixed(2)} ${(CIRCUNFERENCIA - largo).toFixed(2)}`);
  zona.setAttribute('transform', `rotate(${dial.ini.toFixed(1)} 60 60)`);
}

/** 👤 A MANO (fácil) — Gira el dibujo de la aguja y actualiza los textos del dial. */
function pintarDial() {
  $('#dial-aguja').setAttribute('transform', `rotate(${dial.angulo.toFixed(1)} 60 60)`);
}

function pintarMarcador() {
  $('#dial-texto').textContent = `${dial.hechos}/${dial.golpes}`;
  const hilo = '♥'.repeat(dial.vidas) + '♡'.repeat(PESCA_VIDAS - dial.vidas);
  texto(`Pulsa cuando la aguja esté en la zona verde · Hilo ${hilo}`);
}

/** 👤 A MANO (medio) — Prepara el dial según la rareza del pez (RAREZAS en config.js) y lo pone a girar. */
function empezarTirar() {
  if (!sigueAbierta()) return;
  const rz = RAREZAS[pez.rareza];
  dial = {
    angulo: Math.random() * 360,
    dir: Math.random() < 0.5 ? 1 : -1,   // 1 = gira hacia la derecha, -1 = hacia la izquierda
    vel: rz.vel,                          // grados por segundo
    ancho: rz.zona,                       // grados que mide la zona verde
    ini: 0,                               // dónde empieza la zona verde (lo calcula nuevaZona)
    golpes: rz.golpes,                    // aciertos necesarios
    hechos: 0,
    vidas: PESCA_VIDAS,
    ultimo: performance.now()
  };
  nuevaZona();
  const el = $('#pesca-dial');
  el.classList.remove('is-acierto', 'is-fallo');
  el.hidden = false;
  ponerFase('tirando');
  pintarDial();
  pintarMarcador();
  pintar();
  fotograma = requestAnimationFrame(bucle);
}

/**
 * 👤 A MANO (difícil) — Se ejecuta unas 60 veces por segundo mientras gira el dial.
 * Truco: no se mueve "un trozo fijo" por fotograma (iría más rápido en pantallas de
 * 144 Hz), sino velocidad × tiempo que pasó desde el fotograma anterior (dt).
 */
function bucle(ahora) {
  if (fase !== 'tirando' || !sigueAbierta()) return;
  const dt = Math.min(0.05, (ahora - dial.ultimo) / 1000);
  dial.ultimo = ahora;
  dial.angulo = (((dial.angulo + dial.dir * dial.vel * dt) % 360) + 360) % 360;
  pintarDial();
  fotograma = requestAnimationFrame(bucle);
}

/** 👤 A MANO (fácil) — Parpadeo verde (acierto) o rojo con temblor (fallo) en el dial. */
function destello(clase) {
  const el = $('#pesca-dial');
  el.classList.remove('is-acierto', 'is-fallo');
  void el.offsetWidth;                    // truco para reiniciar la animación del temblor
  el.classList.add(clase);
  esperar(() => el.classList.remove(clase), 280);
}

/**
 * 👤 A MANO (difícil) — El jugador pulsa "¡TIRAR!".
 *   ¿Está la aguja dentro de la zona verde? Se mide la distancia (en grados) desde el
 *   principio de la zona hasta la aguja: si es menor que el ancho de la zona → acierto.
 *   (El "+ 360) % 360" evita números negativos cuando la aguja está "antes" del inicio.)
 *   - Acierto: +1. Si ya son los necesarios → ¡capturado! Si no, la aguja acelera un
 *     poco y la zona salta a otro sitio (a veces con la aguja girando al revés).
 *   - Fallo: se pierde un ♥ de hilo. Con 0 ♥ el pez se escapa.
 */
function tirar() {
  if (fase !== 'tirando') return;
  const distancia = (dial.angulo - dial.ini + 360) % 360;
  const acierto = distancia <= dial.ancho + TOLERANCIA || distancia >= 360 - TOLERANCIA;
  if (acierto) {
    dial.hechos += 1;
    destello('is-acierto');
    if (dial.hechos >= dial.golpes) return capturar();
    dial.vel *= 1.07;
    if (dial.golpes >= 3 && Math.random() < 0.5) dial.dir *= -1;
    nuevaZona();
  } else {
    dial.vidas -= 1;
    destello('is-fallo');
    if (dial.vidas <= 0) return escapar();
  }
  pintarMarcador();
}

/** 👤 A MANO (fácil) — Se acabó el hilo: el pez se va. */
function escapar() {
  pararTodo();
  $('#pesca-dial').hidden = true;
  ponerFase('listo');
  texto(`¡Se ha escapado! ${pez.rareza === 'basura' ? '(Menos mal, era basura.)' : 'Se rompió el hilo.'}`, 'is-mal');
  pez = null;
  pintar();
  alCambiar();
}

// ---------------------------------------------------------------------------
// 3. EL PEZ PESCADO: comer, vender, guardar o soltar
// ---------------------------------------------------------------------------

/** 👤 A MANO (medio) — ¡Capturado! Se apunta en el diario y se enseña la tarjeta del pez. */
function capturar() {
  pararTodo();
  $('#pesca-dial').hidden = true;
  capturado = { id: pez.id, cm };
  const { nuevo, record } = registrarCaptura(capturado);
  ponerFase('resultado');

  const r = RAREZAS[pez.rareza];
  $('#captura-img').src = pezUrl(pez.id);
  $('#captura-nombre').textContent = pez.nombre;
  const etiqueta = $('#captura-etiqueta');
  etiqueta.hidden = !(nuevo || record);
  etiqueta.textContent = nuevo ? '¡Nuevo!' : '¡Récord!';
  const datos = $('#captura-datos');
  datos.textContent = `${cm} cm · ${r.nombre} · vale ${valorDe(capturado)}` + (saciaDe(capturado) ? ` · sacia ${saciaDe(capturado)}` : '');
  datos.style.color = r.color;

  const puedeComer = saciaDe(capturado) > 0 && estado.rana.stats.hambre >= PESCA_HAMBRE_MINIMA;
  $('#captura-comer').disabled = !puedeComer;
  $('#captura-comer').title = saciaDe(capturado) === 0 ? 'No se puede comer' : (puedeComer ? '' : 'No tiene hambre');
  $('#captura-vender').textContent = `💰 +${valorDe(capturado)}`;
  const lleno = cuboDe().length >= CUBO_MAX;
  $('#captura-guardar').disabled = lleno;
  $('#captura-guardar').title = lleno ? 'El cubo está lleno' : '';
  $('#pesca-captura').hidden = false;

  texto(pez.rareza === 'legendario' ? '¡¡LEGENDARIO!! ¡No me lo creo!' : '¡Lo has pescado!', 'is-bien');
  pintar();
  alCambiar();
}

/** 👤 A MANO (medio) — El jugador elige qué hacer con el pez recién pescado. */
function resolver(accion) {
  if (fase !== 'resultado' || !capturado) return;
  const item = capturado;
  const nombre = pezPorId(item.id).nombre;
  let resultado;
  if (accion === 'comer') {
    const error = comerPez(item);
    if (error) return texto(error, 'is-mal');
    animar('comiendo', 1400);
    resultado = `¡Ñam! Se ha comido: ${nombre}.`;
  } else if (accion === 'vender') {
    resultado = `Vendido por ${venderPez(item)} monedas.`;
  } else if (accion === 'guardar') {
    const error = guardarPez(item);
    if (error) return texto(error, 'is-mal');
    resultado = 'Guardado en el cubo.';
  } else {
    resultado = `${nombre} vuelve al agua.`;
  }
  capturado = null;
  pez = null;
  $('#pesca-captura').hidden = true;
  ponerFase('listo');
  texto(resultado, 'is-bien');
  pintar();
  alCambiar();
}

// ---------------------------------------------------------------------------
// 4. PESTAÑA "CUBO"
// ---------------------------------------------------------------------------

/** 👤 A MANO (medio) — Una fila por pez guardado, con botones para comerlo o venderlo. */
function pintarCubo() {
  const cubo = cuboDe();
  $('#cubo-resumen').textContent = avisoCubo || `Cubo: ${cubo.length}/${CUBO_MAX} peces`;
  const puedeComer = estado.rana.stats.hambre >= PESCA_HAMBRE_MINIMA;

  const filas = cubo.map((item, posicion) => {
    const p = pezPorId(item.id);
    const fila = document.createElement('div');
    fila.className = 'pez-fila';

    const img = document.createElement('img');
    img.src = pezUrl(item.id);
    img.alt = '';
    const info = document.createElement('div');
    info.className = 'pez-fila__texto';
    info.innerHTML = '<strong></strong><small></small>';
    info.querySelector('strong').textContent = p.nombre;
    info.querySelector('small').textContent = `${item.cm} cm · ${RAREZAS[p.rareza].nombre}`;

    const comer = document.createElement('button');
    comer.type = 'button';
    comer.className = 'btn-mini';
    comer.textContent = '🍽 Comer';
    comer.disabled = saciaDe(item) === 0 || !puedeComer;
    comer.title = saciaDe(item) === 0 ? 'No se puede comer' : (puedeComer ? `Quita ${saciaDe(item)} de hambre` : 'No tiene hambre');
    comer.addEventListener('click', () => {
      const error = comerPez(item);
      if (error) avisoCubo = error;
      else { sacarDelCubo(posicion); avisoCubo = `¡Ñam! Se ha comido: ${p.nombre}.`; animar('comiendo', 1400); }
      pintar();
      alCambiar();
    });

    const vender = document.createElement('button');
    vender.type = 'button';
    vender.className = 'btn-mini btn-mini--oro';
    vender.textContent = `💰 ${valorDe(item)}`;
    vender.addEventListener('click', () => {
      avisoCubo = `Vendido ${p.nombre}: +${venderPez(sacarDelCubo(posicion))} monedas.`;
      pintar();
      alCambiar();
    });

    fila.append(img, info, comer, vender);
    return fila;
  });

  if (filas.length === 0) {
    const vacio = document.createElement('p');
    vacio.className = 'texto-suave cubo__vacio';
    vacio.textContent = 'El cubo está vacío. ¡A pescar!';
    filas.push(vacio);
  }
  $('#cubo-lista').replaceChildren(...filas);
  $('#cubo-vender-todo').disabled = cubo.length === 0;
  $('#cubo-vender-todo').textContent = cubo.length ? `Vender todo (+${cubo.reduce((suma, i) => suma + valorDe(i), 0)})` : 'Vender todo';
}

/** 👤 A MANO (fácil) — Vende de golpe todos los peces del cubo. */
function venderTodo() {
  const cubo = cuboDe();
  const total = cubo.reduce((suma, item) => suma + venderPez(item), 0);
  cubo.length = 0;
  avisoCubo = `Has vendido todo: +${total} monedas.`;
  pintar();
  alCambiar();
}

// ---------------------------------------------------------------------------
// 5. PESTAÑA "DIARIO" (la colección de peces)
// ---------------------------------------------------------------------------

/** 👤 A MANO (medio) — Una casilla por pez del catálogo: en silueta hasta que lo pescas. */
function pintarDiario() {
  const celdas = PECES.map((p) => {
    const ficha = estado.diarioPesca[p.id];
    const celda = document.createElement('button');
    celda.type = 'button';
    celda.className = 'diario__celda';
    celda.classList.toggle('is-oculto', !ficha);
    celda.classList.toggle('is-elegida', detalleDiario === p.id);
    if (ficha) celda.style.setProperty('--rareza', RAREZAS[p.rareza].color);
    const img = document.createElement('img');
    img.src = pezUrl(p.id);
    img.alt = '';
    const nombre = document.createElement('span');
    nombre.textContent = ficha ? p.nombre : '???';
    celda.append(img, nombre);
    celda.addEventListener('click', () => { detalleDiario = p.id; pintarDiario(); });
    return celda;
  });
  $('#diario-lista').replaceChildren(...celdas);

  const detalle = $('#diario-detalle');
  const p = detalleDiario && pezPorId(detalleDiario);
  if (!p) {
    const n = PECES.filter((x) => estado.diarioPesca[x.id]).length;
    detalle.textContent = `Descubiertos ${n}/${PECES.length}. Toca un pez para ver su ficha.`;
    return;
  }
  const ficha = estado.diarioPesca[p.id];
  const donde = p.zonas.map((id) => ZONAS.find((z) => z.id === id).nombre).join(', ') + (p.momento === 'noche' ? ' · 🌙 solo de noche' : '');
  detalle.textContent = ficha
    ? `${p.nombre} · ${RAREZAS[p.rareza].nombre} · récord ${ficha.mayor} cm · pescados ${ficha.n}\n${p.desc}`
    : `??? · Se pesca en: ${donde}`;
}

// ---------------------------------------------------------------------------
// Abrir, cerrar y conectar
// ---------------------------------------------------------------------------

/** 👤 A MANO (fácil) — Abre la pantalla de pesca (la llama app.js al pulsar "Pescar"). */
export function abrirPesca() {
  if (!puedePescar()) return mensaje('Ahora no puede pescar.');
  pararTodo();
  capturado = null;
  pez = null;
  vista = 'pescar';
  avisoCubo = '';
  $('#pesca-dial').hidden = true;
  $('#pesca-captura').hidden = true;
  ponerFase('listo');
  texto(esDeNoche() ? 'Es de noche: ¡salen peces nocturnos! 🌙' : 'Elige una zona y lanza la caña.');
  mostrar('pesca');
  pintar();
}

/**
 * 👤 A MANO (medio) — Cierra el minijuego sin perder nada:
 *   - si aún no había picado nada → se devuelve la energía del lanzamiento
 *   - si el dial estaba girando → el pez se escapa
 *   - si había un pez pescado sin decidir → se guarda en el cubo (o se vende si no cabe)
 * Se puede llamar varias veces seguidas sin problema.
 */
export function cancelarPesca() {
  if (fase === 'inactivo') return;
  const antes = fase;
  pararTodo();
  fase = 'inactivo';
  if (antes === 'espera' || antes === 'pica') gastarEnergia(-costeGastado);
  else if (antes === 'resultado' && capturado && guardarPez(capturado)) venderPez(capturado);
  capturado = null;
  pez = null;
  $('#pesca-dial').hidden = true;
  $('#pesca-captura').hidden = true;
  alCambiar();
}

/** 👤 A MANO (medio) — Conecta botones y teclado. app.js nos pasa refrescar() como `cambiar`. */
export function initPesca(cambiar) {
  alCambiar = cambiar;
  crearZonas();

  $('#pesca-accion').addEventListener('click', () => {
    if (fase === 'listo') lanzar();
    else if (fase === 'tirando') tirar();
  });
  $('#pesca-dial').addEventListener('click', tirar);

  document.querySelectorAll('.pesca__tab').forEach((t) => t.addEventListener('click', () => {
    if (fase !== 'listo') return;
    vista = t.dataset.tab;
    avisoCubo = '';
    pintar();
  }));

  $('#captura-comer').addEventListener('click', () => resolver('comer'));
  $('#captura-vender').addEventListener('click', () => resolver('vender'));
  $('#captura-guardar').addEventListener('click', () => resolver('guardar'));
  $('#captura-soltar').addEventListener('click', () => resolver('soltar'));
  $('#cubo-vender-todo').addEventListener('click', venderTodo);

  // Espacio o Enter también tiran del hilo (si el botón ya tiene el foco, él mismo se encarga)
  document.addEventListener('keydown', (e) => {
    if (fase !== 'tirando' || e.repeat) return;
    if (e.key === ' ' || e.key === 'Enter') {
      if (document.activeElement === $('#pesca-accion')) return;
      e.preventDefault();
      tirar();
    }
  });

  // Cerrar con la X o con Escape: app.js cierra la pantalla y aquí se deja todo ordenado
  document.querySelector('[data-pantalla="pesca"] [data-cerrar]').addEventListener('click', cancelarPesca);
  document.addEventListener('keydown', (e) => { if (e.key === 'Escape') cancelarPesca(); });
}
