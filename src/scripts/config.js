// ============================================================================
// config.js  ·  Todos los números del juego
// ----------------------------------------------------------------------------
// 👤 A MANO (muy fácil) → ideal para que TODOS lo lean primero.
// ============================================================================

// --- Unidades de tiempo (milisegundos) ---
export const MIN = 60 * 1000;
export const HORA = 60 * MIN;
export const DIA = 24 * HORA;

// --- Reglas principales del enunciado ---
export const HORAS_SIN_COMER_MUERTE = 24; // si pasa 1 día entero sin comer, se muere
export const DURACION_SUENO_MIN = 10;     // dormir dura 10 minutos
export const COSTE_REVIVIR = 1000;        // monedas para revivir a la rana
export const MONEDAS_INICIALES = 20;      // con las que empieza cada rana nueva

// --- Cuánto cambia cada medidor POR MINUTO (de 0 a 100) ---
export const RITMO = {
  hambre: 0.12,         // sube con el tiempo
  suciedad: 0.06,       // sube con el tiempo
  energia: -0.06,       // baja con el tiempo
  felicidad: -0.06,     // baja con el tiempo (y más si tiene hambre o está sucia)
  energiaSueno: 10,     // mientras duerme: +10 por minuto (en 10 min llena la barra)
  hambreSueno: 0.05,    // mientras duerme le da menos hambre
  suciedadSueno: 0.03
};

// --- Comidas (cuestan monedas) ---
// sacia = cuánto baja el hambre · precio = monedas que cuesta
// Ordenadas de la que más sacia a la que menos (así salen en el panel).
// Cuanto más cara, más sacia POR MONEDA: así compensa ahorrar para la grande.
export const COMIDAS = [
  { id: 'gusano',  nombre: 'Gusano',  sacia: 45, precio: 10, img: 'assets/comida/gusano.svg' },
  { id: 'mosca',   nombre: 'Mosca',   sacia: 28, precio: 7,  img: 'assets/comida/mosca.svg' },
  { id: 'manzana', nombre: 'Manzana', sacia: 18, precio: 5,  img: 'assets/comida/manzana.svg' },
  { id: 'fresa',   nombre: 'Fresa',   sacia: 9, precio: 3,  img: 'assets/comida/fresa.svg' }
];

// --- Monedas y premios ---
export const MONEDAS_POR_LIMPIAR = 3;
export const SUCIEDAD_MINIMA_PREMIO = 20; // evita ganar monedas limpiando sin parar
export const MONEDAS_POR_GANAR_PPT = 20;

// --- Piedra, papel o tijera ---
export const PPT_COSTE_ENERGIA = 5;       // cada ronda cansa un poco
export const PPT_FELICIDAD = { gana: 10, empata: 3, pierde: 2 };

// --- Pesca (solo el PELÍCANO; ver pesca.js, peces.js y engine.js sección 3c) ---
export const CUBO_MAX = 6;                // peces que caben en el cubo de cada pelícano
export const PESCA_VIDAS = 3;             // fallos que aguanta el hilo antes de romperse
export const PESCA_ESPERA_MS = [1500, 4000]; // espera mínima y máxima hasta que pica algo
export const PESCA_PROB_BASURA = 0.12;    // probabilidad de pescar basura (bota, lata)
export const PESCA_HAMBRE_MINIMA = 5;     // con menos hambre que esto no quiere comer más
export const HORA_NOCHE = [20, 7];        // de 20:00 a 07:00 es "de noche" (salen otros peces)

// Zonas de pesca: más lejos = más energía, pero peces más valiosos.
export const ZONAS = [
  { id: 'orilla',  nombre: 'Orilla',  icono: '🏖️', energia: 3 },
  { id: 'mar',     nombre: 'Mar',     icono: '🌊', energia: 5 },
  { id: 'abismo',  nombre: 'Abismo',  icono: '🕳️', energia: 8 }
];

// Rarezas: `peso` = lo común que sale (más alto = más frecuente).
// El dial de la pesca depende de la rareza:
//   golpes = cuántas veces hay que acertar · zona = grados de la zona verde
//   vel = grados por segundo a los que gira la aguja · felicidad = lo contenta que deja al pelícano
export const RAREZAS = {
  comun:      { nombre: 'Común',      peso: 60, golpes: 1, zona: 84, vel: 150, felicidad: 2,  color: '#93a69a' },
  poco:       { nombre: 'Poco común', peso: 25, golpes: 2, zona: 62, vel: 185, felicidad: 4,  color: '#7cf29a' },
  raro:       { nombre: 'Raro',       peso: 10, golpes: 3, zona: 48, vel: 220, felicidad: 6,  color: '#5cb8ff' },
  epico:      { nombre: 'Épico',      peso: 4,  golpes: 3, zona: 38, vel: 255, felicidad: 9,  color: '#c28bff' },
  legendario: { nombre: 'Legendario', peso: 1,  golpes: 4, zona: 32, vel: 285, felicidad: 15, color: '#ffd54a' },
  basura:     { nombre: 'Basura',     peso: 0,  golpes: 1, zona: 110, vel: 130, felicidad: 0, color: '#8a7a68' }
};

// --- Otros ---
export const MAX_LETRAS_NOMBRE = 16;
export const MINUTOS_PARA_RENOMBRAR = 5; // después de adoptarla, el nombre ya no cambia
export const MAX_MASCOTAS = 5;           // cuántas mascotas se pueden tener a la vez
export const NOMBRE_POR_DEFECTO = 'Rani';
export const COLOR_POR_DEFECTO = [142, 195, 125]; // el verde original [R, G, B]
