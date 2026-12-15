<div align="center">

<img src="docs/capturas/01-principal.png" alt="Rani-gotchi lite" width="240" />

# 🐸 Rani-gotchi lite

**Un tamagotchi de escritorio hecho con Electron: cuida a tu mascota, juega, pesca y decora su estilo.**

[![Versión](https://img.shields.io/badge/versi%C3%B3n-1.0.0-8ec37d?style=for-the-badge)](https://github.com/dantesj2004-blip/rani-gotchi-lite/releases)
[![Plataforma](https://img.shields.io/badge/Windows-x64-5c9cff?style=for-the-badge&logo=windows)](https://github.com/dantesj2004-blip/rani-gotchi-lite/releases/latest)
[![Electron](https://img.shields.io/badge/Electron-45-47848F?style=for-the-badge&logo=electron)](https://www.electronjs.org/)
[![Licencia](https://img.shields.io/badge/licencia-MIT-ffd54a?style=for-the-badge)](LICENSE)

[⬇️ Descargar](https://github.com/dantesj2004-blip/rani-gotchi-lite/releases/latest) · [📖 Guía de juego](docs/GUIA-DE-JUEGO.md) · [🖼️ Capturas](#-capturas) · [🛠️ Instalación](#-instalación)

</div>

---

## 🐣 ¿Qué es Rani-gotchi lite?

**Rani-gotchi lite** es una mascota virtual de escritorio: una ventana de 480 × 480 px
siempre a mano donde tu bicho vive, come, duerme, se ensucia, se pone triste… y **se
muere si pasas 24 horas sin darle de comer**.

No es solo un tamagotchi: también incluye **piedra, papel o tijera** para ganar monedas,
una **tienda de accesorios** dibujados pixel a pixel, un **minijuego de pesca con dial**
(solo para el pelícano) con **22 peces y objetos**, un **diario de capturas** y un
**registro/cementerio** de todas las mascotas que has tenido.

Puedes adoptar **3 especies** (rana, cangrejo y pelícano), ponerles el color que quieras
con deslizadores RGB y tener hasta **5 mascotas a la vez**, cada una con su propio reloj.

> Proyecto realizado para el ciclo de **Desarrollo de Aplicaciones Multiplataforma (DAM)**.

<div align="center">
<img src="docs/capturas/13-mascotas.png" alt="Varias mascotas" width="240" />
<img src="docs/capturas/07-pesca-captura.png" alt="Captura de pesca" width="240" />
</div>

---

## ⬇️ Descarga

| Versión | Formato | Enlace |
| --- | --- | --- |
| **Windows x64** | Portable `.exe` (sin instalación) | [**Rani-gotchi-lite-portable-1.0.0.exe**](https://github.com/dantesj2004-blip/rani-gotchi-lite/releases/latest/download/Rani-gotchi-lite-portable-1.0.0.exe) |

El portable **no necesita instalación ni permisos de administrador**: se descarga, se
ejecuta y ya está. La partida se guarda automáticamente en tu equipo (ver
[¿Dónde se guarda la partida?](#-dónde-se-guarda-la-partida)).

> ⚠️ Windows puede mostrar el aviso *"Windows protegió tu PC"* porque el `.exe` no está
> firmado digitalmente. Pulsa **Más información → Ejecutar de todas formas**.

---

## ✨ Todo lo que puede hacer tu mascota

### 🐾 Mascotas
- **3 especies**: 🐸 Rana, 🦀 Cangrejo y 🐦 Pelícano (solo él puede pescar).
- **Color personalizado** con deslizadores R, G y B en vivo.
- **Nombre propio** de hasta 16 letras; se puede cambiar solo durante los **5 primeros
  minutos** de vida (después ya se queda).
- Hasta **5 mascotas** conviviendo a la vez, con un menú para cambiar entre ellas.
- Cada mascota tiene su **propio reloj**: las que no ves también envejecen, comen y mueren.

### 📊 Los 4 medidores
| Medidor | Qué pasa con el tiempo | Cómo mejorarlo |
| --- | --- | --- |
| ❤️ **Felicidad** | Baja sola; más rápido si tiene hambre, está sucia o cansada | Acariciarla, jugar, limpiar, pescar, comer |
| 🍽️ **Hambre** | Sube (cuanto más alta, más hambrienta) | Comida o pescado |
| ⚡ **Energía** | Baja sola | Dormir 10 minutos |
| 🧼 **Suciedad** | Sube sola | Botón Limpiar |

La app te avisa con una cuenta atrás: **"Debe comer en 20 h 59 min o morirá"**.

### 🍎 Comida (4 bocados)
| Comida | Precio | Quita de hambre |
| --- | ---: | ---: |
| 🪱 Gusano | 10 monedas | 45 |
| 🪰 Mosca | 7 monedas | 28 |
| 🍎 Manzana | 5 monedas | 18 |
| 🍓 Fresa | 3 monedas | 9 |

Comer **reinicia el contador de las 24 horas**. Empiezas con **20 monedas**.

### 🪨 Piedra, papel o tijera
- Cada ronda gasta **5 de energía**.
- **Ganar**: +20 monedas y +10 de felicidad · **Empatar**: +3 · **Perder**: +2.
- Lleva un marcador de victorias, empates y derrotas por mascota.

### 🎣 Pesca (solo el pelícano)
- **3 zonas**: 🏖️ Orilla (3 de energía), 🌊 Mar (5) y 🕳️ Abismo (8).
- Minijuego de **dial giratorio**: pulsa **¡TIRAR!** cuando la aguja cruce la zona verde.
- **3 fallos** y el hilo se rompe: el pez escapa.
- Los peces raros piden **más aciertos**, tienen la **zona más pequeña** y la aguja va
  **más rápido**.
- **22 capturas**: 19 peces y tesoros + 3 objetos de basura (bota, lata…).
- **5 rarezas**: Común, Poco común, Raro, Épico y Legendario (¡calamar gigante y pez
  dragón dorado!).
- Algunos peces **solo salen de noche** (20:00 – 07:00): anguila, calamar, medusa y
  calamar gigante.
- Cada ejemplar tiene **tamaño aleatorio en cm** que cambia su valor y lo que sacia.
- Al pescar decides: **Comer**, **Vender**, **Guardar en el cubo** (6 huecos) o **Soltar**.
- **Diario de capturas** con nº de veces y récord de tamaño de cada especie.

### 🛍️ Tienda de accesorios (10 artículos)
Pajarita (30) · Gorra (50) · Gafas redondas (60) · Bigote (80) · Bigote Chaplin (90) ·
Barba (100) · Gafas de sol (120) · Chistera (200) · Barba blanca (300) · **Corona (500)**.

Se llevan en **5 huecos** (gorro, gafas, bigote, barba y cuello): solo uno por hueco.
Los accesorios comprados **se conservan aunque empieces de 0**.

### ⚰️ Muerte, revivir y registro
- Si pasan **24 horas sin comer**, la mascota muere (aunque la app estuviera cerrada).
- **Revivir** cuesta **1000 monedas** y la deja con hambre 50, felicidad 50, energía 100.
- O puedes **empezar de 0** con otra mascota.
- El **Registro** guarda a todas: nombre, especie, días vividos, comidas y si fue
  revivida.

---

## 🖼️ Capturas

| Pantalla principal | Adopción |
| --- | --- |
| <img src="docs/capturas/01-principal.png" width="360" alt="Pantalla principal" /> | <img src="docs/capturas/02-adopcion.png" width="360" alt="Adopción" /> |

| Comida | Piedra, papel o tijera |
| --- | --- |
| <img src="docs/capturas/03-comida.png" width="360" alt="Comida" /> | <img src="docs/capturas/04-ppt.png" width="360" alt="Piedra, papel o tijera" /> |

| Pesca · zonas | Pesca · dial |
| --- | --- |
| <img src="docs/capturas/05-pesca.png" width="360" alt="Pesca" /> | <img src="docs/capturas/06-pesca-dial.png" width="360" alt="Dial de pesca" /> |

| Pesca · captura | Pesca · cubo |
| --- | --- |
| <img src="docs/capturas/07-pesca-captura.png" width="360" alt="Captura" /> | <img src="docs/capturas/08-pesca-cubo.png" width="360" alt="Cubo" /> |

| Pesca · cubo lleno | Pesca · diario |
| --- | --- |
| <img src="docs/capturas/08b-pesca-cubo-2.png" width="360" alt="Cubo lleno" /> | <img src="docs/capturas/09-pesca-diario.png" width="360" alt="Diario de pesca" /> |

| Tienda | Tienda · más artículos |
| --- | --- |
| <img src="docs/capturas/10-tienda.png" width="360" alt="Tienda" /> | <img src="docs/capturas/10b-tienda-2.png" width="360" alt="Tienda 2" /> |

| Registro de mascotas | Muerte y revivir |
| --- | --- |
| <img src="docs/capturas/11-registro.png" width="360" alt="Registro" /> | <img src="docs/capturas/12-muerte.png" width="360" alt="Muerte" /> |

| Varias mascotas | Durmiendo |
| --- | --- |
| <img src="docs/capturas/13-mascotas.png" width="360" alt="Mascotas" /> | <img src="docs/capturas/14-dormida.png" width="360" alt="Durmiendo" /> |

---

## 🛠️ Instalación

### Opción A · Usar el portable (lo más fácil)
1. Descarga [Rani-gotchi-lite-portable-1.0.0.exe](https://github.com/dantesj2004-blip/rani-gotchi-lite/releases/latest/download/Rani-gotchi-lite-portable-1.0.0.exe).
2. Haz doble clic. No hace falta instalar nada.
3. Si SmartScreen avisa, elige **Más información → Ejecutar de todas formas**.

### Opción B · Ejecutar desde el código (desarrollo)

**Requisitos:** [Node.js](https://nodejs.org/) 18 o superior (probado con Node 24) y npm.

```bash
# 1. Clona el repositorio
git clone https://github.com/dantesj2004-blip/rani-gotchi-lite.git
cd rani-gotchi-lite

# 2. Instala las dependencias
npm install

# 3. Arranca la aplicación
npm start
```

### Compilar tu propio portable

```bash
npm run build:portable
```

El `.exe` aparece en `dist/Rani-gotchi-lite-portable-1.0.0.exe`.
También puedes generar solo la carpeta desempaquetada con `npm run build:dir`.

---

## 🎮 Controles

| Acción | Cómo |
| --- | --- |
| Acariciar | Clic en la mascota |
| Abrir menú de comidas | Botón **Alimentar** |
| Jugar | Botón **Jugar** → PPT o Pesca (según la especie) |
| Dormir / despertar | Botón **Dormir** (10 min, o despertarla antes) |
| Limpiar | Botón **Limpiar** (+3 monedas si estaba sucia) |
| Tienda | Botón **Tienda** |
| Registro | Botón **Registro** |
| Cambiar de mascota | Clic en su nombre (arriba a la izquierda) |
| Renombrar | Botón ✏️ junto al nombre (solo los primeros 5 min) |
| Tirar en la pesca | Botón **¡TIRAR!** o la barra espaciadora |

---

## 💾 ¿Dónde se guarda la partida?

La partida se guarda sola después de cada acción y cada segundo de reloj, en:

```text
%APPDATA%\Rani-gotchi lite\partida.json
```

Se guarda **todo**: mascotas, monedas, medidores, relojes, cubo, diario de pesca,
accesorios comprados y registro. Si el archivo no existe, la app arranca en la pantalla
de adopción. (En navegador, como alternativa, se usa `localStorage`.)

---

## 📁 Estructura del proyecto

```text
rani-gotchi-lite/
├── main.js                  # Proceso principal de Electron (ventana 480×480 y guardado)
├── preload.js               # Puente seguro para leer/escribir la partida
├── src/
│   ├── index.html           # Estructura de todas las pantallas
│   ├── estilos.css          # Estilos, animaciones y pixel-art
│   ├── assets/              # Iconos y comidas en SVG
│   └── scripts/
│       ├── app.js           # Arranque, reloj y repintado
│       ├── config.js        # Todos los números del juego (comidas, ritmos, rarezas…)
│       ├── state.js         # Forma de los datos y creación de mascotas
│       ├── engine.js        # Reglas: cuidar, morir, revivir, pesca, tienda
│       ├── storage.js       # Guardado en disco o localStorage
│       ├── sprites.js       # Generador de sprites de las 3 especies
│       ├── adopcion.js      # Pantalla de adopción (especie, nombre, color)
│       ├── ppt.js           # Minijuego piedra, papel o tijera
│       ├── pesca.js         # Minijuego de pesca con dial
│       ├── peces.js         # Catálogo de 22 peces + generador de dibujos
│       ├── cosmeticos.js    # Catálogo de la tienda y sus dibujos
│       ├── logros.js        # Pantalla de la tienda
│       ├── registro.js      # Registro / cementerio
│       └── ui.js            # Utilidades de interfaz
├── build/icon.png           # Icono de la aplicación
├── docs/
│   ├── GUIA-DE-JUEGO.md     # Guía completa de mecánicas
│   └── capturas/            # Capturas usadas en este README
├── package.json
└── LICENSE
```

---

## 🧰 Tecnología

- **Electron** 45 (proceso principal + preload con `contextIsolation`).
- **Vanilla JS** con módulos ES: sin frameworks, sin dependencias en tiempo de ejecución.
- **CSS** propio con animaciones y `image-rendering: pixelated`.
- **SVG generado por código** para los sprites y los peces (nada de imágenes pesadas).
- **electron-builder** para el portable de Windows x64.

---

## 📖 Más información

La guía completa de mecánicas, tabla de peces, rarezas, precios y reglas está en
**[docs/GUIA-DE-JUEGO.md](docs/GUIA-DE-JUEGO.md)**.

---

## 📄 Licencia

Distribuido bajo la licencia **MIT**. Consulta [LICENSE](LICENSE).

Hecho con cariño (y muchas moscas) por **Dante** · 2026
