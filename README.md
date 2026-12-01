# Oniria REM Corporation · PWA

Prototipo académico de la PWA de Oniria. Está hecho solo con **HTML, CSS y un poco de JavaScript**, sin instalar nada.

## Cómo verla en tu computadora

0. Si la recibiste en .zip: **descomprime todo primero** (clic derecho → "Extraer todo…") en una ruta corta, por ejemplo `C:\Oniria_PWA`. Si abres `index.html` desde dentro del zip sin extraer, las imágenes no cargan.
1. Abre la carpeta `Oniria_pwa` en **VS Code**.
2. Haz clic derecho en `index.html` → **Open with Live Server**.
3. Para verla como celular: en Chrome, `F12` → ícono de teléfono (arriba a la izquierda) → elige un modelo.

> El modo sin conexión y la instalación solo funcionan con Live Server o publicada en internet (https), no abriendo el archivo con doble clic.
> Si ya habías abierto una versión anterior en la misma dirección (por ejemplo `127.0.0.1:5500`), recarga con **Ctrl + Shift + R** para que el navegador no use imágenes guardadas de la versión vieja.
> Al publicar en internet (GitHub Pages, Netlify…) los nombres de archivo distinguen mayúsculas: `Fabrica.webp` y `fabrica.webp` son archivos distintos. Usa siempre minúsculas.

## Recorrido narrativo

| Archivo | Lugar en el edificio | Piso | Estado |
|---|---|---|---|
| `index.html` | Exterior (landing + inicio de sesión) | — | Listo |
| `recepcion.html` | Recepción (hub) | PB | Listo |
| `biblioteca.html` | Biblioteca (archivo de sueños en VHS) | 1 | Listo |
| `insiders.html` | Lector del cómic *Insiders* (se abre desde la Biblioteca) | 1 | Listo |
| `bleeding-souls.html`, `dentro-del-bosque.html`, `el-umbrante.html` | Modo lectura de los libros (se abren desde la Biblioteca) | 1 | Listo |
| `proyecciones.html` | Sala de proyecciones (canales) | 2 | Listo |
| `laboratorio.html` | Laboratorio (ruleta diaria y trivia) | 3 | Listo |
| `fabrica.html` | Fábrica de sueños (acerca de nosotros) | 4 | Listo |
| `comunicaciones.html` | Sala de comunicaciones (contacto) | 5 | Listo |
| `perfil.html` | Mi perfil (avatar, logros, oniris y tu cuenta) | — | Listo |
| `terminos.html` | Términos y condiciones (pública, no pide sesión) | — | Listo |

## Qué puedes editar sin miedo

- **Textos:** directamente en los archivos `.html`.
- **Menú, pisos del elevador y pie de página:** la lista `PISOS` al inicio de `js/navegacion.js`. Para abrir una sala nueva, escribe su archivo en `url` (por ejemplo `url: 'biblioteca.html'`). Se actualiza en todas las páginas a la vez.
- **Colores y tipografías de todo el sitio:** `css/base.css` (sección "PALETA DE ONIRIA").
- **Botones, ventanas y formularios:** `css/componentes.css`.
- **Estilos de una sola página:** `css/landing.css`, `css/recepcion.css`, `css/fabrica.css`, `css/comunicaciones.css`.
- **Cintas de la Biblioteca:** la lista `CINTAS` al inicio de `js/biblioteca.js` (título, categoría, año, minutos, sinopsis, color y arte). Las pestañas están en `CATEGORIAS` y las combinaciones de color en `COLORES`. Los títulos de los lomos y portadas se acomodan solos.
- **Tamaño de las cintas:** `--H` en `css/biblioteca.css`. Todo lo demás se calcula a partir de ahí.
- **Correo del estudio para el formulario:** `CORREO_ESTUDIO` al inicio de `js/contacto.js`. Mientras esté vacío, el envío es simulado.

## Qué NO hace falta tocar

Todos los demás archivos de `js/` y casi todo `sw.js`. Están comentados por si quieren entenderlos.

