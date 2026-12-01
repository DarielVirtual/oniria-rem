/* =========================================================
   ONIRIA · SERVICE WORKER (modo sin conexión)
   ---------------------------------------------------------
   Solo hay que tocar dos cosas:
   1. VERSION: cámbiala (v2, v3…) cada vez que publiquen cambios,
      para que los teléfonos descarguen la versión nueva.
   2. ARCHIVOS: la lista de lo que se guarda para usar sin internet.
      Si agregan una página o imagen importante, añádanla aquí.
   ========================================================= */

const VERSION = 'oniria-v40';

const ARCHIVOS = [
    './',
    'index.html',
    'recepcion.html',
    'biblioteca.html',
    'laboratorio.html',
    'proyecciones.html',
    'perfil.html',
    'insiders.html',
    'bleeding-souls.html',
    'dentro-del-bosque.html',
    'el-umbrante.html',
    'fabrica.html',
    'comunicaciones.html',
    'terminos.html',
    'admin.html',
    'manifest.json',
    'assets/iconos/apple-touch-icon.png',
    'css/base.css',
    'css/biblioteca.css',
    'css/laboratorio.css',
    'css/componentes.css',
    'css/comunicaciones.css',
    'css/fabrica.css',
    'css/landing.css',
    'css/navegacion.css',
    'css/perfil.css',
    'css/insiders.css',
    'css/lectura.css',
    'css/terminos.css',
    'css/admin.css',
    'css/proyecciones.css',
    'css/recepcion.css',
    'js/aparecer.js',
    'js/ambiente.js',
    'js/avatar.js',
    'js/bd.js',
    'js/biblioteca.js',
    'js/cazasuenos.js',
    'js/contacto.js',
    'js/cuenta.js',
    'js/destacado.js',
    'js/economia.js',
    'js/explora.js',
    'js/fabrica.js',
    'js/insiders.js',
    'js/lectura.js',
    'js/libros/bleeding-souls.js',
    'js/libros/dentro-del-bosque.js',
    'js/libros/el-umbrante.js',
    'js/landing.js',
    'js/ligero.js',
    'js/admin.js',
    'js/logros.js',
    'js/laboratorio.js',
    'js/navegacion.js',
    'js/oniris.js',
    'js/parallax.js',
    'js/perfil.js',
    'js/polvo.js',
    'js/proyecciones.js',
    'js/recepcion.js',
    'js/registrar-sw.js',
    'js/sesion.js',
    'js/terminos.js',
    'js/vidrio.js',
    'assets/fuentes/space-grotesk.woff',
    'assets/fuentes/syne.woff',
    'assets/fuentes/unbounded.woff',
    'assets/fuentes/literata-regular.woff',
    'assets/fuentes/literata-italic.woff',
    'assets/fuentes/literata-semibolditalic.woff',
    'assets/iconos/icono-192.png',
    'assets/iconos/icono-512.png',
    'assets/iconos/favicon-48.png',
    'assets/iconos/favicon.svg',
    'assets/img/biblioteca/insiders/portada.webp',
    'assets/img/biblioteca/bleeding-souls/portada.webp',
    'assets/img/biblioteca/bleeding-souls/encabezado.webp',
    'assets/img/biblioteca/dentro-del-bosque/portada.webp',
    'assets/img/biblioteca/dentro-del-bosque/encabezado.webp',
    'assets/img/biblioteca/bleeding-souls/logo.webp',
    'assets/img/biblioteca/dentro-del-bosque/logo.webp',
    'assets/img/biblioteca/insiders/logo.webp',
    'assets/img/biblioteca/el-umbrante/portada.webp',
    'assets/img/biblioteca/el-umbrante/encabezado.webp',
    'assets/img/biblioteca/el-umbrante/logo.webp',
    'assets/img/promos/bleeding-souls.webp',
    'assets/img/promos/dentro-del-bosque.webp',
    'assets/img/promos/el-umbrante.webp',
    'assets/img/promos/explora.webp',
    'assets/img/promos/insiders.webp',
    'assets/img/oniris/arbol-nube.webp',
    'assets/img/oniris/curiosa.webp',
    'assets/img/oniris/del-bosque.webp',
    'assets/img/oniris/despistado.webp',
    'assets/img/oniris/hogar.webp',
    'assets/img/oniris/hongo.webp',
    'assets/img/oniris/nube-carton.webp',
    'assets/img/oniris/nube-humo.webp',
    'assets/img/oniris/obrero.webp',
    'assets/img/oniris/retrato-curiosa.webp',
    'assets/img/oniris/retrato-del-bosque.webp',
    'assets/img/oniris/retrato-despistado.webp',
    'assets/img/oniris/retrato-hongo.webp',
    'assets/img/oniris/retrato-obrero.webp',
    'assets/img/oniris/velas.webp',
    'assets/img/biblioteca/tren.webp',
    'assets/img/biblioteca/trabajadores.webp',
    'assets/img/biblioteca/nubes.webp',
    'assets/img/biblioteca/humo.webp',
    'assets/img/biblioteca/senal.webp',
    'assets/img/biblioteca/turno.webp',
    'assets/img/biblioteca/vigilia.webp',
    'assets/img/biblioteca/funcion.webp',
    'assets/img/biblioteca/titeres.webp',
    'assets/img/biblioteca/tapiz.webp',
    'assets/img/biblioteca/esmeralda.webp',
    'assets/img/biblioteca/wiltmit-simbolo.webp',
    'assets/img/biblioteca/wiltmit.webp',
    'assets/img/canales/loesteticoinquieta.webp',
    'assets/img/canales/oniria-city.webp',
    'assets/img/canales/wiltmit-pruebas.webp',
    'assets/img/canales/umbrante-animacion.webp',
    'assets/img/comun/oniria-logo.svg',
    'assets/img/comun/oniria-logo-corto.svg',
    'assets/img/comun/oniria-isotipo.svg',
    'assets/img/comunicaciones/comunicaciones_fondo.webp',
    'assets/img/comunicaciones/icono_animacion.webp',
    'assets/img/comunicaciones/icono_diseno.webp',
    'assets/img/comunicaciones/icono_interactividad.webp',
    'assets/img/comunicaciones/icono_narrativa.webp',
    'assets/img/comunicaciones/icono_web.webp',
    'assets/img/comunicaciones/radio/antena.webp',
    'assets/img/comunicaciones/radio/bocina.webp',
    'assets/img/comunicaciones/radio/botones.webp',
    'assets/img/comunicaciones/radio/cuerpo.webp',
    'assets/img/comunicaciones/radio/pata-der.webp',
    'assets/img/comunicaciones/radio/pata.webp',
    'assets/img/comunicaciones/radio/perilla-chica.webp',
    'assets/img/comunicaciones/radio/perilla-grande.webp',
    'assets/img/exterior/recortes/capa-01-niebla.webp',
    'assets/img/exterior/recortes/capa-02-edificio.webp',
    'assets/img/exterior/recortes/capa-fabrica.webp',
    'assets/img/exterior/recortes/capa-humo.webp',
    'assets/img/exterior/recortes/capa-nubes-frente.webp',
    'assets/img/exterior/recortes/capa-03-ciudad.webp',
    'assets/img/exterior/recortes/capa-04-niebla.webp',
    'assets/img/exterior/recortes/capa-05-ciudad.webp',
    'assets/img/exterior/recortes/capa-06-niebla.webp',
    'assets/img/exterior/recortes/capa-07-ciudad.webp',
    'assets/img/exterior/recortes/capa-08-niebla.webp',
    'assets/img/exterior/recortes/capa-09-nubes.webp',
    'assets/img/exterior/recortes/capa-10-ovni.webp',
    'assets/img/exterior/capa-11-luna.webp',
    'assets/img/exterior/recortes/capa-11-luna.webp',
    'assets/img/exterior/capa-12-cielo.webp',
    'assets/img/fabrica/fabrica_banner.webp',
    'assets/img/fabrica/fabrica_fondo.webp',
    'assets/img/fabrica/fabrica_nubes.webp',
    'assets/img/fabrica/fabrica_nubes_banner.webp',
    'assets/img/fabrica/proceso_factory.webp',
    'assets/img/fabrica/proceso_libro.webp',
    'assets/img/fabrica/proceso_matraz.webp',
    'assets/img/fabrica/proceso_nube.webp',
    'assets/img/fabrica/proceso_vhs.webp',
    'assets/img/recepcion/biblioteca.webp',
    'assets/img/recepcion/comunicaciones.webp',
    'assets/img/recepcion/destacado_cielo.webp',
    'assets/img/recepcion/destacado_ciudad_lejos.webp',
    'assets/img/recepcion/destacado_ciudad_media.webp',
    'assets/img/recepcion/destacado_ciudad_cerca.webp',
    'assets/img/recepcion/destacado_marco.webp',
    'assets/img/recepcion/destacado_puerta.webp',
    'assets/img/recepcion/destacado_luz.webp',
    'assets/img/recepcion/destacado_nube.webp',
    'assets/img/recepcion/destacado_umbrante.webp',
    'assets/img/recepcion/fabrica.webp',
    'assets/img/recepcion/laboratorio.webp',
    'assets/img/recepcion/proyecciones.webp',
    'assets/img/recepcion/recepcion_portada.webp',
    'assets/img/recepcion/tapiz.webp'
];


