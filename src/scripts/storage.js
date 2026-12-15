// ============================================================================
// storage.js  ·  Guardar y cargar la partida
// ----------------------------------------------------------------------------
// 👤 A MANO (medio) → todo el archivo.
// En Electron usa un archivo JSON (window.rani, ver preload.js); en un
// navegador normal usa localStorage.
// ============================================================================
const CLAVE = 'rani-gotchi-lite:partida';

/** 👤 A MANO (medio) */
export async function cargar() {
  try {
    if (window.rani) return await window.rani.cargar();
    const texto = localStorage.getItem(CLAVE);
    return texto ? JSON.parse(texto) : null;
  } catch (error) {
    return null;
  }
}

/** 👤 A MANO (medio) */
export function guardar(datos) {
  try {
    if (window.rani) window.rani.guardar(datos);
    else localStorage.setItem(CLAVE, JSON.stringify(datos));
  } catch (error) {
    console.error('No se pudo guardar', error);
  }
}
