// ============================================================================
// preload.js  ·  Puente seguro entre la ventana y Electron
// ----------------------------------------------------------------------------
// 👤 A MANO (difícil) → expone window.rani con cargar() y guardar(datos).
// ============================================================================
const { contextBridge, ipcRenderer } = require('electron');

contextBridge.exposeInMainWorld('rani', {
  cargar: () => ipcRenderer.invoke('partida:cargar'),
  guardar: (datos) => ipcRenderer.send('partida:guardar', datos)
});
