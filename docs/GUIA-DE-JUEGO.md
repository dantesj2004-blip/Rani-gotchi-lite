# 📖 Guía de juego · Rani-gotchi lite

Todo lo que hay dentro del juego, explicado con sus números reales (los mismos que están
en `src/scripts/config.js`). Si quieres cambiar el equilibrio, ese es el archivo.

---

## Índice

1. [Primeros pasos](#1-primeros-pasos)
2. [Adopción: especie, nombre y color](#2-adopción-especie-nombre-y-color)
3. [Los medidores](#3-los-medidores)
4. [Acciones de cuidado](#4-acciones-de-cuidado)
5. [Comida](#5-comida)
6. [Piedra, papel o tijera](#6-piedra-papel-o-tijera)
7. [Pesca](#7-pesca)
8. [Catálogo de peces](#8-catálogo-de-peces)
9. [Tienda de accesorios](#9-tienda-de-accesorios)
10. [Muerte, revivir y registro](#10-muerte-revivir-y-registro)
11. [Varias mascotas](#11-varias-mascotas)
12. [Guardado](#12-guardado)
13. [Trucos y estrategia](#13-trucos-y-estrategia)

---

## 1. Primeros pasos

Al abrir la app por primera vez verás la pantalla de **adopción**. Elige especie, color y
nombre, y empiezas con **20 monedas**.

La ventana mide **480 × 480 px**, no se puede redimensionar y el juego sigue corriendo
aunque la minimices: el reloj usa la hora real del sistema, así que si cierras la app
durante dos horas, al volver tu mascota tendrá dos horas más de hambre.

La pantalla principal tiene:

- **Nombre** (arriba a la izquierda) → abre el menú para cambiar de mascota.
- ✏️ → renombrar (solo los primeros 5 minutos).
- **Chip de días** → días completos que ha vivido.
- **Chip de monedas** → tu dinero actual.
- **Escenario** → tu mascota, su estado de ánimo y los mensajes.
- **4 barras**: Felicidad, Hambre, Energía y Suciedad.
- **Aviso** con la cuenta atrás: *"Debe comer en X h Y min o morirá"*.
- **6 botones**: Alimentar, Jugar, Dormir, Limpiar, Tienda y Registro.

---

## 2. Adopción: especie, nombre y color

### Especies

| Especie | Emoji | Color por defecto | Particularidad |
| --- | --- | --- | --- |
| **Rana** | 🐸 | `#8ec37d` (verde) | La clásica |
| **Cangrejo** | 🦀 | `#e26248` (rojo) | Otra silueta, mismas reglas |
| **Pelícano** | 🐦 | `#ecece4` (blanco) | **El único que puede pescar** |

Los accesorios se colocan un poco más abajo en el pelícano (tiene el cuello largo), para
que le queden bien puestos.

### Nombre
- Máximo **16 letras**.
- No puede repetirse entre tus mascotas.
- Si lo dejas vacío, se llama **Rani**.
- **Solo se puede cambiar durante los 5 primeros minutos** de vida de esa mascota.

### Color
Tres deslizadores **R, G y B** (0–255) con vista previa en directo y su código HEX. El
color se guarda con la mascota y se usa en todos sus sprites.

---

## 3. Los medidores

Todos van de **0 a 100**.

| Medidor | Empieza en | Cambio por minuto | Qué significa |
| --- | ---: | --- | --- |
| ❤️ Felicidad | 100 | **−0,06** | Si baja, se pone triste |
| 🍽️ Hambre | 0 | **+0,12** | Cuanto más alta, más hambrienta (100 = se muere de inanición) |
| ⚡ Energía | 100 | **−0,06** | Se gasta jugando, pescando y con el tiempo |
| 🧼 Suciedad | 0 | **+0,06** | Sube sola; limpiar la baja a 0 |

### La felicidad baja más rápido si…
- Tiene **hambre > 70** → −0,08 extra por minuto.
- Está **sucia > 70** → −0,08 extra por minuto.
- Tiene **energía < 20** → −0,05 extra por minuto.

Es decir: en el peor caso pierde **0,27 de felicidad por minuto**.

### Mientras duerme (10 minutos)
| Medidor | Cambio por minuto |
| --- | --- |
| ⚡ Energía | **+10** (llena la barra en 10 min) |
| 🍽️ Hambre | +0,05 (le da menos hambre que despierta) |
| 🧼 Suciedad | +0,03 |
| ❤️ Felicidad | No baja |

### Estados de ánimo
| Estado | Cuándo |
| --- | --- |
| **Muerta** | Ha pasado el límite de 24 h sin comer |
| **Durmiendo** | Está en pleno sueño de 10 min |
| **Hambrienta** | Hambre ≥ 80 |
| **Sucia** | Suciedad ≥ 80 |
| **Cansada** | Energía ≤ 15 |
| **Contenta** | Felicidad ≥ 60 |
| **Normal** | El resto |

---

## 4. Acciones de cuidado

| Acción | Efecto | Condición |
| --- | --- | --- |
| **Acariciar** (clic en la mascota) | +0,5 de felicidad | Estar despierta y viva |
| **Alimentar** | Quita hambre según la comida y **reinicia el contador de 24 h** | Tener monedas y estar despierta |
| **Limpiar** | Suciedad a 0 | — |
| **Limpiar** (si estaba sucia ≥ 20) | Además **+3 monedas** y +5 de felicidad | Suciedad ≥ 20 antes de limpiar |
| **Dormir** | Duerme **10 minutos**: +10 de energía por minuto | Estar despierta |
| **Despertar** | Termina el sueño antes de tiempo | Estar durmiendo |

> Limpiar cuando la suciedad es menor de 20 **no da monedas**: así no se puede farmear
> pulsando el botón sin parar.

Mientras duerme **no puede hacer nada más**: ni comer, ni jugar, ni pescar, ni ir a la
tienda. Pero **sí sigue la cuenta de las 24 horas**, así que no la dejes dormida un día
entero.

---

## 5. Comida

| Comida | Precio | Quita de hambre | Monedas por punto |
| --- | ---: | ---: | ---: |
| 🪱 **Gusano** | 10 | 45 | 0,22 |
| 🪰 **Mosca** | 7 | 28 | 0,25 |
| 🍎 **Manzana** | 5 | 18 | 0,28 |
| 🍓 **Fresa** | 3 | 9 | 0,33 |

Curiosamente, **la fresa es la más eficiente por moneda**… pero llena muy poco. El gusano
es el que más hambre quita de golpe. Elige según tu prisa y tu cartera.

Comer siempre:
1. Cobra el precio.
2. Baja el hambre (sin pasar de 0).
3. **Reinicia `ultimaComida`** → la cuenta de las 24 h vuelve a empezar.
4. Suma 1 al contador de comidas de esa mascota (sale en el registro).

---

## 6. Piedra, papel o tijera

| Concepto | Valor |
| --- | --- |
| Coste por ronda | **5 de energía** |
| Ganar | **+20 monedas**, +10 de felicidad |
| Empatar | +3 de felicidad |
| Perder | +2 de felicidad |

- Cada mascota lleva su propio marcador de **ganadas / empatadas / perdidas**.
- La energía se gasta **aunque pierdas**, así que no es una fuente infinita de monedas:
  tendrás que alternar con dormir.
- Si te quedas sin energía, la app te lo dirá y no te dejará seguir.

Es la forma más rápida de conseguir monedas al principio (20 por victoria frente a las 3
de limpiar).

---

## 7. Pesca

> **Solo el pelícano puede pescar.** Si tu mascota es rana o cangrejo, el botón *Jugar*
> abre directamente el piedra, papel o tijera.

### 7.1 Las zonas

| Zona | Icono | Energía por lanzamiento | Peces disponibles |
| --- | --- | ---: | --- |
| **Orilla** | 🏖️ | 3 | 7 |
| **Mar** | 🌊 | 5 | 6 + cofre |
| **Abismo** | 🕳️ | 8 | 6 + cofre |

Más lejos = más energía, pero peces mucho más valiosos.

### 7.2 Cómo va una partida de pesca

1. Eliges zona y pulsas **Lanzar caña** (se gasta la energía).
2. La boya se queda esperando entre **1,5 y 4 segundos**.
3. **¡Pica!** (aviso de 0,7 s).
4. Aparece el **dial**: una aguja gira y tienes que pulsar **¡TIRAR!** (o la barra
   espaciadora) justo cuando pasa por la **zona verde**.
5. Aciertas → cuenta como golpe. Fallas → pierdes un trozo de hilo (**3 fallos** y el pez
   se escapa).
6. Si lo consigues, eliges qué hacer con la captura.

Hay un margen de **±3°** a cada lado de la zona verde para que sea justo.

### 7.3 Rarezas y dificultad del dial

| Rareza | Probabilidad (peso) | Aciertos | Zona verde | Velocidad | Felicidad al pescarlo |
| --- | ---: | ---: | ---: | ---: | ---: |
| **Común** | 60 | 1 | 84° | 150 °/s | +2 |
| **Poco común** | 25 | 2 | 62° | 185 °/s | +4 |
| **Raro** | 10 | 3 | 48° | 220 °/s | +6 |
| **Épico** | 4 | 3 | 38° | 255 °/s | +9 |
| **Legendario** | 1 | 4 | 32° | 285 °/s | +15 |
| **Basura** | 12 % aparte | 1 | 110° | 130 °/s | 0 |

Los pesos se aplican **solo entre los peces disponibles en esa zona y a esa hora**, así
que la probabilidad real de un legendario depende de cuántos candidatos haya.

### 7.4 Noche y basura

- **De noche (20:00 – 07:00)** aparecen especies extra: anguila, calamar, medusa luminosa
  y calamar gigante.
- Con un **12 %** de probabilidad, en cualquier zona y a cualquier hora, sale **basura**
  (bota vieja o lata oxidada). Casi no vale nada… pero cuenta para el diario.

### 7.5 Tamaño y valor

Cada ejemplar sale con un tamaño aleatorio entre el mínimo y el máximo de su especie
(con tendencia a los pequeños). El tamaño cambia dos cosas:

- **Valor al venderlo**: factor de **0,75 a 1,25** sobre el valor base.
- **Cuánto sacia al comerlo**: el mismo factor, redondeado (mínimo 1).

### 7.6 Qué hacer con la captura

| Opción | Qué hace |
| --- | --- |
| **Comer** | Baja el hambre y **reinicia el contador de 24 h**. No se puede con peces no comestibles (pez globo, medusa, cofre, basura) |
| **Vender** | Da monedas al instante |
| **Guardar** | Lo mete en el **cubo** (máximo **6 peces**) |
| **Soltar** | Lo devuelve al agua, sin premio |

Ojo: para comer un pez hace falta tener **al menos 5 de hambre**; si está lleno, el
pelícano lo rechaza.

### 7.7 El cubo

- Capacidad: **6 peces** por pelícano (cada mascota tiene el suyo).
- Desde la pestaña **Cubo** puedes ver cada pez, comértelo, venderlo individualmente o
  **Vender todo**.

### 7.8 El diario

La pestaña **Diario** guarda, para cada especie descubierta:

- **Cuántas veces** la has pescado.
- **El ejemplar más grande** (récord en cm).
- El contador **X / 22** de especies descubiertas.

El diario es **común a todas tus mascotas**: lo que pesques con un pelícano queda
apuntado aunque cambies de mascota.

---

## 8. Catálogo de peces

22 capturas en total. `cm` es el rango de tamaño, `valor` las monedas base al vender y
`sacia` el hambre que quita al comerlo (0 = no se come).

### 🏖️ Orilla

| Pez | Rareza | Zonas | Cuándo | cm | Valor | Sacia |
| --- | --- | --- | --- | ---: | ---: | ---: |
| Sardina | Común | Orilla, Mar | Siempre | 12–22 | 3 | 6 |
| Boquerón | Común | Orilla | Siempre | 8–15 | 2 | 4 |
| Carpa | Común | Orilla | Siempre | 25–60 | 5 | 12 |
| Perca | Poco común | Orilla | Siempre | 20–40 | 8 | 14 |
| Anguila | Poco común | Orilla | **Noche** | 40–90 | 10 | 16 |
| Pez payaso | Raro | Orilla | Siempre | 6–11 | 20 | 5 |
| Koi | Raro | Orilla | Siempre | 30–70 | 24 | 14 |

### 🌊 Mar

| Pez | Rareza | Zonas | Cuándo | cm | Valor | Sacia |
| --- | --- | --- | --- | ---: | ---: | ---: |
| Dorada | Común | Mar | Siempre | 25–50 | 7 | 12 |
| Atún | Poco común | Mar | Siempre | 60–150 | 14 | 28 |
| Pez globo | Poco común | Mar | Siempre | 15–30 | 18 | **0** (venenoso) |
| Calamar | Poco común | Mar | **Noche** | 25–60 | 16 | 20 |
| Raya | Raro | Mar | Siempre | 60–150 | 28 | 30 |
| Pez espada | Épico | Mar | Siempre | 150–300 | 48 | 40 |

### 🕳️ Abismo

| Pez | Rareza | Zonas | Cuándo | cm | Valor | Sacia |
| --- | --- | --- | --- | ---: | ---: | ---: |
| Pez linterna | Poco común | Abismo | Siempre | 15–40 | 18 | 10 |
| Medusa luminosa | Raro | Abismo | **Noche** | 15–40 | 36 | **0** (pica) |
| Pez luna | Épico | Abismo | Siempre | 100–250 | 60 | 50 |
| Celacanto | Épico | Abismo | Siempre | 100–180 | 70 | 40 |
| Calamar gigante | **Legendario** | Abismo | **Noche** | 200–500 | **130** | 60 |
| Pez dragón dorado | **Legendario** | Abismo | Siempre | 80–200 | **150** | 45 |

### 🎁 Tesoros y basura

| Objeto | Rareza | Zonas | Cuándo | cm | Valor | Sacia |
| --- | --- | --- | --- | ---: | ---: | ---: |
| Cofre del tesoro | Raro | Mar, Abismo | Siempre | 30–50 | 40 | 0 |
| Bota vieja | Basura | Todas | Siempre | 25–35 | 1 | 0 |
| Lata oxidada | Basura | Todas | Siempre | 8–12 | 1 | 0 |

### Curiosidades del catálogo
- **Sardina**: *"Pequeña y plateada. Nunca viaja sola."*
- **Koi**: *"Dicen que trae suerte. A ti te trae monedas."*
- **Pez globo**: *"¡No se come! Es venenoso. Mejor véndelo."*
- **Celacanto**: *"Un fósil viviente. Lleva 400 millones de años esperando tu anzuelo."*
- **Calamar gigante**: *"La leyenda del abismo. Nadie te creerá."*

---

## 9. Tienda de accesorios

Se compran con monedas y se colocan automáticamente. Solo puede haber **uno por hueco**
(5 huecos: gorro, gafas, bigote, barba y cuello). Puedes **poner y quitar** los que ya
tienes cuando quieras, gratis.

| Artículo | Hueco | Precio | Aspecto |
| --- | --- | ---: | --- |
| **Pajarita** | Cuello | 30 | Roja con nudo negro |
| **Gorra** | Gorro | 50 | Azul con detalle blanco |
| **Gafas redondas** | Gafas | 60 | Montura dorada |
| **Bigote** | Bigote | 80 | Marrón y poblado |
| **Bigote Chaplin** | Bigote | 90 | Negro y pequeño |
| **Barba** | Barba | 100 | Marrón |
| **Gafas de sol** | Gafas | 120 | Negras |
| **Chistera** | Gorro | 200 | Copa alta morada con cinta roja |
| **Barba blanca** | Barba | 300 | Larga, de sabio |
| **Corona** | Gorro | 500 | Dorada con joyas |

Los accesorios **se conservan al empezar de 0** con otra mascota: son tuyos para siempre.
Los dibujos están hechos con rectángulos SVG generados por código, así que se ven igual
de nítidos a cualquier tamaño.

---

## 10. Muerte, revivir y registro

### La regla de las 24 horas
Si pasan **24 horas seguidas sin comer**, la mascota muere. Da igual que la app esté
cerrada o el ordenador apagado: al volver, se calcula la hora exacta de la muerte
(`última comida + 24 h`).

La pantalla principal muestra la cuenta atrás en todo momento. **Dormir no alimenta**, y
una comida solo reinicia el contador de esa mascota.

### Al morir
- Se muestra la pantalla de muerte con su sprite en gris.
- Se apunta una ficha en el **registro**.
- Tienes dos opciones:
  - **Revivir (1000 monedas)** → vuelve a la vida con **hambre 50, felicidad 50,
    energía 100 y suciedad 0**, y los contadores reiniciados.
  - **Empezar de 0 con otra mascota** → nueva adopción (conservas monedas, accesorios y
    diario de pesca).
- También puedes ver el registro desde ahí.

### El registro
Guarda una ficha por mascota:

- Nombre y especie (con su sprite).
- Fecha de nacimiento y de muerte.
- **Días vividos**.
- **Comidas**.
- Si fue **revivida**.

---

## 11. Varias mascotas

- Puedes tener hasta **5 mascotas** a la vez.
- Se cambia con el **menú del nombre** (arriba a la izquierda).
- La que está seleccionada es la única que se ve y la única a la que puedes cuidar.
- **Todas envejecen y tienen hambre a la vez**: si tienes 3, tendrás que ir rotándolas
  para que ninguna llegue a las 24 h sin comer.
- Cada una tiene su propio **cubo de pesca**, su **color**, su **especie** y su
  **marcador de PPT**.
- El **diario de pesca** y los **accesorios** son compartidos.

---

## 12. Guardado

- Se guarda automáticamente **después de cada acción y cada segundo** de reloj.
- Ruta en Windows: `%APPDATA%\Rani-gotchi lite\partida.json`
- Formato: un único JSON con mascotas, monedas, registro, accesorios y diario.
- Si el archivo no existe o está corrupto, la app arranca en la adopción.
- En un navegador (sin Electron) se usa `localStorage` con la misma estructura.

**Para empezar una partida nueva desde cero**: cierra la app y borra `partida.json`.

---

## 13. Trucos y estrategia

1. **Al principio, PPT es tu mina de oro.** 20 monedas por victoria y solo cuesta
   energía, que recuperas durmiendo.
2. **No dejes las barras al 100 % de hambre/suciedad**: la felicidad cae el doble de
   rápido por encima de 70.
3. **Duerme antes de cerrar la app** si vas a estar fuera: no come, pero al menos entra
   con energía y con menos hambre acumulada que despierta.
4. **El gusano es el mejor para emergencias** (45 de hambre de golpe); la fresa, para
   mantener sin gastar.
5. **Pesca de noche en el abismo** si quieres el calamar gigante (130 monedas) o el pez
   dragón dorado (150).
6. **Vende el pez globo y la medusa**: no se pueden comer.
7. **El cubo es tu nevera**: guarda 6 peces y úsalos cuando el hambre esté alta.
8. **Antes de revivir**, piensa si te compensa: 1000 monedas son muchas victorias de PPT.
9. **La corona (500) es el flex definitivo**, pero una gorra de 50 ya da estilo.
10. **Cada captura nueva del diario** da felicidad extra por rareza: pescar es también
    cuidar.

---

<div align="center">

🐸 **Que no se te muera.** 🐸

[Volver al README](../README.md)

</div>