/* ---------- A partir de aquí no hace falta editar ---------- */

// Instalación: guarda todos los archivos de la lista.
// cache: 'reload' los pide directo al servidor (no a la caché del navegador),
// así una versión nueva nunca guarda copias viejas de los archivos.
self.addEventListener('install', function (evento) {
    evento.waitUntil(
        caches.open(VERSION)
            .then(function (cache) {
                return cache.addAll(ARCHIVOS.map(function (url) { return new Request(url, { cache: 'reload' }); }));
            })
            .then(function () { return self.skipWaiting(); })
    );
});

// Activación: borra las versiones viejas
self.addEventListener('activate', function (evento) {
    evento.waitUntil(
        caches.keys().then(function (nombres) {
            return Promise.all(nombres
                .filter(function (nombre) { return nombre !== VERSION; })
                .map(function (nombre) { return caches.delete(nombre); }));
        }).then(function () { return self.clients.claim(); })
    );
});

// Peticiones:
// - Páginas HTML: primero internet (para ver siempre lo más nuevo); sin conexión, la copia guardada.
// - Todo lo demás (CSS, JS, imágenes, fuentes): primero la copia guardada; si no existe, internet.
self.addEventListener('fetch', function (evento) {
    const peticion = evento.request;
    if (peticion.method !== 'GET' || new URL(peticion.url).origin !== self.location.origin) return;

    // Los videos no se guardan (pesan mucho): sin internet se ve la imagen de portada
    if (peticion.destination === 'video' || peticion.url.endsWith('.mp4')) return;

    if (peticion.mode === 'navigate') {
        evento.respondWith(
            fetch(peticion)
                .then(function (respuesta) {
                    // Solo guardamos páginas que cargaron bien (no errores 404 o 500)
                    if (respuesta.ok) {
                        const copia = respuesta.clone();
                        caches.open(VERSION).then(function (cache) { cache.put(peticion, copia); });
                    }
                    return respuesta;
                })
                .catch(function () {
                    // insiders.html?cap=2 usa la misma página guardada que insiders.html
                    return caches.match(peticion, { ignoreSearch: true }).then(function (guardada) {
                        return guardada || caches.match('index.html');
                    });
                })
        );
        return;
    }

    evento.respondWith(
        caches.match(peticion).then(function (guardada) {
            return guardada || fetch(peticion).then(function (respuesta) {
                if (respuesta.ok) {
                    const copia = respuesta.clone();
                    caches.open(VERSION).then(function (cache) { cache.put(peticion, copia); });
                }
                return respuesta;
            });
        })
    );
});