## Crear una sala nueva

1. Copia `fabrica.html` y renómbrala (por ejemplo `biblioteca.html`).
2. Cambia `data-pagina="fabrica"` del `<body>` por `data-pagina="biblioteca"` y el contenido de `<main>`.
3. Crea su `css/biblioteca.css` y cámbialo en el `<link>`.
4. En `js/navegacion.js` escribe `url: 'biblioteca.html'` en su piso.
5. En `recepcion.html` cambia su tarjeta de `<div class="sala sala--cerrada">` a `<a class="sala" href="biblioteca.html">`.
6. Agrega los archivos nuevos a la lista de `sw.js` y sube la `VERSION`.

## Imágenes

Los originales que entregan (`.png`, `.jpg`) se quedan como respaldo. La página usa las versiones `.webp` con el **mismo nombre**, que pesan mucho menos.

Para reemplazar una imagen: conviértela a `.webp` en [squoosh.app](https://squoosh.app) con el mismo nombre y tamaño, y guárdala en la misma carpeta.

| Carpeta | Qué hay | Tamaño en la página |
|---|---|---|
| `assets/img/exterior/` | 12 capas del landing (01 = frente, 12 = cielo) | 1920 × 1080 |
| `assets/img/recepcion/` | Tarjetas de salas (600 × 800), portada (1600 × 667), tapiz (512 × 512), capas del destacado (1100 × 1100) | |
| `assets/img/fabrica/` | Proceso animado, banner (1200 × 467), fondo (1920 × 1080) | |
| `assets/img/comunicaciones/` | Fondo (1920 × 1080) e íconos (96 × 96) | |

**Video de la recepción:** `recepcion_portada_web.mp4` (versión ligera, 1280 × 720, sin audio). Si no carga o no hay internet, se ve `recepcion_portada.webp`.

## Animaciones

- **Landing:** `data-profundidad` (cuánto se mueve con el mouse) y `--pos-movil` (qué parte se ve en celular) en `index.html`.
- **Portada (landing):** textos y tarjetas de pisos en `index.html`. El polvo de luz se ajusta en `CONFIG_POLVO` de `js/polvo.js` (cantidad, empuje del mouse y hacia dónde se arremolina al pasar por "Entrar a Oniria"). El sonido ambiente se genera en el navegador (`js/ambiente.js`, notas y volumen) y siempre empieza apagado. El avance usa `recepcion_portada_web.mp4`.
- **Recepción:** el vestíbulo usa el mismo video, polvo de luz (`data-puerta-x/y` en el `<canvas>` de `recepcion.html` dice hacia dónde se arremolina) y fichas con tu progreso. Las insignias de las tarjetas y el botón del día (ruleta → trivia → avatar) los calcula `js/recepcion.js`. Los botones dorados y de vidrio, la bocina y las tarjetas de pisos son piezas compartidas en `css/componentes.css`.
- **Destacado (El Umbrante):** la entrada del edificio en capas (`assets/img/recepcion/destacado_*.webp`, todas de 1100 × 1100): cielo, tres planos de ciudad, el marco con la hoja fija, la puerta, la luz, el Umbrante y la nube. Al bajar por la recepción se abre la puerta y el Umbrante entra a dar la bienvenida. Los tiempos y el orden de las capas se ajustan en `css/recepcion.css`.
- **Proceso de la Fábrica:** ciclo de 7 segundos. Nube → flecha → fábrica → flecha → productos. Las posiciones están en `css/fabrica.css`.
- **Biblioteca:** estante infinito de cintas. La del centro gira y muestra su portada; se cambia con clic, flechas, pestañas, rueda del mouse, arrastrando o con ← →. Al abrir una cinta, una hoja crece desde la portada y el póster aparece como manchas de tinta. Las imágenes se pintan en dos tonos con la paleta (filtros `duo-…`), así que cualquier arte combina.
- **Aparecer al bajar:** agrega `data-aparecer` a cualquier elemento.
- Si el dispositivo tiene activado **"reducir movimiento"**, todo se queda quieto.

## Modo sin conexión (importante al publicar cambios)

Cada vez que publiquen una versión nueva, abran `sw.js` y suban `VERSION` (`oniria-v2` → `oniria-v3`). Si agregan páginas o imágenes, añádanlas a la lista `ARCHIVOS`. El video no se guarda (pesa mucho); sin internet se ve la imagen de portada.

Mientras programan con Live Server, si no ven un cambio: `F12` → pestaña **Application** → **Service workers** → marquen **Update on reload**.

## Tokens y billetera (simulados)

- **Valores de la economía:** `CONFIG_ECONOMIA` al inicio de `js/economia.js` (costos, paquetes en MXN, tabla de la ruleta, trivia, topes diarios y bonos).
- **Costos:** cómic 50 y novela 40 por capítulo (el **primero es gratis**), experiencia 40, animación 100, ilustración 15, accesorio común 20 y raro 30.
- **Paquetes (pago simulado):** Básico $50 → 100, Medio $150 → 350, Grande $250 → 650. Máximo 3 compras al día.
- **Gratis en el Laboratorio:** ruleta (1 giro al día, 5 a 50 tokens, promedio 12) y trivia (5 preguntas al día, 3 tokens por acierto).
- **Bonos de una sola vez:** 50 de bienvenida y 10 por cada logro.
- El saldo aparece en la barra; al tocarlo se abre la billetera con la compra y el historial.
- Todo se guarda en el navegador, por correo de usuario. Para empezar de cero en una prueba: `F12` → Application → Local Storage → borrar `oniria-economia:…`.

**Logros:** la lista `LOGROS` de `js/logros.js` (8 logros, +10 tokens cada uno, una sola vez). Al ganar uno aparece un aviso animado abajo al centro. Se ven en el Laboratorio.

**Avatar:** `js/avatar.js` (colores en `COLORES_AVATAR`, piezas en `PIEZAS_AVATAR`). Se edita en el Laboratorio y aparece en el botón de usuario de la barra. Las piezas son gratis, con tokens (común 20, raro 30) o se ganan con logros. Es solo cosmético.

**Canales (Sala de proyecciones):** la lista `CANALES` de `js/proyecciones.js`. Cada canal elige un tema (`frutiger`, `oniria`, `vhs`) definido en `css/proyecciones.css`. Para ver un video dentro de la página, agreguen su ID de YouTube (`youtube: '...'`); con eso también se usa su miniatura real (sin internet queda la portada de texto). La foto de cada canal va en `assets/img/canales/` (cuadrada, 256 px, .webp) y se agrega a `sw.js`. El tema Frutiger tiene animaciones (sol, nubes, cintas de luz, burbujas que suben, siguen el mouse y se revientan al tocarlas); se apagan solas si el sistema pide reducir movimiento.

**Catálogo de la Biblioteca:** la lista `CINTAS` de `js/biblioteca.js` (títulos, sinopsis y la nota corta de cada ilustración).

## Velocidad

Medido con red 4G lenta y celular de gama media (sin caché, servidor con compresión como GitHub Pages): la Biblioteca muestra su contenido principal en ~2.4 s (meta: menos de 3 s).

- El estante usa **miniaturas** (`assets/img/biblioteca/<id>.webp`, máx. 420 px, ya recortadas). Si agregan una pieza nueva, hagan su miniatura en squoosh.app y pónganla en `arte.mini`.
- Las animaciones se duermen cuando no se ven o no se mueven (ahorran batería).

## Inicio de sesión

Para registrarse hay que aceptar los términos. La cuenta (nombre y correo) se guarda en IndexedDB, en el navegador; las contraseñas no se guardan ni se envían. Para iniciar sesión, la cuenta debe existir en ese navegador. Para salir: menú de usuario o elevador → "Salir del edificio".

## Base de datos (IndexedDB)
Las cuentas se guardan en **IndexedDB**, la base de datos del navegador (no hay servidor):
- `js/bd.js`: abre la base `oniria` (versión 2) y ofrece el CRUD genérico (`BD.crear`, `BD.leer`, `BD.leerTodos`, `BD.buscar`, `BD.actualizar`, `BD.eliminar`, `BD.vaciar`).
  - Almacén `usuarios` (clave `correo`, índices `nombre` y `rol`): cada cuenta tiene rol `huesped` o `admin`.
  - Almacén `bitacora` (clave automática, índice `fecha`): lo que hace cada administrador.
  - Al pasar de la versión 1 a la 2, las cuentas que ya existían reciben el rol `huesped` sin perder datos.
- `js/sesion.js`: usa ese CRUD para las cuentas. **Crear** al registrarse, **leer** al iniciar sesión, **actualizar** el nombre y **eliminar** la cuenta (con todo su progreso) desde *Mi perfil → Tu cuenta* (`js/cuenta.js`).
- Para verla: `F12` → Application → IndexedDB → `oniria` → `usuarios`.
- Si el navegador no permite IndexedDB (algunos modos privados), las cuentas se guardan en localStorage como respaldo. Las cuentas creadas en versiones anteriores se pasan solas a IndexedDB.
- El progreso (tokens, logros, avatar, oniris) sigue en localStorage, una clave por correo.

## Panel de administrador (`admin.html`)
Para el equipo de Oniria y las demostraciones. Se entra desde *Mi perfil → Tu cuenta → Acceso de administrador*; con el PIN (de fábrica: `oniria2026`) la cuenta abierta recibe el rol `admin`, y desde entonces el menú de usuario muestra el enlace al panel.
- **Cuentas:** CRUD completo sobre todas las cuentas del navegador: crear cuentas de prueba, buscar, filtrar por rol (usa el índice `rol`), cambiar nombre y rol, eliminar.
- **Herramientas de demostración** por cuenta: +50 / +200 tokens, dejar en 0, *pase libre* (todo desbloqueado sin gastar), reiniciar logros, reiniciar oniris, borrar todo el progreso. Las acciones peligrosas piden un segundo toque.
- **La app:** estado del service worker y su caché, *Buscar actualización*, *Reinstalar la app* (borra la caché y el service worker) y descarga de un respaldo de las cuentas en JSON.
- **Bitácora:** cada acción queda guardada en IndexedDB.
- **Cambiar el PIN:** en `admin.html` abre la consola (`F12`) y escribe `await OniriaAdmin.huella('nuevo-pin')`; copia el resultado en `PIN_HUELLA` (arriba de `js/admin.js`). El PIN nunca se guarda tal cual, solo su huella SHA-256.
- Es una simulación: sin servidor, el panel administra solo los datos de ese navegador, y alguien con conocimientos podría darse el rol desde las herramientas del navegador. En producción los permisos se validarían en un servidor.

## Novedades
- **Recepción:** nueva escena de la entrada con la puerta que se abre; "El demonio del rencor" (Wiltmit) reemplaza a "Más allá del umbral" en la Biblioteca; video de pruebas de animación del Umbrante en el canal Oniria Estudio (extra con tokens).
- **Términos y condiciones:** para registrarse hay que marcar "He leído y acepto…"; el enlace abre los términos en una ventana con el botón "Leí y acepto". También están en `terminos.html` (página pública, no pide sesión) y enlazados en el pie de todas las páginas. El texto está en `js/terminos.js`: al cambiarlo, actualiza `version` y `fecha`. Cada cuenta guarda la versión que aceptó.
- **Videos propios:** deben ser **MP4 (H.264)**; los `.mov` no se reproducen en la mayoría de los navegadores. El video de Recepción (`recepcion_portada_web.mp4`) es el bucle de 10 s sin la parte negra; los del canal Oniria Estudio están en `assets/img/canales/` con su miniatura (`imagen` en `CANALES`, `js/proyecciones.js`). Se quitó el canal invitado de prueba.
- **Comunicaciones como radio:** el formulario vive dentro de la radio. El cuerpo (`assets/img/comunicaciones/radio/cuerpo.webp`) se estira con `border-image`, así que crece con el formulario sin deformar las esquinas; antena, perillas, bocina, botones y patas son piezas sueltas en la misma carpeta. El tamaño general se ajusta con `--r` en `.consola` (`css/comunicaciones.css`: 0.72 en computadora, 0.6 en tableta, 0.4 en celular). La bocina vibra cuando el mensaje está listo. Fondo nuevo: `comunicaciones_fondo.webp` (1920×1080).
- **Laboratorio sin imagen de fondo:** usa el mismo fondo que el resto de las salas.
- **Fábrica de nubes:** la imagen nueva (`assets/img/fabrica/fabrica_nubes.webp`) se usa en Misión y Visión, en la foto de "El estudio" (`fabrica_nubes_banner.webp`, 1200×675) y en la cinta "Fábrica de nubes" de la Biblioteca. `fabrica_fondo.webp` y `fabrica_banner.webp` se conservan (fondos de avatar y la cinta "Ciudad esmeralda").
- **El Umbrante** (`el-umbrante.html`): ya no es una "experiencia" de prueba sino el relato de Dariel Bárcenas Orozco, con el mismo modo lectura que los otros libros. Su id en la Biblioteca es `el-umbrante` (el botón de Recepción lleva ahí). La pestaña "Experiencia" se oculta sola mientras no haya piezas de ese tipo.
- **Texto justificado** en el modo lectura: la columna queda pareja a los dos lados (`css/lectura.css`, regla `.prosa p`).
- **Explora el universo de Oniria:** al terminar un libro (y el último episodio de Insiders) aparecen las promos de los demás libros. La lista está en `UNIVERSO`, al inicio de `js/explora.js`; las imágenes en `assets/img/promos/` (560×747).
- **Oniris escondidos:** hay nubes falsas en La Fábrica (humo), el Laboratorio y Proyecciones (cartón). Al tocarlas se deshacen y aparece un oniris: 5 tokens cada uno (una sola vez) y los logros "Ojos de soñador" y "Cazador de oniris". Se ven en el Perfil, en "Hogar de los Oniris", con pistas de los que faltan. Lista, frases y pistas en `ONIRIS` (`js/oniris.js`); el premio en `PREMIO_ONIRIS`; la posición de cada nube al final del bloque "ONIRIS ESCONDIDOS" de `css/componentes.css`. Para esconder uno en otra página: `<div class="escondite escondite--mi-lugar" data-oniris="id"></div>` y carga `js/oniris.js`.
- **Ritual del bosque (secreto):** en la Biblioteca, al abrir la ficha de "Dentro del bosque" se puede bajar un poco más. Entre la oscuridad, un oniris blanco entre dos velas; al bajar se encienden y la oniris curiosa se asoma desde el árbol de nube. Tocar a cada uno cuenta como encontrarlo. HTML en `biblioteca.html` (sección `ritual`), estilos al final de `css/biblioteca.css`.
- **Modo lectura** (`bleeding-souls.html?cap=1`, `dentro-del-bosque.html`): papel `#f4f0e8`, tinta `#29232d` y letra Literata. Arriba va la ilustración del libro, el capítulo, la autoría y los minutos de lectura; hay índice de capítulos y botones para agrandar la letra. Al final del último capítulo aparecen los créditos. El texto de cada libro está en `js/libros/<libro>.js` y el diseño en `css/lectura.css`. Para un libro nuevo: copia uno de esos dos HTML, cambia el `<script src="js/libros/…">` y agrégalo a `CINTAS` en `js/biblioteca.js` con `pagina` en cada capítulo.
- **Portadas propias** en la Biblioteca: si una pieza tiene `arte.portada` (900×1200), el estante muestra esa portada tal cual en lugar de dibujar una.
- **Logos oficiales** (SVG) en la barra, el landing y la ficha; favicon e íconos de la app actualizados desde el paquete de logotipo.
- **Insiders** (`insiders.html?cap=1`, `?cap=2`): reemplaza a «Visitantes de medianoche». Cada escena es un cuadro hecho con las capas del equipo que se mueven a distinta velocidad al bajar (parallax), y los textos pasan por encima. Las escenas, capas y textos están en `js/insiders.js` (lista `EPISODIOS`); las imágenes, en `assets/img/biblioteca/insiders/cap1` y `cap2` ya convertidas a WebP. El episodio 1 es gratis y el 2 cuesta 50 tokens (se desbloquea en la Biblioteca o en la misma página). **El texto de la historia es un borrador**: el guion final es del equipo.
- **Mi perfil** (`perfil.html`): se abre tocando tu personaje en la esquina → "Mi perfil y avatar". Ahí están el editor del avatar, los logros y tus últimos movimientos de tokens.
- **Cazasueños** (Laboratorio): videojuego de 45 s. Ajustes en `JUEGO` de `js/cazasuenos.js`; premios en `CONFIG_ECONOMIA.juego` y `topes.juego` de `js/economia.js`.
- **Proyecciones estilo streaming:** cartelera que rota, accesos por canal y filas ("Lo más nuevo", "Cortos más vistos"). Todo sale de la lista `CANALES`.
- **Barra de navegación:** píldora con marcador que se desliza; se compacta al bajar y se esconde (regresa al subir).
- **Tokens en Proyecciones:** ganas 2 tokens por ver un video 1 minuto (máximo 5 al día), apoyas a un canal con 5/10/25 tokens (al llegar a 30 ganas la insignia de fan y el logro "Fan de la casa") y desbloqueas los extras "detrás de cámaras" del estudio por 20. Valores en `CONFIG_ECONOMIA.proyecciones` (`js/economia.js`); un video es extra si lleva `exclusivo: true` en `CANALES`.
- **Fábrica:** botón "Fabricar algo" (lista `LOTES` en `js/fabrica.js`) y el recorrido "Así se fabrica un sueño": al bajar, la idea pasa por 4 estaciones (textos en `fabrica.html`).
- **Contacto:** el tipo de proyecto se elige como estaciones de radio, un medidor de señal se llena al completar el mensaje y "Transmitir" lanza la señal antes de abrir el correo.

## Rendimiento
Medido como un celular de gama media (procesador 4 veces más lento y 4G lenta):
- Ninguna página tiene errores ni archivos rotos, y todas abren sin internet (excepto los videos).
- Los saltos de diseño al cargar quedaron casi en cero (se reserva el lugar de la barra).
- El vidrio líquido lee las imágenes en segundo plano y calcula la lente solo en el borde.
- En celular, el polvo de luz va a 30 cuadros por segundo y algunos brillos quedan fijos para ahorrar batería.

## Sistema de movimiento
Duraciones y curvas compartidas en `css/base.css` (`--mov-corto`, `--mov-medio`, `--mov-ciclo`, `--curva-suave`, `--curva-salida`, `--curva-sobrepaso`), basadas en el diccionario de movimiento (corto ≤ 1 s, medio 1–3 s, ciclo de 2.4 s):
- **Apertura circular:** cada sala aparece por un círculo que se abre desde el centro; al cambiar de sala con la barra, el círculo se cierra.
- **Trayectoria + rebote:** cuando ganas tokens, las monedas vuelan en curva (velocidad constante) hasta tu saldo y la moneda rebota dos veces al recibirlas.
- **Letras escalonadas:** tu nombre en la Recepción aparece letra por letra.
- **Anticipación:** la ruleta se echa hacia atrás antes de girar; "Transmitir" se agacha antes de lanzar la señal; la fábrica se aplasta antes de soltar el lote.
- **Ondas concéntricas:** tres anillos finos e igual de separados al transmitir en Contacto.
Las piezas viven en `Movimiento` (js/navegacion.js) y se apagan si el sistema pide reducir movimiento.

