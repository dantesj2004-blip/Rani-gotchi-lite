// ============================================================================
// main.js  ·  Proceso principal de Electron
// ----------------------------------------------------------------------------
// 👤 A MANO (difícil) → todo el archivo: ventana de 480 x 480 y guardado.
// ============================================================================
const { app, BrowserWindow, ipcMain } = require('electron');
const path = require('path');
const fs = require('fs');

const LADO = 480; // ventana cuadrada: ancho = alto

/** 👤 A MANO (difícil) */
function crearVentana() {
  const win = new BrowserWindow({
    width: LADO,
    height: LADO,
    useContentSize: true,   // los 480 px son del contenido, sin contar la barra de título
    resizable: false,
    maximizable: false,
    fullscreenable: false,
    autoHideMenuBar: true,
    backgroundColor: '#18201c',
    title: 'Rani-gotchi lite',
    icon: path.join(__dirname, 'build', 'icon.png'),
    webPreferences: {
      preload: path.join(__dirname, 'preload.js'),
      contextIsolation: true,
      nodeIntegration: false,
      backgroundThrottling: false // el reloj del juego sigue aunque la ventana esté minimizada
    }
  });
  win.removeMenu();
  win.loadFile(path.join(__dirname, 'src', 'index.html'));
}

// --- Guardado de partida -----------------------------------------------------
const rutaPartida = () => path.join(app.getPath('userData'), 'partida.json');

ipcMain.handle('partida:cargar', () => {
  try {
    return JSON.parse(fs.readFileSync(rutaPartida(), 'utf8'));
  } catch (error) {
    return null; // no hay partida guardada todavía
  }
});

ipcMain.on('partida:guardar', (_evento, datos) => {
  try {
    fs.writeFileSync(rutaPartida(), JSON.stringify(datos));
  } catch (error) {
    console.error('No se pudo guardar la partida', error);
  }
});

// --- Ciclo de vida -----------------------------------------------------------
app.whenReady().then(crearVentana);
app.on('window-all-closed', () => app.quit());
