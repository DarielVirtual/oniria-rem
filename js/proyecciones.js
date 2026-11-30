/* =========================================================
   ONIRIA · SALA DE PROYECCIONES (Piso 2)
   ---------------------------------------------------------
   Cada canal tiene su pantalla en la sala. Al entrar, la página
   toma el estilo de ese canal (tema en css/proyecciones.css).

   LO QUE PUEDES EDITAR: la lista CANALES.
   - tema:     'frutiger' | 'oniria' | 'vhs'  (para uno nuevo, copia un
               bloque .tema-... en css/proyecciones.css)
   - avatar:   imagen del canal (por ejemplo 'assets/img/canales/mi-canal.webp').
               Si es null, se muestran las iniciales.
   - redes:    enlaces a YouTube, TikTok, etc. "dato" = seguidores, videos…
   - videos:   titulo, portada (texto grande de la miniatura), duracion,
               vistas, fecha. Si agregan "youtube: 'ID_DEL_VIDEO'"
               (lo que va después de watch?v=), el video se ve aquí mismo
               y se usa su miniatura real de YouTube (si no carga, queda
               la portada de texto). Si no, el botón abre el canal en YouTube.
               Con "archivo: 'ruta.mp4'" se ve un video propio del estudio
               (MP4 H.264; los .mov no se reproducen en todos los navegadores)
               e "imagen: 'ruta.webp'" es su miniatura.
               Con "exclusivo: true" el video se desbloquea con tokens
               (precio en CONFIG_ECONOMIA.proyecciones.extra).
   - cortos:   TikToks o Shorts populares. "vistas" es opcional; el botón
               "Ver todo" lleva al TikTok del canal o, si no tiene, a su YouTube.

   TOKENS EN LA SALA (valores en js/economia.js → proyecciones):
   - Ganas tokens por ver videos (1 minuto cada uno, tope diario).
   - Los gastas apoyando a un canal (insignia de fan) o desbloqueando
     los extras exclusivos del estudio.
   - listas:   listas de reproducción.
   Los números (seguidores, vistas) son una captura del 4 de noviembre de 2026.
   ========================================================= */

const CANALES = [
    {
        id: 'loesteticoinquieta',
        nombre: 'Lo Estético Inquieta',
        tema: 'frutiger',
        avatar: 'assets/img/canales/loesteticoinquieta.webp',
        lema: '¡Hola! Soy Echo, asistente virtual de Lo Estético Inquieta.',
        descripcion: 'Bienvenidos a Lo Estético Inquieta, el canal donde exploramos esas corrientes visuales de internet: Frutiger Aero, espacios liminales, nightcore, creepypastas y las estéticas que dominan la red.',
        equipo: ['Creador: @YahirSC', 'Editor: @Marcs'],
        redes: [
            { red: 'YouTube',  usuario: '@LoesteticoInquieta', url: 'https://www.youtube.com/@LoesteticoInquieta', dato: '1.19 K suscriptores · 449 videos' },
            { red: 'TikTok',   usuario: '@loesteticoinquieta', url: 'https://www.tiktok.com/@loesteticoinquieta',  dato: '59.3 K seguidores · 2 M me gusta' },
            { red: 'Linktree', usuario: 'loesteticoinquieta',  url: 'https://linktr.ee/loesteticoinquieta',        dato: 'Todos los enlaces' }
        ],
        videos: [
            { titulo: 'La magia de Halloween', portada: 'Frutiger Halloween', youtube: 'uEKGt_ILAj8', duracion: '7:06', vistas: '138', fecha: 'hace 2 días' },
            { titulo: 'NIGHTCORE: la música que nos devuelve al internet de los 2000', portada: '¿Qué es el nightcore?', youtube: 'wlV5MrvKXOI', duracion: '12:46', vistas: '344', fecha: 'hace 2 meses' },
            { titulo: 'THE BACKROOMS (2026): ¿la mejor adaptación de un creepypasta? Análisis con spoilers', portada: 'Backrooms en un video', youtube: 'XZBkHxShAhw', duracion: '13:15', vistas: '185', fecha: 'hace 3 meses' },
            { titulo: '¿Qué es el Wacky Pomo? La clave para entender Digital Circus', portada: '¿Qué es el Wacky Pomo?', youtube: 'NgUFbIr5C4w', duracion: '11:57', vistas: '1.8 K', fecha: 'hace 4 meses' },
            { titulo: 'Backrooms vs Liminal Spaces: el miedo a los lugares vacíos', portada: 'Backrooms vs Liminal Space', youtube: 'JiDSE36HNRc', duracion: '7:29', vistas: '884', fecha: 'hace 5 meses' },
            { titulo: 'Dark Aero, Frutiger Eco y las estéticas futuristas que dominan internet', portada: 'Frutiger Aero y sus 4 familias', youtube: 'W8fha6RnBWk', duracion: '9:15', vistas: '616', fecha: 'hace 5 meses' }
        ],
        cortos: [
            { titulo: 'Nightcore songs', vistas: '1.1 M' },
            { titulo: 'Top 6 canciones Frutiger Aero', vistas: '638.4 K' },
            { titulo: 'Looks maxxing', vistas: '56.5 K' },
            { titulo: 'Burtonesque', vistas: '24.5 K' },
            { titulo: '¿Cuánto sabes? Familia Frutiger', vistas: '3.7 K' },
            { titulo: 'Halloween', vistas: '2.7 K' }
        ],
        listas: [
            { titulo: 'Liminal space', publicaciones: 13 },
            { titulo: 'Tienda', publicaciones: 5 },
            { titulo: 'Estéticas', publicaciones: 133 }
        ]
    },
    {
        id: 'oniria',
        nombre: 'Oniria Estudio',
        tema: 'oniria',
        avatar: 'assets/iconos/icono-192.png',
        lema: 'Donde se fabrican los sueños.',
        descripcion: 'El canal del estudio: avances de nuestras historias, procesos de animación e ilustración y estrenos del catálogo de la Biblioteca. Los extras de "detrás de cámaras" se desbloquean con tokens. Contenido de prueba.',
        equipo: ['Dariel', 'Marco', 'Dario', 'Yudith'],
        redes: [
            { red: 'YouTube',   usuario: '@ONIRIAREMCORPORATION', url: 'https://www.youtube.com/@ONIRIAREMCORPORATION' },
            { red: 'Instagram', usuario: '@oniriaremcorp',        url: 'https://www.instagram.com/oniriaremcorp' },
            { red: 'Facebook',  usuario: 'OniriaRemCorporation',  url: 'https://www.facebook.com/OniriaRemCorporation' },
            { red: 'Correo',    usuario: 'oniriautm@gmail.com',   url: 'mailto:oniriautm@gmail.com', dato: 'Contacto del estudio' }
        ],
        videos: [
            { titulo: 'Oniria City', portada: 'Oniria City', duracion: '0:43', vistas: '—', fecha: 'nuevo', archivo: 'assets/img/canales/oniria-city.mp4', imagen: 'assets/img/canales/oniria-city.webp' },
            { titulo: 'Detrás de cámaras: pruebas de animación de Wiltmit', portada: 'Pruebas de animación', duracion: '1:01', vistas: '—', fecha: 'exclusivo', archivo: 'assets/img/canales/wiltmit-pruebas.mp4', imagen: 'assets/img/canales/wiltmit-pruebas.webp', exclusivo: true },
            { titulo: 'Detrás de cámaras: pruebas de animación del Umbrante', portada: 'El Umbrante en movimiento', duracion: '0:43', vistas: '—', fecha: 'exclusivo', archivo: 'assets/img/canales/umbrante-animacion.mp4', imagen: 'assets/img/canales/umbrante-animacion.webp', exclusivo: true }
        ],
        cortos: [
            { titulo: 'El Umbrante - Animaciones' },
            { titulo: 'Ciudad Oniria' },
            { titulo: 'Wiltmit Animaciones' }
        ],
        listas: [{ titulo: 'Procesos', publicaciones: 2 }]
    }
];


/* ---------- A partir de aquí no hace falta editar ---------- */

(function () {

    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const sala = document.getElementById('sala');
    const pantallas = document.getElementById('pantallas');
    const vista = document.getElementById('canal');
    const reproductor = document.getElementById('reproductor');
    let pestana = 'videos';
    let focoAntes = null;

    function escapar(t) { const d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }

    /* ---------- Tokens de la sala ---------- */
    const hayEconomia = typeof Economia !== 'undefined' && typeof CONFIG_ECONOMIA !== 'undefined';
    const PRO = hayEconomia ? CONFIG_ECONOMIA.proyecciones : null;
    const correo = (typeof Sesion !== 'undefined' && Sesion.obtener() && Sesion.obtener().correo) || 'invitado';

    function leerLS(clave, base) { try { const t = localStorage.getItem(clave); return t ? JSON.parse(t) : base; } catch (e) { return base; } }
    function guardarLS(clave, v) { try { localStorage.setItem(clave, JSON.stringify(v)); } catch (e) { } }
    function hoy() { const d = new Date(); return d.getFullYear() + '-' + (d.getMonth() + 1) + '-' + d.getDate(); }

    // Videos que ya te dieron tokens hoy
    function vistosHoy() {
        const v = leerLS('oniria-vistos:' + correo, null);
        return v && v.fecha === hoy() ? v.ids : [];
    }
    function marcarVisto(id) {
        const ids = vistosHoy();
        if (ids.indexOf(id) === -1) ids.push(id);
        guardarLS('oniria-vistos:' + correo, { fecha: hoy(), ids: ids });
    }
    function cuposVideo() { return hayEconomia ? Math.max(0, CONFIG_ECONOMIA.topes.videos - Economia.usosHoy('videos')) : 0; }
    function idVideo(c, k) { return c.id + ':' + k; }
    function bloqueado(c, k) { return !!c.videos[k].exclusivo && hayEconomia && !Economia.desbloqueado('extra:' + idVideo(c, k)); }
    function sePuedeVer(v) { return !!(v.youtube || v.archivo); }

    // Apoyos que diste a cada canal
    function apoyos() { return leerLS('oniria-apoyos:' + correo, {}); }
    function apoyoDe(c) { return apoyos()[c.id] || 0; }
    function esFan(c) { return PRO && apoyoDe(c) >= PRO.insigniaFan; }

    function iniciales(nombre) {
        return nombre.replace(/\(.*?\)/g, '').trim().split(/\s+/).slice(0, 3).map(function (p) { return p.charAt(0); }).join('').toUpperCase();
    }

    function avatar(c, clase) {
        return c.avatar
            ? '<img class="' + clase + '" src="' + c.avatar + '" alt="" width="96" height="96">'
            : '<span class="' + clase + ' ' + clase + '--letras" aria-hidden="true">' + escapar(iniciales(c.nombre)) + '</span>';
    }

    // A dónde llevan los cortos de un canal: su TikTok o, si no tiene, su YouTube
    function redCortos(c) {
        const redes = c.redes || [];
        return redes.find(function (r) { return r.red === 'TikTok'; }) ||
               redes.find(function (r) { return r.red === 'YouTube'; }) || null;
    }

    function principal(c) {
        return c.redes && c.redes.length ? c.redes[0] : null;
    }


    /* =====================================================
       1. LA SALA: una pantalla por canal
       ===================================================== */

    function miniatura(v, calidad) {
        if (v.imagen) return v.imagen;
        return v.youtube ? 'https://i.ytimg.com/vi/' + encodeURIComponent(v.youtube) + '/' + (calidad || 'mqdefault') + '.jpg' : '';
    }

    // Todos los videos de todos los canales (con su canal y su número)
    function todosLosVideos() {
        const lista = [];
        CANALES.forEach(function (c) {
            c.videos.forEach(function (v, k) { lista.push({ c: c, v: v, k: k }); });
        });
        return lista;
    }

    // Cartelera: el primer video de cada canal, más los siguientes con YouTube
    function destacados() {
        const lista = [];
        CANALES.forEach(function (c) {
            const con = c.videos.map(function (v, k) { return { c: c, v: v, k: k }; });
            con.slice(0, c.videos.some(function (v) { return v.youtube; }) ? 3 : 1).forEach(function (x) { lista.push(x); });
        });
        return lista;
    }

    let cartelera = { lista: [], actual: 0, reloj: null, pausa: false };

    function pintarCartelera() {
        const cont = document.getElementById('cartelera');
        const lista = cartelera.lista = destacados();
        cont.innerHTML =
            '<div class="cartelera__pista">' + lista.map(function (x, i) {
                const fondo = miniatura(x.v)
                    ? '<img class="cartelera__fondo" src="' + miniatura(x.v, 'maxresdefault') + '" data-respaldo="' + miniatura(x.v, 'hqdefault') + '" alt="" ' + (i ? 'loading="lazy"' : '') + '>'
                    : '<span class="cartelera__fondo cartelera__fondo--tema tema-' + x.c.tema + '"><span>' + escapar(x.v.portada || x.v.titulo) + '</span></span>';
                const ver = sePuedeVer(x.v) && !bloqueado(x.c, x.k)
                    ? '<button class="boton-portada cartelera__ver" type="button" data-ver-sala="' + x.c.id + ':' + x.k + '"><span>Ver ahora</span><span class="boton-portada__flecha" aria-hidden="true"><svg width="14" height="15" viewBox="0 0 13 14"><path d="M1.5 1.2 Q1.5 0 2.6 0.6 L12 6.2 Q13 6.9 12 7.6 L2.6 13.3 Q1.5 14 1.5 12.8 Z" fill="currentColor"/></svg></span></button>'
                    : '';
                return '<article class="cartelera__lamina' + (i === 0 ? ' es-actual' : '') + '" role="group" aria-roledescription="lámina" aria-label="' + (i + 1) + ' de ' + lista.length + '"' + (i === 0 ? '' : ' aria-hidden="true"') + '>' +
                    fondo +
                    '<div class="cartelera__texto">' +
                        '<p class="cartelera__canal">' + avatar(x.c, 'cartelera__avatar') + escapar(x.c.nombre) + '</p>' +
                        '<h2 class="cartelera__titulo">' + escapar(x.v.titulo) + '</h2>' +
                        '<p class="cartelera__meta">' + escapar([x.v.duracion, x.v.vistas && x.v.vistas !== '—' ? x.v.vistas + ' vistas' : '', x.v.fecha].filter(Boolean).join(' · ')) + '</p>' +
                        '<div class="cartelera__acciones">' + ver +
                            '<a class="boton-cristal" href="#' + x.c.id + '">Ir al canal</a>' +
                        '</div>' +
                    '</div>' +
                '</article>';
            }).join('') + '</div>' +
            '<button class="cartelera__flecha cartelera__flecha--izq" type="button" data-mover="-1" aria-label="Anterior"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M15 5l-7 7 7 7"/></svg></button>' +
            '<button class="cartelera__flecha cartelera__flecha--der" type="button" data-mover="1" aria-label="Siguiente"><svg width="20" height="20" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2.2" stroke-linecap="round" stroke-linejoin="round"><path d="M9 5l7 7-7 7"/></svg></button>' +
            '<div class="cartelera__puntos">' + lista.map(function (_, i) {
                return '<button type="button" class="cartelera__punto' + (i === 0 ? ' es-actual' : '') + '" data-ir="' + i + '" aria-label="Ir a la lámina ' + (i + 1) + '"><span></span></button>';
            }).join('') + '</div>';

        // Si no hay portada en alta calidad, usamos la normal
        cont.querySelectorAll('img[data-respaldo]').forEach(function (img) {
            img.addEventListener('error', function () {
                if (img.dataset.respaldo && img.src !== img.dataset.respaldo) { img.src = img.dataset.respaldo; img.dataset.respaldo = ''; }
                else img.remove();
            });
            // YouTube devuelve una imagen gris de 120 px cuando no existe la de alta calidad
            img.addEventListener('load', function () {
                if (img.naturalWidth < 200 && img.dataset.respaldo) { img.src = img.dataset.respaldo; img.dataset.respaldo = ''; }
            });
        });
        irA(0, true);
    }

    function irA(n, inicio) {
        const lista = cartelera.lista;
        if (!lista.length) return;
        cartelera.actual = (n + lista.length) % lista.length;
        const cont = document.getElementById('cartelera');
        cont.querySelectorAll('.cartelera__lamina').forEach(function (l, i) {
            const si = i === cartelera.actual;
            l.classList.toggle('es-actual', si);
            if (si) l.removeAttribute('aria-hidden'); else l.setAttribute('aria-hidden', 'true');
            l.inert = !si;
        });
        cont.querySelectorAll('.cartelera__punto').forEach(function (p, i) {
            p.classList.toggle('es-actual', i === cartelera.actual);
            // Reinicia la barrita de progreso del punto
            const barra = p.querySelector('span');
            barra.style.animation = 'none';
            void barra.offsetWidth;
            barra.style.animation = '';
        });
        if (!inicio) reiniciarReloj();
    }

    function reiniciarReloj() {
        clearInterval(cartelera.reloj);
        if (reducir || cartelera.pausa) return;
        cartelera.reloj = setInterval(function () { irA(cartelera.actual + 1); }, 7000);
    }

    function pintarSala() {
        pintarCartelera();
        pintarGanar();
        reiniciarReloj();

        // Accesos por canal (como los de Disney+, Pixar, Marvel…)
        pantallas.innerHTML = CANALES.map(function (c) {
            return '<a class="hub tema-' + c.tema + '" href="#' + c.id + '">' +
                '<span class="hub__fondo" aria-hidden="true"></span>' +
                avatar(c, 'hub__avatar') +
                '<span class="hub__nombre">' + escapar(c.nombre) + '</span>' +
            '</a>';
        }).join('');

        // Filas de contenido
        const videos = todosLosVideos();
        const cortos = [];
        CANALES.forEach(function (c) { (c.cortos || []).forEach(function (v) { cortos.push({ c: c, v: v }); }); });

        document.getElementById('filas').innerHTML =
            fila('Lo más nuevo', videos.map(function (x) {
                const accion = sePuedeVer(x.v) && !bloqueado(x.c, x.k) ? 'data-ver-sala="' + x.c.id + ':' + x.k + '"' : 'data-canal="' + x.c.id + '"';
                return '<button type="button" class="tarjeta-video tema-' + x.c.tema + '" ' + accion + '>' +
                    '<span class="tarjeta-video__imagen">' +
                        '<span class="tarjeta-video__respaldo">' + escapar(x.v.portada || x.v.titulo) + '</span>' +
                        (miniatura(x.v) ? '<img src="' + miniatura(x.v) + '" alt="" loading="lazy" decoding="async">' : '') +
                        (x.v.duracion ? '<span class="tarjeta-video__duracion">' + escapar(x.v.duracion) + '</span>' : '') +
                    '</span>' +
                    '<span class="tarjeta-video__titulo">' + escapar(x.v.titulo) + '</span>' +
                    '<span class="tarjeta-video__canal">' + escapar(x.c.nombre) + '</span>' +
                '</button>';
            }).join('')) +
            (cortos.length ? fila('Cortos más vistos', cortos.map(function (x, i) {
                const red = redCortos(x.c);
                return '<a class="tarjeta-corto tema-' + x.c.tema + '" href="' + (red ? red.url : '#' + x.c.id) + '"' + (red ? ' target="_blank" rel="noopener"' : '') + '>' +
                    '<span class="tarjeta-corto__num" aria-hidden="true">' + (i + 1) + '</span>' +
                    '<span class="tarjeta-corto__cara">' +
                        '<span class="tarjeta-corto__titulo">' + escapar(x.v.titulo) + '</span>' +
                        (x.v.vistas ? '<span class="tarjeta-corto__vistas">▶ ' + escapar(x.v.vistas) + '</span>' : '') +
                    '</span>' +
                '</a>';
            }).join(''), 'fila--cortos') : '');

        document.querySelectorAll('.tarjeta-video img').forEach(function (img) {
            img.addEventListener('error', function () { img.remove(); });
        });
    }

    function fila(titulo, contenido, clase) {
        return '<section class="fila ' + (clase || '') + '">' +
            '<div class="fila__cabeza"><h2>' + titulo + '</h2>' +
                '<div class="fila__flechas"><button type="button" data-fila="-1" aria-label="Anterior">‹</button><button type="button" data-fila="1" aria-label="Siguiente">›</button></div></div>' +
            '<div class="fila__pista">' + contenido + '</div>' +
        '</section>';
    }

    // Clics dentro de la sala (cartelera, filas y flechas)
    sala.addEventListener('click', function (e) {
        const ver = e.target.closest('[data-ver-sala]');
        const mover = e.target.closest('[data-mover]');
        const ir = e.target.closest('[data-ir]');
        const canal = e.target.closest('[data-canal]');
        const flecha = e.target.closest('[data-fila]');
        if (ver) {
            const partes = ver.dataset.verSala.split(':');
            const c = CANALES.find(function (x) { return x.id === partes[0]; });
            if (c) {
                const k = Number(partes[1]);
                if (bloqueado(c, k)) location.hash = c.id;
                else abrirVideo(c, k);
            }
        } else if (mover) {
            irA(cartelera.actual + Number(mover.dataset.mover));
        } else if (ir) {
            irA(Number(ir.dataset.ir));
        } else if (canal) {
            location.hash = canal.dataset.canal;
        } else if (flecha) {
            const pista = flecha.closest('.fila').querySelector('.fila__pista');
            pista.scrollBy({ left: Number(flecha.dataset.fila) * pista.clientWidth * 0.85, behavior: reducir ? 'auto' : 'smooth' });
        }
    });

    // La cartelera se detiene mientras el mouse o el foco están encima
    function pausar(si) { cartelera.pausa = si; reiniciarReloj(); }
    sala.addEventListener('pointerover', function (e) { if (e.target.closest('.cartelera')) { if (!cartelera.pausa) pausar(true); } });
    sala.addEventListener('pointerout', function (e) { if (e.target.closest('.cartelera') && !e.relatedTarget?.closest?.('.cartelera')) pausar(false); });
    sala.addEventListener('focusin', function (e) { if (e.target.closest('.cartelera')) pausar(true); });
    sala.addEventListener('focusout', function (e) { if (e.target.closest('.cartelera')) pausar(false); });

    // Deslizar con el dedo en la cartelera
    let toqueX = null;
    sala.addEventListener('touchstart', function (e) { if (e.target.closest('.cartelera')) toqueX = e.touches[0].clientX; }, { passive: true });
    sala.addEventListener('touchend', function (e) {
        if (toqueX === null) return;
        const dx = e.changedTouches[0].clientX - toqueX;
        if (Math.abs(dx) > 40) irA(cartelera.actual + (dx < 0 ? 1 : -1));
        toqueX = null;
    });


    /* =====================================================
       2. LA PÁGINA DEL CANAL (con su propio tema)
       ===================================================== */

    const PESTANAS = [
        { id: 'videos', nombre: 'Videos' },
        { id: 'cortos', nombre: 'TikTok y Shorts' },
        { id: 'listas', nombre: 'Listas' },
        { id: 'acerca', nombre: 'Acerca de' }
    ];

    function chipPremio(c, k) {
        const v = c.videos[k];
        if (!hayEconomia || !sePuedeVer(v)) return '';
        if (bloqueado(c, k)) return '<span class="video__chip video__chip--candado">🔒 ' + PRO.extra + ' tokens</span>';
        if (vistosHoy().indexOf(idVideo(c, k)) !== -1) return '<span class="video__chip video__chip--visto">✓ Visto hoy</span>';
        if (cuposVideo() > 0) return '<span class="video__chip">+' + PRO.tokensPorVideo + ' al ver</span>';
        return '';
    }

    function portada(v, k) {
        const id = miniatura(v);
        const c = canalActual;
        const jugable = sePuedeVer(v) && !(c && bloqueado(c, k));
        const abre = jugable
            ? '<button class="video__portada" type="button" data-ver="' + k + '" aria-label="Ver aquí: ' + escapar(v.titulo) + '">'
            : '<span class="video__portada" aria-hidden="true">';
        return abre +
            '<span class="video__burbuja"></span><span class="video__burbuja video__burbuja--2"></span>' +
            '<span class="video__texto">' + escapar(v.portada || v.titulo) + '</span>' +
            (id ? '<img class="video__miniatura" src="' + id + '" alt="" width="320" height="180" loading="lazy" decoding="async">' +
                  '<span class="video__play" aria-hidden="true"><svg width="18" height="20" viewBox="0 0 13 14"><path d="M1 0 L13 7 L1 14 Z" fill="currentColor"/></svg></span>' : '') +
            (!id && jugable ? '<span class="video__play" aria-hidden="true"><svg width="18" height="20" viewBox="0 0 13 14"><path d="M1 0 L13 7 L1 14 Z" fill="currentColor"/></svg></span>' : '') +
            (c ? chipPremio(c, k) : '') +
            (v.duracion ? '<span class="video__duracion">' + escapar(v.duracion) + '</span>' : '') +
        (jugable ? '</button>' : '</span>');
    }

    // Título oculto de la sección (ordena los encabezados para lectores de pantalla)
    function panel(c) {
        const actual = PESTANAS.find(function (p) { return p.id === pestana; });
        return '<h2 class="solo-lectores">' + (actual ? actual.nombre : '') + '</h2>' + contenidoPanel(c);
    }

    function contenidoPanel(c) {
        const yt = (c.redes || []).find(function (r) { return r.red === 'YouTube'; });
        const red = redCortos(c);

        if (pestana === 'videos') {
            if (!c.videos.length) return '<p class="canal__vacio">Este canal todavía no tiene videos.</p>';
            return '<div class="videos">' + c.videos.map(function (v, k) {
                const accion = bloqueado(c, k)
                    ? '<div class="video__acciones"><button class="canal__boton canal__boton--dorado" type="button" data-desbloquear="' + k + '">' + Economia.moneda(16) + ' Desbloquear por ' + PRO.extra + '</button></div>'
                    : v.youtube
                    ? '<div class="video__acciones"><button class="canal__boton" type="button" data-ver="' + k + '">▶ Ver aquí</button>' +
                      '<a class="video__externo" href="https://www.youtube.com/watch?v=' + encodeURIComponent(v.youtube) + '" target="_blank" rel="noopener">En YouTube ↗</a></div>'
                    : v.archivo
                    ? '<div class="video__acciones"><button class="canal__boton" type="button" data-ver="' + k + '">▶ Ver aquí</button></div>'
                    : (yt ? '<a class="canal__boton" href="' + yt.url + '/videos" target="_blank" rel="noopener">Ver en YouTube ↗</a>' : '');
                return '<article class="video">' + portada(v, k) +
                    '<h3 class="video__titulo">' + escapar(v.titulo) + '</h3>' +
                    '<p class="video__meta">' + escapar([v.vistas && v.vistas !== '—' ? v.vistas + ' vistas' : '', v.fecha].filter(Boolean).join(' · ')) + '</p>' +
                    accion + '</article>';
            }).join('') + '</div>';
        }

        if (pestana === 'cortos') {
            if (!c.cortos.length) return '<p class="canal__vacio">Este canal todavía no tiene cortos.</p>';
            return '<ol class="cortos">' + c.cortos.map(function (v, k) {
                return '<li class="corto"><span class="corto__num">' + (k + 1) + '</span>' +
                    '<span class="corto__titulo">' + escapar(v.titulo) + '</span>' +
                    (v.vistas ? '<span class="corto__vistas">▶ ' + escapar(v.vistas) + '</span>' : '') + '</li>';
            }).join('') + '</ol>' +
            (red ? '<a class="canal__boton" href="' + red.url + '" target="_blank" rel="noopener">Ver todo en ' + escapar(red.red) + ' ↗</a>' : '');
        }

        if (pestana === 'listas') {
            if (!c.listas.length) return '<p class="canal__vacio">Este canal todavía no tiene listas.</p>';
            return '<div class="listas">' + c.listas.map(function (l) {
                return '<div class="lista"><span class="lista__pila" aria-hidden="true"></span>' +
                    '<span class="lista__titulo">' + escapar(l.titulo) + '</span>' +
                    '<span class="lista__n">' + l.publicaciones + ' publicaciones</span></div>';
            }).join('') + '</div>';
        }

        // Acerca de
        return '<div class="acerca">' +
            '<p class="acerca__texto">' + escapar(c.descripcion) + '</p>' +
            (c.equipo.length ? '<h3>Equipo</h3><ul class="acerca__equipo">' + c.equipo.map(function (e) { return '<li>' + escapar(e) + '</li>'; }).join('') + '</ul>' : '') +
            (c.redes.length ? '<h3>Dónde encontrarnos</h3><ul class="acerca__redes">' + c.redes.map(function (r) {
                return '<li><a href="' + r.url + '" target="_blank" rel="noopener"><strong>' + escapar(r.red) + '</strong> ' + escapar(r.usuario) + ' ↗</a>' + (r.dato ? '<span>' + escapar(r.dato) + '</span>' : '') + '</li>';
            }).join('') + '</ul>' : '') +
        '</div>';
    }

    // Bloque "Apoyar al canal": das tokens y, al llegar a la meta, ganas su insignia de fan
    function apoyoHTML(c) {
        if (!hayEconomia) return '';
        const total = apoyoDe(c);
        const pct = Math.min(100, Math.round(total / PRO.insigniaFan * 100));
        return '<div class="apoyo" id="apoyo">' +
            '<p class="apoyo__titulo">★ Apoyar al canal</p>' +
            '<div class="apoyo__opciones">' + PRO.apoyos.map(function (n) {
                return '<button type="button" class="apoyo__opcion" data-apoyo="' + n + '">' + Economia.moneda(16) + ' ' + n + '</button>';
            }).join('') + '</div>' +
            '<div class="apoyo__barra" aria-hidden="true"><span style="width:' + pct + '%"></span></div>' +
            '<p class="apoyo__nota" id="apoyoNota">' + (total >= PRO.insigniaFan
                ? 'Llevas ' + total + ' tokens de apoyo. ¡Ya tienes la insignia de fan!'
                : 'Llevas ' + total + ' de ' + PRO.insigniaFan + ' tokens para la insignia de fan.') + '</p>' +
            '<div class="apoyo__confirmar" id="apoyoConfirmar" hidden></div>' +
        '</div>';
    }

    function apoyar(c, n, boton) {
        const r = Economia.gastar(n, 'Apoyo a ' + c.nombre);
        const caja = document.getElementById('apoyoConfirmar');
        if (!r.ok) {
            caja.hidden = false;
            caja.innerHTML = '<p>Te faltan ' + r.faltan + ' tokens.</p><button type="button" class="apoyo__si" data-billetera>Abrir billetera</button>';
            return;
        }
        const todos = apoyos();
        const antes = todos[c.id] || 0;
        todos[c.id] = antes + n;
        guardarLS('oniria-apoyos:' + correo, todos);
        // Estrellitas que salen del botón
        if (!reducir && boton && boton.animate) {
            const r0 = boton.getBoundingClientRect();
            for (let i = 0; i < 8; i++) {
                const e = document.createElement('span');
                e.className = 'apoyo__estrella';
                e.textContent = i % 2 ? '★' : '✦';
                e.style.left = (r0.left + r0.width / 2) + 'px';
                e.style.top = (r0.top + r0.height / 2) + 'px';
                document.body.appendChild(e);
                const a = -Math.PI / 2 + (Math.random() - 0.5) * 1.8, d = 50 + Math.random() * 60;
                e.animate([{ transform: 'translate(-50%,-50%) scale(.6)', opacity: 1 },
                           { transform: 'translate(calc(-50% + ' + Math.cos(a) * d + 'px), calc(-50% + ' + Math.sin(a) * d + 'px)) scale(1.1)', opacity: 0 }],
                          { duration: 800 + Math.random() * 300, easing: 'cubic-bezier(.2,.7,.3,1)' }).onfinish = function () { e.remove(); };
            }
        }
        // Volver a dibujar el bloque con el nuevo total
        const bloque = document.getElementById('apoyo');
        bloque.outerHTML = apoyoHTML(c);
        if (antes < PRO.insigniaFan && todos[c.id] >= PRO.insigniaFan) {
            document.getElementById('insigniaFan').hidden = false;
            if (typeof Logros !== 'undefined') Logros.desbloquear('fan');
        }
        document.getElementById('apoyoNota').textContent = '¡Gracias! ' + document.getElementById('apoyoNota').textContent;
    }

    // Franja de la sala: cuántos videos con premio te quedan hoy
    function pintarGanar() {
        const el = document.getElementById('ganarSala');
        if (!el) return;
        if (!hayEconomia) { el.hidden = true; return; }
        const usados = Economia.usosHoy('videos'), tope = CONFIG_ECONOMIA.topes.videos;
        el.innerHTML = Economia.moneda(18) + '<span>Gana <strong>' + PRO.tokensPorVideo + ' tokens</strong> por cada video que veas 1 minuto · Hoy: <strong>' + usados + '/' + tope + '</strong></span>';
    }

    // Escenografía de cada tema (solo Frutiger tiene por ahora)
    function decoracion(c) {
        if (c.tema !== 'frutiger') return '';
        return '<div class="canal__decoracion" aria-hidden="true">' +
            '<span class="aero-sol"><span class="aero-rayos"></span></span>' +
            '<span class="aero-nube aero-nube--1"></span><span class="aero-nube aero-nube--2"></span><span class="aero-nube aero-nube--3"></span>' +
            '<svg class="aero-cintas" viewBox="0 0 1200 400" preserveAspectRatio="none">' +
                '<defs><linearGradient id="aeroCinta" x1="0" x2="1"><stop offset="0" stop-color="#fff" stop-opacity="0"/><stop offset=".5" stop-color="#fff" stop-opacity=".6"/><stop offset="1" stop-color="#fff" stop-opacity="0"/></linearGradient></defs>' +
                '<path d="M-100 250 C 200 110, 500 380, 800 210 S 1180 150, 1300 230" stroke-width="46" opacity=".45"/>' +
                '<path d="M-100 290 C 240 170, 520 410, 820 250 S 1180 210, 1300 280" stroke-width="5"/>' +
                '<path d="M-100 320 C 260 220, 540 430, 840 290 S 1180 260, 1300 330" stroke-width="2"/>' +
            '</svg>' +
            '<span class="aero-pompa"></span><span class="aero-pompa"></span><span class="aero-pompa"></span><span class="aero-pompa"></span><span class="aero-pompa"></span>' +
            '<span class="aero-colina aero-colina--atras"></span><span class="aero-colina aero-colina--frente"></span>' +
        '</div>' +
        '<div class="aero-burbujas" aria-hidden="true"></div>';
    }

    function pintarCanal(c) {
        vista.className = 'canal tema-' + c.tema;
        vista.innerHTML =
            decoracion(c) +
            '<div class="canal__contenido">' +
                '<a class="canal__volver" href="#sala">← Volver a la sala</a>' +
                '<header class="canal__cabeza">' +
                    '<span class="canal__orbe">' + avatar(c, 'canal__avatar') + '</span>' +
                    '<div class="canal__datos">' +
                        '<h1 class="canal__nombre" id="nombreCanal" tabindex="-1">' + escapar(c.nombre) + '</h1>' +
                        '<p class="canal__fan" id="insigniaFan"' + (esFan(c) ? '' : ' hidden') + '>★ Eres fan de este canal</p>' +
                        '<p class="canal__lema">' + escapar(c.lema) + '</p>' +
                        '<ul class="canal__redes">' + c.redes.map(function (r) {
                            return '<li><a class="canal__boton canal__boton--red" href="' + r.url + '" target="_blank" rel="noopener">' + escapar(r.red) + ' ↗</a>' +
                                   (r.dato ? '<span>' + escapar(r.dato) + '</span>' : '') + '</li>';
                        }).join('') + '</ul>' +
                    '</div>' +
                    apoyoHTML(c) +
                '</header>' +
                '<nav class="canal__pestanas" aria-label="Secciones del canal">' + PESTANAS.map(function (p) {
                    return '<button type="button" class="canal__pestana" data-pestana="' + p.id + '" aria-pressed="' + (p.id === pestana) + '">' + p.nombre + '</button>';
                }).join('') + '</nav>' +
                '<div class="canal__panel" id="panelCanal">' + panel(c) + '</div>' +
            '</div>';
    }


    /* =====================================================
       3. NAVEGACIÓN: #sala o #id-del-canal
       ===================================================== */

    let canalActual = null;

    function mostrar() {
        const id = location.hash.replace('#', '');
        const c = CANALES.find(function (x) { return x.id === id; });
        if (c) {
            const nuevo = !canalActual || canalActual.id !== c.id;
            if (nuevo) pestana = 'videos';
            canalActual = c;
            clearInterval(cartelera.reloj);
            pintarCanal(c);
            sala.hidden = true;
            vista.hidden = false;
            document.title = c.nombre + ' · Sala de proyecciones · Oniria';
            window.scrollTo(0, 0);
            // La luz del proyector descubre el canal
            if (nuevo && !reducir && vista.animate) {
                vista.animate(
                    [{ clipPath: 'circle(0% at 50% 0%)', filter: 'brightness(2.2)' }, { clipPath: 'circle(150% at 50% 0%)', filter: 'brightness(1)' }],
                    { duration: 800, easing: 'cubic-bezier(.5,0,.2,1)' }
                );
            }
            const h = document.getElementById('nombreCanal');
            if (h) h.focus({ preventScroll: true });
            animarEntrada();
            detenerEfectos();
            if (c.tema === 'frutiger') detenerEfectos = efectosAero();
        } else {
            detenerEfectos();
            detenerEfectos = function () {};
            canalActual = null;
            vista.hidden = true;
            vista.innerHTML = '';
            sala.hidden = false;
            reiniciarReloj();
            document.title = 'Sala de proyecciones · Oniria';
            if (focoAntes) { const f = pantallas.querySelector('[href="' + focoAntes + '"]'); if (f) f.focus({ preventScroll: true }); }
        }
    }

    window.addEventListener('hashchange', mostrar);

    // Si una miniatura de YouTube no carga (sin internet), queda la portada de texto
    vista.addEventListener('error', function (e) {
        if (e.target.classList && e.target.classList.contains('video__miniatura')) e.target.remove();
    }, true);


    /* =====================================================
       ANIMACIONES
       ===================================================== */

    let detenerEfectos = function () {};

    // Las tarjetas entran una tras otra con un pequeño rebote
    function animarEntrada() {
        if (reducir || !Element.prototype.animate) return;
        const panelC = document.getElementById('panelCanal');
        if (!panelC) return;
        panelC.querySelectorAll('.video, .corto, .lista, .acerca').forEach(function (el, k) {
            el.animate(
                [{ opacity: 0, transform: 'translateY(22px) scale(.96)' }, { opacity: 1, transform: 'none' }],
                { duration: 560, delay: Math.min(k, 8) * 70, easing: 'cubic-bezier(.2,1.35,.4,1)', fill: 'backwards' }
            );
        });
    }

    // Frutiger Aero: burbujas que suben, siguen el puntero y se revientan al tocarlas
    function efectosAero() {
        const capa = vista.querySelector('.aero-burbujas');
        if (reducir || !capa || !Element.prototype.animate) return function () {};

        const vivas = new Set();
        const angosta = window.innerWidth < 640;
        const MAX = angosta ? 8 : 18;

        function crear(x, y, tam, subir, duracion, rastro) {
            const b = document.createElement('span');
            b.className = 'aero-burbuja' + (rastro ? ' aero-burbuja--rastro' : '');
            b.style.width = b.style.height = tam + 'px';
            b.style.left = (x - tam / 2) + 'px';
            b.style.top = (y - tam / 2) + 'px';
            capa.appendChild(b);
            const d = (Math.random() - 0.5) * (rastro ? 30 : 90);
            const anim = b.animate([
                { transform: 'translate(0,0) scale(.3)', opacity: 0 },
                { transform: 'translate(' + (d * 0.3) + 'px,' + (-subir * 0.12) + 'px) scale(1)', opacity: 1, offset: 0.12 },
                { transform: 'translate(' + (-d * 0.4) + 'px,' + (-subir * 0.55) + 'px) scale(1)', opacity: 1, offset: 0.6 },
                { transform: 'translate(' + d + 'px,' + (-subir) + 'px) scale(1.06)', opacity: 0 }
            ], { duration: duracion, easing: 'linear' });
            b._anim = anim;
            vivas.add(b);
            anim.onfinish = function () { vivas.delete(b); b.remove(); };
            return b;
        }

        function fondoVisible() {
            const r = capa.getBoundingClientRect();
            return Math.min(r.height, window.innerHeight - r.top);
        }

        function ambiente(alto) {
            if (document.hidden || vivas.size >= MAX) return;
            const ancho = capa.clientWidth;
            const tam = angosta ? 10 + Math.random() * 20 : 14 + Math.random() * 34;
            const base = alto != null ? alto : fondoVisible() + tam;
            crear(Math.random() * ancho, base, tam, window.innerHeight * (0.7 + Math.random() * 0.3), 9000 + Math.random() * 6000, false);
        }

        // Unas cuantas desde el inicio, a distintas alturas
        const r0 = capa.getBoundingClientRect();
        for (let i = 0; i < (angosta ? 3 : 6); i++) ambiente(Math.max(0, -r0.top) + Math.random() * window.innerHeight);
        const reloj = setInterval(ambiente, angosta ? 1800 : 1100);

        // Rastro de burbujitas detrás del mouse
        let ultimo = 0;
        function mover(e) {
            if (e.pointerType !== 'mouse' || e.timeStamp - ultimo < 70 || vivas.size >= MAX + 12) return;
            ultimo = e.timeStamp;
            const r = capa.getBoundingClientRect();
            crear(e.clientX - r.left, e.clientY - r.top, 6 + Math.random() * 9, 60 + Math.random() * 40, 1100, true);
        }

        // Tocar una burbuja la revienta (sin bloquear botones ni enlaces)
        function reventar(b) {
            const r = capa.getBoundingClientRect();
            const br = b.getBoundingClientRect();
            const cx = br.left + br.width / 2 - r.left;
            const cy = br.top + br.height / 2 - r.top;
            vivas.delete(b);
            b._anim.cancel();
            b.remove();
            const aro = document.createElement('span');
            aro.className = 'aero-estallido';
            aro.style.left = (cx - br.width / 2) + 'px';
            aro.style.top = (cy - br.height / 2) + 'px';
            aro.style.width = aro.style.height = br.width + 'px';
            capa.appendChild(aro);
            aro.animate([{ transform: 'scale(.8)', opacity: 1 }, { transform: 'scale(1.6)', opacity: 0 }], { duration: 320, easing: 'ease-out' })
                .onfinish = function () { aro.remove(); };
            for (let i = 0; i < 6; i++) {
                const g = document.createElement('span');
                g.className = 'aero-gota';
                g.style.left = cx + 'px';
                g.style.top = cy + 'px';
                capa.appendChild(g);
                const ang = (i / 6) * Math.PI * 2 + Math.random() * 0.5;
                const dist = br.width * 0.6 + Math.random() * 14;
                g.animate([
                    { transform: 'translate(-50%,-50%)', opacity: 1 },
                    { transform: 'translate(calc(-50% + ' + Math.cos(ang) * dist + 'px), calc(-50% + ' + (Math.sin(ang) * dist + 10) + 'px)) scale(.4)', opacity: 0 }
                ], { duration: 420, easing: 'cubic-bezier(.2,.7,.4,1)' }).onfinish = function () { g.remove(); };
            }
        }

        function tocar(e) {
            vivas.forEach(function (b) {
                if (b.classList.contains('aero-burbuja--rastro')) return;
                const br = b.getBoundingClientRect();
                const m = 8;
                if (e.clientX >= br.left - m && e.clientX <= br.right + m && e.clientY >= br.top - m && e.clientY <= br.bottom + m) reventar(b);
            });
        }

        vista.addEventListener('pointermove', mover);
        vista.addEventListener('pointerdown', tocar);

        return function () {
            clearInterval(reloj);
            vista.removeEventListener('pointermove', mover);
            vista.removeEventListener('pointerdown', tocar);
            vivas.forEach(function (b) { b.remove(); });
            vivas.clear();
        };
    }

    pantallas.addEventListener('click', function (e) {
        const a = e.target.closest('a.hub');
        if (a) focoAntes = a.getAttribute('href');
    });

    vista.addEventListener('click', function (e) {
        const p = e.target.closest('[data-pestana]');
        const ver = e.target.closest('[data-ver]');
        if (p) {
            pestana = p.dataset.pestana;
            vista.querySelectorAll('[data-pestana]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.pestana === pestana)); });
            document.getElementById('panelCanal').innerHTML = panel(canalActual);
            animarEntrada();
        } else if (ver) {
            abrirVideo(canalActual, Number(ver.dataset.ver));
        } else if (e.target.closest('[data-desbloquear]')) {
            const k = Number(e.target.closest('[data-desbloquear]').dataset.desbloquear);
            const v = canalActual.videos[k];
            const r = Economia.desbloquear('extra:' + idVideo(canalActual, k), PRO.extra, 'Extra: ' + v.titulo);
            if (r.ok) {
                document.getElementById('panelCanal').innerHTML = panel(canalActual);
                if (typeof Logros !== 'undefined') Logros.desbloquear('llave-en-mano');
                abrirVideo(canalActual, k);
            } else {
                Economia.abrirBilletera();
            }
        } else if (e.target.closest('[data-apoyo]')) {
            const b = e.target.closest('[data-apoyo]');
            const n = Number(b.dataset.apoyo);
            const caja = document.getElementById('apoyoConfirmar');
            caja.hidden = false;
            caja.innerHTML = '<p>¿Dar ' + n + ' tokens a ' + escapar(canalActual.nombre) + '?</p>' +
                '<button type="button" class="apoyo__si" data-apoyo-si="' + n + '">Sí, apoyar</button>' +
                '<button type="button" class="apoyo__no" data-apoyo-no>Cancelar</button>';
            caja.querySelector('.apoyo__si').focus();
        } else if (e.target.closest('[data-apoyo-si]')) {
            const b = e.target.closest('[data-apoyo-si]');
            apoyar(canalActual, Number(b.dataset.apoyoSi), b);
        } else if (e.target.closest('[data-apoyo-no]')) {
            document.getElementById('apoyoConfirmar').hidden = true;
        } else if (e.target.closest('[data-billetera]')) {
            Economia.abrirBilletera();
        }
    });


    /* =====================================================
       4. REPRODUCTOR (cuando un video tiene su ID de YouTube)
       ===================================================== */

    let premio = { reloj: null, transcurrido: 0, c: null, k: -1 };

    function abrirVideo(c, k) {
        const v = c && c.videos[k];
        if (!v || !sePuedeVer(v) || bloqueado(c, k)) return;
        focoAntes = focoAntes || null;
        const marco = reproductor.querySelector('.reproductor__marco');
        if (v.youtube && navigator.onLine === false) {
            marco.innerHTML = '<p class="reproductor__aviso">Necesitas conexión a internet para ver este video.</p>';
        } else if (v.youtube && location.protocol === 'file:') {
            // Abierta como archivo (doble clic): YouTube no deja reproducir sin saber desde qué página se pide
            marco.innerHTML = '<div class="reproductor__aviso"><p>Para ver el video aquí, abre la página con Live Server o desde internet (no con doble clic al archivo).</p>' +
                '<a class="canal__boton canal__boton--dorado" href="https://www.youtube.com/watch?v=' + encodeURIComponent(v.youtube) + '" target="_blank" rel="noopener">Verlo en YouTube ↗</a></div>';
        } else if (v.youtube) {
            // YouTube necesita saber desde qué página se reproduce (si no, muestra "Error 153")
            const origen = /^https?:/.test(location.protocol) ? '&origin=' + encodeURIComponent(location.origin) : '';
            marco.innerHTML =
                '<iframe src="https://www.youtube-nocookie.com/embed/' + encodeURIComponent(v.youtube) + '?autoplay=1&rel=0&playsinline=1' + origen + '" title="' + escapar(v.titulo) + '" ' +
                'referrerpolicy="strict-origin-when-cross-origin" ' +
                'allow="autoplay; encrypted-media; picture-in-picture; fullscreen" allowfullscreen></iframe>';
        } else {
            marco.innerHTML = '<video src="' + v.archivo + '"' + (v.imagen ? ' poster="' + v.imagen + '"' : '') + ' controls autoplay playsinline loop></video>';
        }
        reproductor.querySelector('.reproductor__titulo').textContent = v.titulo;
        // Plan B siempre a la mano: abrir el video en YouTube
        const externo = document.getElementById('enlaceYoutube');
        externo.hidden = !v.youtube;
        if (v.youtube) externo.href = 'https://www.youtube.com/watch?v=' + encodeURIComponent(v.youtube);
        reproductor.classList.add('abierta');
        reproductor.querySelector('.ventana__cerrar').focus();
        iniciarPremio(c, k);
    }

    // Mientras la ventana está abierta (y la pestaña visible) corre el minuto del premio
    function iniciarPremio(c, k) {
        const caja = document.getElementById('premioVideo');
        clearInterval(premio.reloj);
        premio = { reloj: null, transcurrido: 0, c: c, k: k };
        if (!hayEconomia) { caja.hidden = true; return; }
        caja.hidden = false;
        caja.classList.remove('es-ganado');
        const id = idVideo(c, k);
        if (vistosHoy().indexOf(id) !== -1) {
            caja.innerHTML = '<span class="premio__texto">Ya ganaste tokens con este video hoy.</span>';
            return;
        }
        if (cuposVideo() === 0) {
            caja.innerHTML = '<span class="premio__texto">Ya ganaste tus tokens por ver videos hoy (' + CONFIG_ECONOMIA.topes.videos + '/' + CONFIG_ECONOMIA.topes.videos + '). Mañana hay más.</span>';
            return;
        }
        caja.innerHTML = Economia.moneda(18) +
            '<span class="premio__texto">Mira 1 minuto y gana <strong>' + PRO.tokensPorVideo + ' tokens</strong></span>' +
            '<span class="premio__barra"><span id="premioBarra"></span></span>' +
            '<span class="premio__tiempo" id="premioTiempo">' + PRO.segundos + ' s</span>';
        premio.reloj = setInterval(function () {
            if (document.hidden || !reproductor.classList.contains('abierta')) return;
            premio.transcurrido += 0.25;
            const pct = Math.min(100, premio.transcurrido / PRO.segundos * 100);
            const barra = document.getElementById('premioBarra');
            if (barra) barra.style.width = pct + '%';
            const t = document.getElementById('premioTiempo');
            if (t) t.textContent = Math.max(0, Math.ceil(PRO.segundos - premio.transcurrido)) + ' s';
            if (premio.transcurrido >= PRO.segundos) {
                clearInterval(premio.reloj);
                if (typeof Movimiento !== 'undefined') Movimiento.desde(caja);
                const r = Economia.ganar('videos', PRO.tokensPorVideo, 'Viste: ' + c.videos[k].titulo);
                marcarVisto(id);
                caja.classList.add('es-ganado');
                caja.innerHTML = Economia.moneda(18) + '<span class="premio__texto">' +
                    (r.ok ? '¡Ganaste <strong>+' + PRO.tokensPorVideo + ' tokens</strong>! Gracias por ver.' : 'Ya llegaste al tope de hoy.') + '</span>';
            }
        }, 250);
    }

    function cerrarVideo() {
        clearInterval(premio.reloj);
        reproductor.classList.remove('abierta');
        reproductor.querySelector('.reproductor__marco').innerHTML = '';
        // Actualiza las fichas de "+2 al ver" / "Visto hoy"
        if (canalActual && pestana === 'videos') document.getElementById('panelCanal').innerHTML = panel(canalActual);
        pintarGanar();
    }

    reproductor.addEventListener('click', function (e) {
        if (e.target === reproductor || e.target.closest('.ventana__cerrar')) cerrarVideo();
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && reproductor.classList.contains('abierta')) cerrarVideo();
    });


    /* ---------- Arranque ---------- */
    pintarSala();
    mostrar();
    if (hayEconomia) Economia.alCambiar(pintarGanar);

})();
