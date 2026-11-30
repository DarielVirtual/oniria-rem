/* =========================================================
   ONIRIA · BIBLIOTECA (estante infinito del catálogo)
   ---------------------------------------------------------
   LO QUE PUEDES EDITAR:

   1. CINTAS: el catálogo, en el orden del estante.
      - titulo, anio, sinopsis: los textos.
      - categoria: el formato → 'experiencia' | 'comic' | 'novela' | 'relato' | 'animacion' | 'ilustracion'
      - color: una de las combinaciones de COLORES (por ejemplo 'oro', 'noche', 'sangre')
      - capitulos (cómic y novela): el primero es GRATIS, los demás
        cuestan lo que diga CONFIG_ECONOMIA en js/economia.js.
          · cómic:  { titulo, vinetas: [{ texto, x, y, zoom }] }
                    o { titulo, pagina: 'archivo.html' } si el capítulo tiene su propia página
                    x, y = qué parte de "paneles" se ve (0 a 100), zoom = acercamiento
          · novela: { titulo, parrafos: ['...', '...'] }
      - ilustración: se ve a color en el visor (arte.src). "nota" = texto corto.
      - animación: "video" = archivo mp4 y "duracion".
      - experiencia: "parrafos".
      - arte.portada (opcional): la portada ya diseñada (900×1200, 3:4). Se ve
        tal cual, sin redibujar el título. Si no hay, se arma una portada con
        el título y la imagen en dos tonos.
      - pagina (en cada capítulo, opcional): el capítulo se lee en su propia
        página (Insiders, Bleeding Souls, Dentro del bosque, El Umbrante…).
      - arte: la imagen de portada y lomo (se pinta en dos tonos).
        arte.mini (opcional): versión chica para el estante (assets/img/biblioteca/),
        ya recortada; carga mucho más rápido. Si no hay, se usa arte.src.
        arte.caja = [x, y, ancho, alto] en píxeles de la imagen original;
        arte.ajuste 'slice' llena, 'meet' muestra el objeto completo;
        arte.fondo 'oscuro' | 'claro' detrás de imágenes transparentes.

      - nota (ilustraciones): descripción corta que se ve debajo de la imagen.

   2. CATEGORIAS: las pestañas (formatos del catálogo). Las que no tienen
      piezas no se muestran.
   3. COLORES: las combinaciones de la paleta para lomos y portadas.
   ========================================================= */

const CATEGORIAS = [
    { id: 'todas',       nombre: 'Todo' },
    { id: 'experiencia', nombre: 'Experiencia',   singular: 'Experiencia' },
    { id: 'comic',       nombre: 'Cómic',         singular: 'Cómic' },
    { id: 'novela',      nombre: 'Novela',        singular: 'Novela' },
    { id: 'relato',      nombre: 'Relato',        singular: 'Relato' },
    { id: 'animacion',   nombre: 'Animación',     singular: 'Animación' },
    { id: 'ilustracion', nombre: 'Ilustraciones', singular: 'Ilustración' }
];

const COLORES = {
    //           fondo de la caja   texto        tonos de la imagen (oscuro, claro)
    oro:     { fondo: '#e5b84b', tinta: '#11162b', duo: ['#11162b', '#f6e7b8'] },
    noche:   { fondo: '#302a59', tinta: '#f4d77b', duo: ['#0b0f22', '#b8a7e8'] },
    lavanda: { fondo: '#b8a7e8', tinta: '#11162b', duo: ['#1d1a3d', '#f7f3ff'] },
    violeta: { fondo: '#7564b8', tinta: '#ffffff', duo: ['#11162b', '#f4d77b'] },
    // Colores de libros con portada propia (lomo y franja inferior)
    sangre:  { fondo: '#4a0d12', tinta: '#e9d47e', duo: ['#14040a', '#e7a99a'] },
    bosque:  { fondo: '#14272a', tinta: '#e2a77d', duo: ['#050c0d', '#9fd3c0'] },
    insiders:{ fondo: '#1c1622', tinta: '#f2c9d8', duo: ['#08070d', '#f2c9d8'] },
    umbrante:{ fondo: '#011234', tinta: '#f2be4a', duo: ['#010a1e', '#d7d93c'] }
};

const IMG = 'assets/img/';

const CINTAS = [
    // ---------- RELATO DESTACADO (modo lectura en su propia página) ----------
    {
        id: 'el-umbrante', titulo: 'El Umbrante', categoria: 'relato', anio: 2026, color: 'umbrante',
        sinopsis: 'Después de cuarenta años amasando, una panadera llega a la recepción de Oniria. El portero sin rostro le ofrece una llave… y una manzana. Al otro lado de la puerta, alguien lleva veintiséis años esperando que le abran.',
        autor: 'Dariel Bárcenas Orozco',
        arte: { portada: IMG + 'biblioteca/el-umbrante/portada.webp', mini: IMG + 'biblioteca/el-umbrante/portada.webp', ajuste: 'slice' },
        capitulos: [
            { titulo: 'El Umbrante', pagina: 'el-umbrante.html?cap=1' }
        ]
    },

    // ---------- CÓMIC (varios capítulos, el primero gratis) ----------
    {
        id: 'insiders', titulo: 'Insiders', categoria: 'comic', anio: 2026, color: 'insiders',
        sinopsis: 'Del Internado nadie sale de noche. Tomás encuentra una televisión encendida en medio del bosque; Lucía lleva cuarenta y siete noches escarbando con cucharas. Un cómic con escenas en movimiento.',
        arte: { portada: IMG + 'biblioteca/insiders/portada.webp', mini: IMG + 'biblioteca/insiders/portada.webp', ajuste: 'slice' },
        // Cada capítulo se lee en su propia página (insiders.html), con efecto parallax
        capitulos: [
            { titulo: 'El bosque que murmura', pagina: 'insiders.html?cap=1' },
            { titulo: 'La niña de las cucharas', pagina: 'insiders.html?cap=2' }
        ]
    },

    // ---------- NOVELA (modo lectura en su propia página) ----------
    {
        id: 'bleeding-souls', titulo: 'Bleeding Souls', categoria: 'novela', anio: 2026, color: 'sangre',
        sinopsis: 'En el fin del mundo, un hechicero moribundo lanza su último hechizo hacia el pasado. Siglos antes, en el palacio de Krocknos, el demonio del rencor, despierta el prisionero que podría detenerlo: un humano.',
        autor: 'David Guerrero',
        arte: { portada: IMG + 'biblioteca/bleeding-souls/portada.webp', mini: IMG + 'biblioteca/bleeding-souls/portada.webp', ajuste: 'slice' },
        capitulos: [
            { titulo: 'Prólogo · En el fin del mundo', pagina: 'bleeding-souls.html?cap=1' },
            { titulo: 'Futuro incierto', pagina: 'bleeding-souls.html?cap=2' },
            { titulo: 'Memorias confusas', pagina: 'bleeding-souls.html?cap=3' },
            { titulo: 'Penas desconcertantes', pagina: 'bleeding-souls.html?cap=4' },
            { titulo: 'Descubrimientos internos', pagina: 'bleeding-souls.html?cap=5' },
            { titulo: 'Amarga revelación', pagina: 'bleeding-souls.html?cap=6' }
        ]
    },

    // ---------- RELATO (modo lectura en su propia página) ----------
    {
        id: 'dentro-del-bosque', titulo: 'Dentro del bosque', categoria: 'relato', anio: 2026, color: 'bosque',
        sinopsis: 'Llueve sobre Snow Hill. Austin apareció muerto al borde del bosque y Howard sigue desaparecido. Kenai vuelve al pueblo y recuerda una palabra de los cuentos de su abuelo: wendigo.',
        autor: 'Rocio Ivonne Aguirre Mora',
        arte: { portada: IMG + 'biblioteca/dentro-del-bosque/portada.webp', mini: IMG + 'biblioteca/dentro-del-bosque/portada.webp', ajuste: 'slice' },
        capitulos: [
            { titulo: 'Dentro del bosque', pagina: 'dentro-del-bosque.html?cap=1' }
        ]
    },

    // ---------- NOVELA CORTA (se lee en el lector de esta página) ----------
    {
        id: 'tren', titulo: 'El último tren a la luna', categoria: 'novela', anio: 2026, color: 'noche',
        sinopsis: 'Cada noche, a las 3:33, un tren sin conductor sale de un andén vacío. Esta novela sigue el único viaje del que alguien volvió para contarlo.',
        arte: { mini: IMG + 'biblioteca/tren.webp', src: IMG + 'exterior/capa-11-luna.webp', ancho: 1920, alto: 1080, caja: [110, 20, 520, 480], ajuste: 'meet', fondo: 'oscuro' },
        capitulos: [
            { titulo: 'Andén cero', parrafos: [
                'Mara llegó a la estación cuando el reloj marcaba las 3:32. El andén cero no aparecía en ningún mapa, pero sus pies sabían el camino como si lo hubieran caminado mil veces.',
                'El tren esperaba con las puertas abiertas. No había conductor, ni boletero, ni ruido de motor. Solo un vagón iluminado con lámparas de papel y un asiento libre junto a la ventana.',
                'Cuando el reloj dio la hora, las vías se despegaron del suelo y empezaron a subir.'
            ] },
            { titulo: 'Los pasajeros dormidos', parrafos: [
                'Todos los demás pasajeros dormían. Algunos sonreían, otros murmuraban nombres que Mara no conocía.',
                'Una niña con abrigo amarillo abrió un ojo y le dijo en voz baja: «No te duermas. Si te duermes, te quedas».',
                'Afuera, la ciudad se volvía pequeña, como una maqueta de luces olvidada en el fondo de un cajón.'
            ] },
            { titulo: 'Estación Menguante', parrafos: [
                'El tren se detuvo en una estación hecha de polvo plateado. En el letrero se leía MENGUANTE, y debajo, con letra a mano: «Último llamado para recordar».',
                'Un hombre con sombrero de copa vendía frascos con recuerdos ajenos. Mara reconoció uno: era el olor de la cocina de su abuela.',
                '—Ese no está a la venta —dijo el vendedor—. Ese lo vas a tener que ganar.'
            ] },
            { titulo: 'El regreso', parrafos: [
                'Nadie le había dicho cómo volver. Mara entendió que el tren solo bajaba si alguien seguía despierto para guiarlo.',
                'Tomó la mano de la niña del abrigo amarillo y juntas contaron las estrellas hacia atrás, de cien a cero.',
                'Cuando abrió los ojos, estaba en su cama. En la mesa de noche había un boleto con fecha de mañana.'
            ] }
        ]
    },

    // ---------- ANIMACIÓN ----------
    {
        id: 'nubes', titulo: 'Fábrica de nubes', categoria: 'animacion', anio: 2026, color: 'lavanda',
        sinopsis: 'En el barrio industrial las chimeneas no echan humo: echan nubes con la forma de las cosas que la gente olvidó.',
        arte: { mini: IMG + 'biblioteca/nubes.webp', src: IMG + 'fabrica/fabrica_nubes.webp', ancho: 1920, alto: 1080, caja: [1060, 0, 810, 1080] },
        video: IMG + 'recepcion/recepcion_portada_web.mp4', duracion: '0:10'
    },

    // ---------- ILUSTRACIONES ----------
    {
        id: 'humo', titulo: 'La biblioteca de humo', categoria: 'ilustracion', anio: 2026, color: 'violeta',
        sinopsis: 'Un pasillo que no aparece en los planos del edificio, iluminado por una sola ventana.',
        nota: 'Ilustración digital de la Biblioteca, en el primer piso del edificio.',
        arte: { mini: IMG + 'biblioteca/humo.webp', src: IMG + 'recepcion/biblioteca.webp', ancho: 600, alto: 800, caja: [0, 0, 600, 800] }
    },
    {
        id: 'senal', titulo: 'Señal de emergencia', categoria: 'ilustracion', anio: 2026, color: 'oro',
        sinopsis: 'La cabina de radio donde alguien sigue pidiendo auxilio con tu propia voz.',
        nota: 'Ilustración digital de la Sala de comunicaciones.',
        arte: { mini: IMG + 'biblioteca/senal.webp', src: IMG + 'recepcion/comunicaciones.webp', ancho: 600, alto: 800, caja: [0, 0, 600, 800] }
    },
    {
        id: 'turno', titulo: 'La fábrica que no duerme', categoria: 'ilustracion', anio: 2026, color: 'noche',
        sinopsis: 'Engranes que siguen girando cuando todos se van a casa.',
        nota: 'Ilustración digital de La Fábrica.',
        arte: { mini: IMG + 'biblioteca/turno.webp', src: IMG + 'recepcion/fabrica.webp', ancho: 600, alto: 800, caja: [0, 0, 600, 800] }
    },
    {
        id: 'vigilia', titulo: 'Laboratorio de vigilia', categoria: 'ilustracion', anio: 2026, color: 'lavanda',
        sinopsis: 'Frascos donde se guardan los sueños que alguien trajo de vuelta.',
        nota: 'Ilustración digital del Laboratorio.',
        arte: { mini: IMG + 'biblioteca/vigilia.webp', src: IMG + 'recepcion/laboratorio.webp', ancho: 600, alto: 800, caja: [0, 0, 600, 800] }
    },
    {
        id: 'funcion', titulo: 'Función de las 3 a.m.', categoria: 'ilustracion', anio: 2026, color: 'violeta',
        sinopsis: 'Un cine que solo abre de madrugada y un público que decide el final.',
        nota: 'Ilustración digital de la Sala de proyecciones.',
        arte: { mini: IMG + 'biblioteca/funcion.webp', src: IMG + 'recepcion/proyecciones.webp', ancho: 600, alto: 800, caja: [0, 0, 600, 800] }
    },
    {
        id: 'titeres', titulo: 'Los trabajadores', categoria: 'ilustracion', anio: 2026, color: 'oro',
        sinopsis: 'Pequeños habitantes de la Somniosfera. Llevan jardines en la cabeza y cosechan y trabajan de lunes a domingo para Oniria.',
        nota: 'Concept art 3D de los oniris.',
        arte: { mini: IMG + 'biblioteca/titeres.webp', src: IMG + 'biblioteca/trabajadores.webp', ancho: 1920, alto: 1080, caja: [0, 0, 1920, 1080] }
    },
    {
        id: 'tapiz', titulo: 'Papel tapiz', categoria: 'ilustracion', anio: 2026, color: 'noche',
        sinopsis: 'Detrás de cada capa de papel de la casa de la abuela hay un verano distinto.',
        nota: 'Patrón del papel tapiz de la Recepción.',
        arte: { mini: IMG + 'biblioteca/tapiz.webp', src: IMG + 'recepcion/tapiz.webp', ancho: 512, alto: 512, caja: [0, 0, 512, 512] }
    },
    {
        id: 'esmeralda', titulo: 'Ciudad esmeralda', categoria: 'ilustracion', anio: 2026, color: 'lavanda',
        sinopsis: 'La ciudad vista desde lo alto, la noche en que todas las ventanas se encendieron a la vez.',
        nota: 'Ilustración digital de la ciudad de Oniria.',
        arte: { mini: IMG + 'biblioteca/esmeralda.webp', src: IMG + 'fabrica/fabrica_banner.webp', ancho: 1200, alto: 467, caja: [300, 0, 600, 467] }
    },
    {
        id: 'demonio-del-rencor', titulo: 'El demonio del rencor', categoria: 'ilustracion', anio: 2026, color: 'sangre',
        sinopsis: 'Un esqueleto con cuernos cubierto por el infierno.',
        nota: 'Ilustración de Wiltmit, el antagonista del prólogo de Bleeding Souls.',
        arte: { mini: IMG + 'biblioteca/wiltmit-simbolo.webp', src: IMG + 'biblioteca/wiltmit.webp', ancho: 1122, alto: 1402, caja: [0, 0, 1122, 1402] }
    }
];

// Pieza con la que abre la página (posición en la lista, empezando en 0)
const CINTA_INICIAL = 1;


/* ---------- A partir de aquí no hace falta editar ---------- */

(function () {

    const N = CINTAS.length;
    const COPIAS = 3;                 // el estante se repite 3 veces para que nunca se vea el final
    const TOTAL = N * COPIAS;
    const EASE = 'cubic-bezier(.2,.8,.2,1)';
    const EASE_HOJA = 'cubic-bezier(.76,0,.18,1)';
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const SVGNS = 'http://www.w3.org/2000/svg';

    const biblio = document.getElementById('biblio');
    const estante = document.getElementById('estante');
    const escenario = document.getElementById('escenario');
    const botonReproducir = document.getElementById('reproducir');
    const cursor = document.getElementById('cursor');
    const ficha = document.getElementById('ficha');
    const navCategorias = document.getElementById('categorias');
    const indicador = navCategorias.querySelector('.categorias__indicador');

    document.getElementById('totalCintas').textContent = N;
    if (typeof PIE_FRASE !== 'undefined') document.getElementById('pieFrase').textContent = PIE_FRASE;
    if (typeof PIE_DERECHOS !== 'undefined') document.getElementById('pieDerechos').textContent = PIE_DERECHOS;

    function categoria(id) {
        return CATEGORIAS.find(function (c) { return c.id === id; }) || CATEGORIAS[0];
    }

    function codigo(i) {
        return 'REM-' + String(i + 1).padStart(3, '0');
    }

    /* ---------- Precios y desbloqueos (js/economia.js) ---------- */

    const HAY_ECONOMIA = typeof Economia !== 'undefined';
    const COSTOS = HAY_ECONOMIA ? Economia.CONFIG.costos : { comic: 50, novela: 40, relato: 30, experiencia: 40, animacion: 100, ilustracion: 15 };

    function tieneCapitulos(c) { return Array.isArray(c.capitulos) && c.capitulos.length > 0; }

    // id con el que se guarda el desbloqueo (por capítulo o por pieza)
    function idDesbloqueo(c, cap) { return tieneCapitulos(c) ? c.id + ':cap' + cap : c.id; }

    function costoDe(c, cap) {
        if (tieneCapitulos(c) && cap === 1) return 0;          // el primer capítulo es gratis
        return COSTOS[c.categoria] || 0;
    }

    function abierto(c, cap) {
        if (costoDe(c, cap) === 0) return true;
        return HAY_ECONOMIA && Economia.desbloqueado(idDesbloqueo(c, cap));
    }

    function completa(c) {
        if (!tieneCapitulos(c)) return abierto(c, 1);
        return c.capitulos.every(function (x, k) { return abierto(c, k + 1); });
    }

    // Resumen corto para la leyenda y la ficha
    function resumenPrecio(c) {
        if (tieneCapitulos(c)) {
            const n = c.capitulos.length;
            if (n === 1) return '1 capítulo · gratis';
            return n + ' capítulos · ' + (completa(c) ? 'todos desbloqueados' : '1º gratis · ' + COSTOS[c.categoria] + ' tokens c/u');
        }
        return completa(c) ? 'Desbloqueada' : COSTOS[c.categoria] + ' tokens';
    }

    function escapar(t) {
        return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }


    /* =====================================================
       1. DIBUJO DE LOMOS Y PORTADAS (SVG)
       ===================================================== */

    // Filtros de dos tonos (uno por color), compartidos por todas las cintas
    function crearFiltros() {
        const svg = document.createElementNS(SVGNS, 'svg');
        svg.setAttribute('width', '0');
        svg.setAttribute('height', '0');
        svg.setAttribute('aria-hidden', 'true');
        svg.style.position = 'absolute';

        function hex(h) { return [1, 3, 5].map(function (k) { return (parseInt(h.substr(k, 2), 16) / 255).toFixed(3); }); }

        let html = '<defs>';
        Object.keys(COLORES).forEach(function (nombre) {
            const a = hex(COLORES[nombre].duo[0]);
            const b = hex(COLORES[nombre].duo[1]);
            html +=
                '<filter id="duo-' + nombre + '" color-interpolation-filters="sRGB">' +
                '<feColorMatrix type="matrix" values=".2126 .7152 .0722 0 0  .2126 .7152 .0722 0 0  .2126 .7152 .0722 0 0  0 0 0 1 0"/>' +
                '<feComponentTransfer>' +
                    '<feFuncR type="linear" slope="1.35" intercept="-.12"/>' +
                    '<feFuncG type="linear" slope="1.35" intercept="-.12"/>' +
                    '<feFuncB type="linear" slope="1.35" intercept="-.12"/>' +
                '</feComponentTransfer>' +
                '<feComponentTransfer>' +
                    '<feFuncR type="table" tableValues="' + a[0] + ' ' + b[0] + '"/>' +
                    '<feFuncG type="table" tableValues="' + a[1] + ' ' + b[1] + '"/>' +
                    '<feFuncB type="table" tableValues="' + a[2] + ' ' + b[2] + '"/>' +
                '</feComponentTransfer>' +
                '</filter>';
        });
        Object.keys(COLORES).forEach(function (nombre) {
            html += '<linearGradient id="sombra-portada-' + nombre + '" x1="0" x2="0" y1="0" y2="1">' +
                    '<stop offset="0" stop-color="' + COLORES[nombre].fondo + '" stop-opacity="0"/>' +
                    '<stop offset="1" stop-color="' + COLORES[nombre].fondo + '" stop-opacity=".9"/></linearGradient>';
        });
        html += '<linearGradient id="sombra-lomo" x1="0" x2="1" y1="0" y2="0">' +
                '<stop offset="0" stop-color="#000" stop-opacity=".35"/>' +
                '<stop offset=".18" stop-color="#000" stop-opacity="0"/>' +
                '<stop offset=".8" stop-color="#fff" stop-opacity=".06"/>' +
                '<stop offset="1" stop-color="#000" stop-opacity=".3"/>' +
                '</linearGradient></defs>';
        svg.innerHTML = html;
        document.body.appendChild(svg);
    }

    // Medimos el texto con canvas para que los títulos quepan
    const medidor = document.createElement('canvas').getContext('2d');
    function ancho(texto, tam, peso, familia, espaciado) {
        medidor.font = peso + ' ' + tam + 'px ' + familia;
        return medidor.measureText(texto).width + (espaciado || 0) * texto.length;
    }

    const TITULOS = '"Unbounded", sans-serif';
    const ETIQUETAS = '"Space Grotesk", sans-serif';

    // Parte el título en renglones que quepan en "anchoMax", máximo 3 renglones
    function acomodarTitulo(texto, anchoMax, altoMax) {
        const palabras = texto.toUpperCase().split(' ');
        for (let tam = 72; tam >= 26; tam -= 2) {
            const renglones = [];
            let actual = '';
            let cabe = true;
            palabras.forEach(function (p) {
                if (ancho(p, tam, 700, TITULOS) > anchoMax) cabe = false;
                const prueba = actual ? actual + ' ' + p : p;
                if (ancho(prueba, tam, 700, TITULOS) <= anchoMax) actual = prueba;
                else { renglones.push(actual); actual = p; }
            });
            renglones.push(actual);
            if (cabe && renglones.length <= 3 && renglones.length * tam * 1.02 <= altoMax) return { tam: tam, renglones: renglones };
        }
        return { tam: 26, renglones: [texto.toUpperCase()] };
    }

    // Ventana con el arte en dos tonos
    function ventanaArte(c, x, y, w, h) {
        const col = COLORES[c.color];
        const a = c.arte;
        const fondo = a.fondo === 'claro' ? col.duo[1] : col.duo[0];
        const caja = a.caja;
        // Con miniatura (ya recortada) basta con encajarla; si no, se recorta la imagen grande
        const imagen = a.mini
            ? '<image href="' + a.mini + '" x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" preserveAspectRatio="xMidYMid ' + (a.ajuste || 'slice') + '" filter="url(#duo-' + c.color + ')"/>'
            : '<svg x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" viewBox="' + caja.join(' ') + '" preserveAspectRatio="xMidYMid ' + (a.ajuste || 'slice') + '">' +
              '<image href="' + a.src + '" width="' + a.ancho + '" height="' + a.alto + '" filter="url(#duo-' + c.color + ')"/></svg>';
        return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="' + fondo + '"/>' +
            imagen +
            '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="' + h + '" fill="none" stroke="' + col.tinta + '" stroke-width="2.5"/>';
    }

    // Portada con arte propio: la ilustración arriba (3:4) y una franja con los datos
    function portadaConArte(c, i) {
        const col = COLORES[c.color];
        const etiqueta = (categoria(c.categoria).singular || '') + ' · ' + codigo(i);
        const alto = 632;   // 474 × 632 = 3:4
        return '<rect width="474" height="900" fill="' + col.fondo + '"/>' +
            '<image href="' + c.arte.portada + '" x="0" y="0" width="474" height="' + alto + '" preserveAspectRatio="xMidYMid slice"/>' +
            '<rect x="0" y="' + (alto - 60) + '" width="474" height="60" fill="url(#sombra-portada-' + c.color + ')"/>' +
            '<line x1="36" x2="438" y1="' + (alto + 1) + '" y2="' + (alto + 1) + '" stroke="' + col.tinta + '" stroke-opacity=".5" stroke-width="2"/>' +
            insignia(c, col, alto + 38) +
            '<text x="36" y="' + (alto + 64) + '" font-family=\'' + ETIQUETAS + '\' font-weight="600" font-size="17" letter-spacing="3.4" fill="' + col.tinta + '">ONIRIA</text>' +
            (c.autor ? '<text x="36" y="' + (alto + 108) + '" font-family=\'' + ETIQUETAS + '\' font-weight="500" font-size="22" fill="' + col.tinta + '" fill-opacity=".85">' + escapar(c.autor) + '</text>' : '') +
            '<text x="36" y="846" font-family=\'' + ETIQUETAS + '\' font-weight="600" font-size="16" letter-spacing="2.6" fill="' + col.tinta + '">' + escapar(etiqueta.toUpperCase()) + '</text>' +
            cajaFormato(c, col, 438, 814, 82, true);
    }

    // Portada: 474 × 900
    function dibujarPortada(c, i) {
        if (c.arte.portada) return portadaConArte(c, i);
        const col = COLORES[c.color];
        const t = acomodarTitulo(c.titulo, 402, 250);
        let titulo = '';
        t.renglones.forEach(function (r, k) {
            titulo += '<text x="36" y="' + (100 + t.tam * 0.84 + k * t.tam * 1.02).toFixed(1) + '" font-family=\'' + TITULOS + '\' font-weight="700" font-size="' + t.tam + '" fill="' + col.tinta + '">' + escapar(r) + '</text>';
        });
        const arteY = Math.max(330, 100 + t.renglones.length * t.tam * 1.02 + 36);
        const etiqueta = (categoria(c.categoria).singular || '') + ' · ' + codigo(i);

        return '<rect width="474" height="900" fill="' + col.fondo + '"/>' +
            '<rect x="14" y="14" width="446" height="872" fill="none" stroke="' + col.tinta + '" stroke-opacity=".35" stroke-width="2"/>' +
            '<text x="36" y="64" font-family=\'' + ETIQUETAS + '\' font-weight="600" font-size="17" letter-spacing="3.4" fill="' + col.tinta + '">ONIRIA</text>' +
            insignia(c, col) +
            titulo +
            ventanaArte(c, 36, arteY, 402, 792 - arteY) +
            '<text x="36" y="846" font-family=\'' + ETIQUETAS + '\' font-weight="600" font-size="16" letter-spacing="2.6" fill="' + col.tinta + '">' + escapar(etiqueta.toUpperCase()) + '</text>' +
            cajaFormato(c, col, 438, 814, 82, true);
    }

    // Recuadro del formato: VHS para animación; los demás dicen su formato
    const ETIQUETA_FORMATO = { animacion: 'VHS', comic: 'CÓMIC', novela: 'NOVELA', relato: 'RELATO', ilustracion: 'ARTE', experiencia: 'XR' };
    function cajaFormato(c, col, derecha, y, anchoBase, puedeCrecer) {
        const t = ETIQUETA_FORMATO[c.categoria] || 'VHS';
        let tam = 21;
        let w = anchoBase;
        if (puedeCrecer) w = Math.max(anchoBase, Math.ceil(ancho(t, tam, 800, TITULOS)) + 26);
        else while (tam > 11 && ancho(t, tam, 800, TITULOS) > w - 14) tam--;
        const x = derecha - w;
        return '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="42" rx="3" fill="none" stroke="' + col.tinta + '" stroke-width="2.5"/>' +
               '<text x="' + (x + w / 2) + '" y="' + (y + 21 + tam * 0.37).toFixed(1) + '" text-anchor="middle" font-family=\'' + TITULOS + '\' font-weight="800" font-size="' + tam + '" fill="' + col.tinta + '">' + t + '</text>';
    }

    // Insignia de la portada: "1er cap. gratis", candado con precio o "desbloqueada"
    function insignia(c, col, y) {
        y = y || 38;
        let texto, candado = false;
        if (tieneCapitulos(c)) texto = completa(c) ? 'COMPLETO' : '1ER CAP. GRATIS';
        else if (completa(c)) texto = 'DESBLOQUEADA';
        else { texto = COSTOS[c.categoria] + ' TOKENS'; candado = true; }

        const tam = 14, esp = 1.6;
        const w = Math.ceil(ancho(texto, tam, 700, ETIQUETAS, esp)) + (candado ? 44 : 28);
        const x = 438 - w;
        let html = '<rect x="' + x + '" y="' + y + '" width="' + w + '" height="34" rx="17" fill="' + col.tinta + '"/>';
        let tx = x + 14;
        if (candado) {
            html += '<g transform="translate(' + (x + 13) + ' ' + (y + 7) + ')" fill="none" stroke="' + col.fondo + '" stroke-width="2.4" stroke-linecap="round">' +
                    '<rect x="1" y="8" width="14" height="11" rx="2" fill="' + col.fondo + '" stroke="none"/>' +
                    '<path d="M4 8 V5 a4 4 0 0 1 8 0 V8"/></g>';
            tx = x + 34;
        }
        html += '<text x="' + tx + '" y="' + (y + 22) + '" font-family=\'' + ETIQUETAS + '\' font-weight="700" font-size="' + tam + '" letter-spacing="' + esp + '" fill="' + col.fondo + '">' + texto + '</text>';
        return html;
    }

    // Lomo: 142 × 840
    function dibujarLomo(c, i) {
        const col = COLORES[c.color];
        const texto = c.titulo.toUpperCase();
        const largoMax = 480;
        let tam = 44;
        while (tam > 20 && ancho(texto, tam, 700, TITULOS) > largoMax) tam -= 1;
        const ajuste = ancho(texto, tam, 700, TITULOS) > largoMax ? ' textLength="' + largoMax + '" lengthAdjust="spacingAndGlyphs"' : '';

        return '<rect width="142" height="840" fill="' + col.fondo + '"/>' +
            ventanaArte(c, 18, 18, 106, 106) +
            '<g transform="translate(' + (71 - tam * 0.36).toFixed(1) + ' 156) rotate(90)">' +
                '<text x="0" y="0" font-family=\'' + TITULOS + '\' font-weight="700" font-size="' + tam + '" fill="' + col.tinta + '"' + ajuste + '>' + escapar(texto) + '</text>' +
            '</g>' +
            '<line x1="22" x2="120" y1="668" y2="668" stroke="' + col.tinta + '" stroke-opacity=".45" stroke-width="2"/>' +
            '<text x="71" y="706" text-anchor="middle" font-family=\'' + ETIQUETAS + '\' font-weight="700" font-size="19" letter-spacing="3" fill="' + col.tinta + '">ONIRIA</text>' +
            '<text x="71" y="734" text-anchor="middle" font-family=\'' + ETIQUETAS + '\' font-weight="500" font-size="15" letter-spacing="1.5" fill="' + col.tinta + '" fill-opacity=".75">' + String(i + 1).padStart(3, '0') + '</text>' +
            cajaFormato(c, col, 112, 760, 82, false) +
            '<rect width="142" height="840" fill="url(#sombra-lomo)"/>';
    }


    /* =====================================================
       2. ESTADO Y MEDIDAS
       ===================================================== */

    let H = 0, ws = 0, d = 0, gap = 0;     // alto, ancho del lomo, ancho de portada, separación
    let W = window.innerWidth;
    let centroY = 0;                       // centro vertical del estante en la pantalla

    // Se puede entrar directo a una pieza con #id (por ejemplo biblioteca.html#el-umbrante)
    const desdeEnlace = CINTAS.findIndex(function (c) { return '#' + c.id === location.hash; });
    let s = (desdeEnlace >= 0 ? desdeEnlace : CINTA_INICIAL) + N;   // posición actual (en cintas), empezamos en la copia del medio
    let T = s;                             // posición objetivo
    let activo = -1;                       // cinta que se muestra en la leyenda
    let hover = -1;
    let arrastrando = false;
    let abierta = false;

    let mx = -999, my = -999;              // mouse real
    let cx = -999, cy = -999;              // cursor suavizado
    let tiltX = 0, tiltY = 0;
    let sobrePortada = false;
    let sobreBoton = false;
    let escalaReproducir = 0;

    const elementos = [];
    const elevacion = new Float32Array(TOTAL);
    const elevacionObjetivo = new Float32Array(TOTAL);

    function medir() {
        const sonda = document.createElement('div');
        sonda.style.cssText = 'position:absolute;visibility:hidden;width:1px;height:var(--H)';
        biblio.appendChild(sonda);
        H = sonda.getBoundingClientRect().height;
        sonda.remove();
        // Si la página todavía no tiene tamaño (pestaña oculta, pantalla girando…), se mide otra vez
        if (!H) { requestAnimationFrame(medir); return; }
        ws = H * 142 / 840;
        d = H * 474 / 900;
        gap = H * 0.03;
        biblio.style.setProperty('--ws', ws + 'px');
        biblio.style.setProperty('--d', d + 'px');
        W = window.innerWidth;
        const r = estante.getBoundingClientRect();
        centroY = r.top + r.height / 2;
        moverIndicador();
        despertar();
    }

    function suave(x) { return x * x * (3 - 2 * x); }

    function B(r) {
        if (Math.abs(r) < 1) return (r + Math.sin(Math.PI * r) / Math.PI) / 2;
        return r > 0 ? 0.5 : -0.5;
    }

    function posicionX(r) {
        return r * (ws + gap) + (d - ws + 1.6 * gap) * B(r);
    }

    function relativo(v) {
        let r = (v - s) % TOTAL;
        if (r < -TOTAL / 2) r += TOTAL;
        if (r >= TOTAL / 2) r -= TOTAL;
        return r;
    }


    /* =====================================================
       3. CONSTRUIR EL ESTANTE
       ===================================================== */

    function construir() {
        crearFiltros();
        const lomos = CINTAS.map(dibujarLomo);
        const portadas = CINTAS.map(dibujarPortada);

        for (let v = 0; v < TOTAL; v++) {
            const i = v % N;
            const el = document.createElement('div');
            el.className = 'cinta';
            el.innerHTML =
                '<div class="cinta__lomo"><svg viewBox="0 0 142 840" preserveAspectRatio="none">' + lomos[i] + '</svg></div>' +
                '<div class="cinta__portada"><svg viewBox="0 0 474 900" preserveAspectRatio="none">' + portadas[i] + '</svg></div>';

            el.addEventListener('pointerenter', function () {
                hover = v;
                if (Math.abs(relativo(v)) > 0.5) elevacionObjetivo[v] = 1;
                despertar();
            });
            el.addEventListener('pointerleave', function () {
                if (hover === v) hover = -1;
                elevacionObjetivo[v] = 0;
                despertar();
            });
            el.addEventListener('click', function () {
                if (seArrastro) return;
                const r = relativo(v);
                if (Math.abs(r) < 0.5) abrirFicha();
                else { T = Math.round(T + r); despertar(); }
            });

            escenario.appendChild(el);
            elementos.push(el);
        }
    }


    /* =====================================================
       4. PESTAÑAS Y LEYENDA
       ===================================================== */

    // Solo se muestran las pestañas que tienen al menos una pieza
    const botonesCategoria = CATEGORIAS.filter(function (cat) {
        return cat.id === 'todas' || CINTAS.some(function (c) { return c.categoria === cat.id; });
    }).map(function (cat) {
        const b = document.createElement('button');
        b.type = 'button';
        b.className = 'categoria lbl';
        b.textContent = cat.nombre;
        b.dataset.categoria = cat.id;
        b.addEventListener('click', function () { irACategoria(cat.id); });
        navCategorias.appendChild(b);
        return b;
    });

    function moverIndicador() {
        if (activo < 0) return;
        const actual = botonesCategoria.find(function (b) { return b.dataset.categoria === CINTAS[activo].categoria; });
        botonesCategoria.forEach(function (b) {
            b.classList.toggle('es-activa', b === actual);
            if (b === actual) b.setAttribute('aria-current', 'true'); else b.removeAttribute('aria-current');
        });
        if (!actual) { indicador.style.width = '0'; return; }
        indicador.style.width = actual.offsetWidth + 'px';
        indicador.style.transform = 'translateX(' + actual.offsetLeft + 'px)';
    }

    function irACategoria(id) {
        let destino = 0;
        if (id !== 'todas') destino = CINTAS.findIndex(function (c) { return c.categoria === id; });
        if (destino < 0) return;
        const base = Math.round(T);
        const actual = ((base % N) + N) % N;
        let dif = ((destino - actual) % N + N) % N;
        if (dif > N / 2) dif -= N;
        T = base + dif;
        despertar();
    }

    function cambiarTexto(mascara, texto, dir) {
        const nuevo = document.createElement('span');
        nuevo.textContent = texto;

        if (reducir || !nuevo.animate) {
            mascara.innerHTML = '';
            mascara.appendChild(nuevo);
            return;
        }

        mascara.querySelectorAll('span:not(.saliendo)').forEach(function (viejo) {
            viejo.classList.add('saliendo');
            const desde = getComputedStyle(viejo).transform;
            viejo.animate(
                [{ transform: desde === 'none' ? 'translateY(0)' : desde }, { transform: 'translateY(' + (-dir * 105) + '%)' }],
                { duration: 650, easing: EASE, fill: 'both' }
            ).finished.then(function () { viejo.remove(); }).catch(function () { });
        });

        mascara.appendChild(nuevo);
        nuevo.animate(
            [{ transform: 'translateY(' + (dir * 105) + '%)' }, { transform: 'translateY(0)' }],
            { duration: 650, easing: EASE, fill: 'both' }
        );
    }

    const leyendaTitulo = document.getElementById('leyendaTitulo');
    const leyendaSub = document.getElementById('leyendaSub');
    const leyendaAnio = document.getElementById('leyendaAnio');

    function ponerActivo(i, dir) {
        activo = i;
        const c = CINTAS[i];
        cambiarTexto(leyendaTitulo, c.titulo, dir);
        cambiarTexto(leyendaSub, categoria(c.categoria).singular + ' · ' + codigo(i), dir);
        cambiarTexto(leyendaAnio, resumenPrecio(c), dir);
        moverIndicador();
    }


    /* =====================================================
       5. CICLO DE ANIMACIÓN
       Corre solo mientras algo se mueve; luego se duerme.
       ===================================================== */

    let corriendo = false;
    let ultimo = 0;
    let listo = false;      // true cuando el estante ya está construido y medido (ver ARRANQUE)

    function despertar() {
        // Antes de construir el estante no hay nada que mover. Sin esta revisión, si el
        // mouse se movía mientras cargaban las fuentes, el ciclo fallaba y se quedaba
        // "dormido" para siempre: todas las cintas quedaban encimadas y solo se veía una.
        if (corriendo || !listo) return;
        corriendo = true;
        ultimo = performance.now();
        requestAnimationFrame(cuadro);
    }

    // Si algo falla dentro de un cuadro, el ciclo se apaga bien y puede volver a despertar
    function cuadro(ahora) {
        let seguir = false;
        try {
            seguir = paso(ahora);
        } finally {
            if (seguir) requestAnimationFrame(cuadro);
            else corriendo = false;
        }
    }

    // Un cuadro de animación. Devuelve true si algo sigue moviéndose.
    function paso(ahora) {
        const dt = Math.max(0, Math.min(0.05, (ahora - ultimo) / 1000));
        ultimo = ahora;
        let quieto = true;

        // Resorte del estante
        if (reducir) s = T;
        else {
            const k = arrastrando ? 18 : 5.2;
            s += (T - s) * (1 - Math.exp(-k * dt));
        }
        if (Math.abs(T - s) < 1e-4) s = T; else quieto = false;

        // Mantener los números pequeños (el estante es circular)
        if (Math.abs(s) > TOTAL * 4) {
            const vueltas = Math.round(s / TOTAL) * TOTAL;
            s -= vueltas; T -= vueltas;
        }

        // ¿Cambió la cinta del centro?
        const nuevoActivo = ((Math.round(s) % N) + N) % N;
        if (nuevoActivo !== activo) ponerActivo(nuevoActivo, T - s >= 0 ? 1 : -1);

        // ¿El mouse está sobre la portada abierta?
        const asentado = Math.abs(T - s) < 0.3;
        sobrePortada = !abierta && asentado &&
            Math.abs(mx - W / 2) < 0.55 * d && Math.abs(my - centroY) < 0.55 * H;

        let objetivoTY, objetivoTX;
        if (sobrePortada) {
            objetivoTY = (mx - W / 2) / (0.55 * d) * 9;
            objetivoTX = -(my - centroY) / (H / 2) * 6;
        } else {
            objetivoTY = mx > -999 ? (mx - W / 2) / W * 5 : 0;
            objetivoTX = 0;
        }
        const kt = 1 - Math.exp(-7 * dt);
        tiltY += (objetivoTY - tiltY) * kt;
        tiltX += (objetivoTX - tiltX) * kt;
        if (Math.abs(objetivoTY - tiltY) > 0.01 || Math.abs(objetivoTX - tiltX) > 0.01) quieto = false;

        // Colocar cada cinta
        const limite = W / 2 + 1.5 * d;
        const kl = reducir ? 1 : 1 - Math.exp(-12 * dt);
        for (let v = 0; v < TOTAL; v++) {
            const el = elementos[v];
            const r = relativo(v);
            const x = posicionX(r);

            elevacion[v] += (elevacionObjetivo[v] - elevacion[v]) * kl;
            if (Math.abs(elevacionObjetivo[v] - elevacion[v]) > 0.001) quieto = false;

            if (Math.abs(x) > limite) {
                if (el.style.visibility !== 'hidden') el.style.visibility = 'hidden';
                continue;
            }
            if (el.style.visibility === 'hidden') el.style.visibility = '';

            const o = suave(Math.max(0, 1 - Math.abs(r)));
            const rotY = -90 * o + tiltY * o;
            const rotX = tiltX * o;
            const rotZ = -4.5 * o;
            const z = o * 0.2 * H;
            const y = -o * 0.025 * H - elevacion[v] * 0.045 * H;

            el.style.transform = 'translate3d(' + x.toFixed(2) + 'px,' + y.toFixed(2) + 'px,' + z.toFixed(2) + 'px) rotateZ(' +
                rotZ.toFixed(3) + 'deg) rotateX(' + rotX.toFixed(3) + 'deg) rotateY(' + rotY.toFixed(3) + 'deg)';
            el.style.setProperty('--sombra-lomo', (o * 0.55).toFixed(3));
            el.style.setProperty('--sombra-portada', ((1 - o) * 0.7).toFixed(3));
        }

        // Botón de reproducir
        const objetivoRep = abierta ? 0 : suave(Math.max(0, 1 - Math.abs(T - s) * 3));
        escalaReproducir += (objetivoRep - escalaReproducir) * (reducir ? 1 : 1 - Math.exp(-14 * dt));
        if (Math.abs(objetivoRep - escalaReproducir) > 0.002) quieto = false;
        botonReproducir.style.transform = 'scale(' + escalaReproducir.toFixed(3) + ')';
        botonReproducir.tabIndex = escalaReproducir > 0.5 ? 0 : -1;

        // Cursor
        if (mx > -999) {
            if (cx === -999) { cx = mx; cy = my; }
            const kc = 1 - Math.exp(-16 * dt);
            cx += (mx - cx) * kc;
            cy += (my - cy) * kc;
            if (Math.abs(mx - cx) > 0.1 || Math.abs(my - cy) > 0.1) quieto = false;
            cursor.style.transform = 'translate3d(' + cx.toFixed(1) + 'px,' + cy.toFixed(1) + 'px,0)';

            const sobreLomo = !abierta && hover >= 0 && Math.abs(relativo(hover)) > 0.5;
            cursor.classList.toggle('es-abrir', sobrePortada);
            cursor.classList.toggle('es-lomo', !sobrePortada && sobreLomo);
            cursor.classList.toggle('es-boton', !sobrePortada && !sobreLomo && sobreBoton);
        }

        return !quieto;
    }


    /* =====================================================
       6. CONTROLES: clic, flechas, teclado, rueda, arrastre
       ===================================================== */

    function mover(paso) {
        T = Math.round(T) + paso;
        despertar();
    }

    document.getElementById('flechaIzq').addEventListener('click', function () { mover(-1); });
    document.getElementById('flechaDer').addEventListener('click', function () { mover(1); });
    botonReproducir.addEventListener('click', abrirFicha);

    // ¿La última interacción fue con teclado? (para decidir a dónde mandar el foco)
    let conTeclado = false;
    document.addEventListener('keydown', function () { conTeclado = true; }, true);
    document.addEventListener('pointerdown', function () { conTeclado = false; }, true);

    document.addEventListener('keydown', function (e) {
        const elevador = document.getElementById('elevador');
        if (elevador && !elevador.hidden) return;
        // Si hay una ventana encima (la billetera), Escape solo cierra esa
        if (e.defaultPrevented || document.querySelector('.ventana.abierta')) return;

        if (lectorAbierto()) {
            if (e.key === 'Escape') cerrarLector();
            return;
        }
        if (abierta) {
            if (e.key === 'Escape') cerrarFicha();
            return;
        }
        if (e.key === 'ArrowLeft') { e.preventDefault(); mover(-1); }
        else if (e.key === 'ArrowRight') { e.preventDefault(); mover(1); }
        else if (e.key === 'Enter' && document.activeElement === document.body) abrirFicha();
    });

    // Rueda del mouse o trackpad (cualquier eje)
    let esperaRueda = null;
    biblio.addEventListener('wheel', function (e) {
        e.preventDefault();
        if (abierta) return;
        let delta = Math.abs(e.deltaX) > Math.abs(e.deltaY) ? e.deltaX : e.deltaY;
        if (e.deltaMode === 1) delta *= 16;
        T += delta / (ws + gap) * 0.5;
        clearTimeout(esperaRueda);
        esperaRueda = setTimeout(function () { T = Math.round(T); despertar(); }, 160);
        despertar();
    }, { passive: false });

    // Arrastrar el estante (mouse o dedo)
    let inicioX = 0, inicioT = 0, presionado = false, seArrastro = false;

    estante.addEventListener('pointerdown', function (e) {
        if (e.button !== 0 || abierta) return;
        presionado = true;
        seArrastro = false;
        inicioX = e.clientX;
        inicioT = T;
    });

    window.addEventListener('pointermove', function (e) {
        if (e.pointerType === 'mouse') {
            mx = e.clientX;
            my = e.clientY;
            cursor.classList.add('visible');
        }
        if (presionado) {
            const dx = e.clientX - inicioX;
            if (!arrastrando && Math.abs(dx) > 5) { arrastrando = true; seArrastro = true; }
            if (arrastrando) T = inicioT - dx / (ws + gap);
        }
        despertar();
    });

    function soltar() {
        if (!presionado) return;
        presionado = false;
        if (arrastrando) {
            arrastrando = false;
            T = Math.round(T);
            // el clic que llega justo después de arrastrar no cuenta
            setTimeout(function () { seArrastro = false; }, 0);
        }
        despertar();
    }
    window.addEventListener('pointerup', soltar);
    window.addEventListener('pointercancel', soltar);

    document.addEventListener('pointerover', function (e) {
        sobreBoton = !!e.target.closest('a, button') && !e.target.closest('.estante');
        despertar();
    });
    document.addEventListener('mouseleave', function () {
        cursor.classList.remove('visible');
        mx = my = -999;
        cx = cy = -999;
        despertar();
    });

    window.addEventListener('resize', medir);

    // Si cambia el #id de la dirección (por ejemplo desde otro enlace), el estante gira hasta esa pieza
    window.addEventListener('hashchange', function () {
        const i = CINTAS.findIndex(function (c) { return '#' + c.id === location.hash; });
        if (i < 0 || abierta) return;
        const base = Math.round(T);
        let dif = ((i - (((base % N) + N) % N)) % N + N) % N;
        if (dif > N / 2) dif -= N;
        T = base + dif;
        despertar();
    });


    /* =====================================================
       7. FICHA: la hoja crece desde la portada
       ===================================================== */

    const posterContenido = document.getElementById('posterContenido');
    const manchas = Array.prototype.slice.call(document.querySelectorAll('#manchas circle'));
    const lineas = Array.prototype.slice.call(ficha.querySelectorAll('.ficha__texto .mascara > *'));
    const mensaje = document.getElementById('fichaMensaje');
    let focoAnterior = null;
    let animacionHoja = null;

    function portadaActiva() {
        for (let v = 0; v < TOTAL; v++) {
            if (Math.abs(relativo(v)) < 0.5) return elementos[v].querySelector('.cinta__portada');
        }
        return null;
    }

    function recorteDe(rect) {
        const ins = [rect.top, window.innerWidth - rect.right, window.innerHeight - rect.bottom, rect.left]
            .map(function (n) { return Math.round(n) + 'px'; }).join(' ');
        return 'inset(' + ins + ' round 3px)';
    }

    const ritual = document.getElementById('ritual');

    function abrirFicha() {
        if (abierta) return;
        abierta = true;
        T = Math.round(T);
        s = T;
        despertar();

        const i = ((Math.round(T) % N) + N) % N;
        const c = CINTAS[i];
        document.getElementById('fichaSub').textContent = categoria(c.categoria).singular + ' · ' + codigo(i);
        document.getElementById('fichaTitulo').textContent = c.titulo;
        document.getElementById('fichaMeta').textContent = c.anio + ' · ' + resumenPrecio(c);
        fichaActual = i;
        pintarAcciones(c, i);
        document.getElementById('fichaSinopsis').textContent = c.sinopsis;
        mensaje.textContent = '';
        posterContenido.innerHTML = dibujarPortada(c, i);
        manchas.forEach(function (m) { m.setAttribute('r', 0); });

        const portada = portadaActiva();
        const rect = portada ? portada.getBoundingClientRect() : { top: centroY, bottom: centroY, left: W / 2, right: W / 2, width: 0, height: 0 };
        ficha.style.transformOrigin = (rect.left + rect.width / 2) + 'px ' + (rect.top + rect.height / 2) + 'px';
        ficha.scrollTop = 0;
        // Secreto: en "Dentro del bosque" la ficha deja bajar un poco más (ritual, js/oniris.js)
        const conRitual = c.id === 'dentro-del-bosque' && !!ritual;
        ficha.classList.toggle('ficha--ritual', conRitual);
        if (ritual) ritual.hidden = !conRitual;
        ficha.classList.add('abierta');
        focoAnterior = document.activeElement;

        animacionHoja = ficha.animate(
            [
                { clipPath: recorteDe(rect), transform: 'rotate(-4.5deg)' },
                { clipPath: 'inset(0px 0px 0px 0px round 0px)', transform: 'rotate(0deg)' }
            ],
            { duration: reducir ? 1 : 1050, easing: EASE_HOJA, fill: 'both' }
        );

        lineas.forEach(function (l, k) {
            l.animate(
                [{ transform: 'translateY(110%)' }, { transform: 'translateY(0)' }],
                { duration: reducir ? 1 : 900, delay: reducir ? 0 : 620 + k * 75, easing: EASE, fill: 'both' }
            );
        });

        tinta(reducir ? performance.now() - 5000 : performance.now() + 520);
        // Con teclado, el foco va al botón de volver; con mouse, a la ficha (sin anillo visible)
        const destinoFoco = conTeclado ? document.getElementById('fichaCerrar') : ficha;
        setTimeout(function () { destinoFoco.focus({ preventScroll: true }); }, reducir ? 0 : 700);
    }

    function tinta(inicio) {
        function paso(ahora) {
            manchas.forEach(function (m) {
                const p = Math.min(1, Math.max(0, (ahora - inicio - Number(m.dataset.retraso)) / 1250));
                m.setAttribute('r', (720 * (1 - Math.pow(1 - p, 3))).toFixed(1));
            });
            if (ahora - inicio < 2400 && abierta) requestAnimationFrame(paso);
        }
        requestAnimationFrame(paso);
    }

    function cerrarFicha() {
        if (!abierta || !animacionHoja) return;
        const portada = portadaActiva();
        const rect = portada ? portada.getBoundingClientRect() : { top: centroY, bottom: centroY, left: W / 2, right: W / 2 };
        const salida = ficha.animate(
            [
                { clipPath: 'inset(0px 0px 0px 0px round 0px)', transform: 'rotate(0deg)' },
                { clipPath: recorteDe(rect), transform: 'rotate(-4.5deg)' }
            ],
            { duration: reducir ? 1 : 850, easing: EASE_HOJA, fill: 'both' }
        );
        salida.finished.then(function () {
            ficha.classList.remove('abierta');
            ficha.getAnimations({ subtree: true }).forEach(function (a) { a.cancel(); });
            abierta = false;
            animacionHoja = null;
            if (focoAnterior && document.body.contains(focoAnterior)) focoAnterior.focus({ preventScroll: true });
            despertar();
        });
    }

    document.getElementById('fichaCerrar').addEventListener('click', cerrarFicha);

    /* =====================================================
       8. CAPÍTULOS, DESBLOQUEO CON TOKENS Y LECTOR
       ===================================================== */

    const acciones = document.getElementById('fichaAcciones');
    const lector = document.getElementById('lector');
    const lectorContenido = document.getElementById('lectorContenido');
    const lectorPie = document.getElementById('lectorPie');
    let fichaActual = -1;
    let lectorPieza = -1, lectorCap = 1, lectorPrevia = false, focoLector = null;

    const CANDADO = '<svg width="12" height="13" viewBox="0 0 16 19" aria-hidden="true"><rect x="1" y="8" width="14" height="11" rx="2" fill="currentColor"/>' +
                    '<path d="M4 8 V5 a4 4 0 0 1 8 0 V8" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';
    function moneda(t) { return HAY_ECONOMIA ? Economia.moneda(t) : ''; }

    const VERBOS = { ilustracion: 'Ver ilustración', animacion: 'Ver animación', experiencia: 'Entrar a la experiencia' };

    function pintarAcciones(c) {
        if (tieneCapitulos(c)) {
            acciones.innerHTML = '<ol class="capitulos">' + c.capitulos.map(function (cap, k) {
                const n = k + 1, ok = abierto(c, n), costo = costoDe(c, n);
                const estado = costo === 0 ? 'Gratis' : ok ? 'Desbloqueado' : CANDADO + ' ' + costo;
                return '<li class="capitulo' + (ok ? ' es-abierto' : '') + '" data-cap="' + n + '">' +
                    '<span class="capitulo__num">' + String(n).padStart(2, '0') + '</span>' +
                    '<span class="capitulo__titulo">' + escapar(cap.titulo) + '</span>' +
                    '<span class="capitulo__estado">' + estado + '</span>' +
                    (ok ? '<button class="boton-chico" type="button" data-leer="' + n + '">Leer</button>'
                        : '<button class="boton-chico boton-chico--oro" type="button" data-desbloquear="' + n + '">Desbloquear</button>') +
                    '</li>';
            }).join('') + '</ol>';
        } else if (abierto(c, 1)) {
            acciones.innerHTML = '<div class="pieza-accion" data-cap="1">' +
                '<button class="boton boton--dorado" type="button" data-leer="1">' + VERBOS[c.categoria] + ' <span aria-hidden="true">→</span></button></div>';
        } else {
            acciones.innerHTML = '<div class="pieza-accion" data-cap="1">' +
                '<span class="precio">' + moneda(18) + COSTOS[c.categoria] + ' tokens</span>' +
                '<button class="boton boton--dorado" type="button" data-desbloquear="1">Desbloquear</button>' +
                '<button class="boton-chico" type="button" data-previa="1">Vista previa</button></div>';
        }
    }

    function refrescarPieza(i) {
        const c = CINTAS[i];
        for (let v = i; v < TOTAL; v += N) {
            const svg = elementos[v].querySelector('.cinta__portada svg');
            if (svg) svg.innerHTML = dibujarPortada(c, i);
        }
        if (abierta && fichaActual === i) {
            posterContenido.innerHTML = dibujarPortada(c, i);
            document.getElementById('fichaMeta').textContent = c.anio + ' · ' + resumenPrecio(c);
        }
        if (activo === i) cambiarTexto(leyendaAnio, resumenPrecio(c), 1);
    }

    // Pregunta antes de gastar (sin presión: se puede cancelar siempre)
    function mostrarConfirmacion(contenedor, i, n, alTerminar) {
        document.querySelectorAll('.confirmar').forEach(function (x) { x.remove(); });
        const c = CINTAS[i];
        const costo = costoDe(c, n);
        const saldo = HAY_ECONOMIA ? Economia.saldo() : 0;
        const que = tieneCapitulos(c) ? 'el capítulo ' + n : (c.categoria === 'ilustracion' ? 'esta ilustración' : 'esta pieza');
        const caja = document.createElement('div');
        caja.className = 'confirmar';

        if (!HAY_ECONOMIA) {
            caja.innerHTML = '<p>La billetera no está disponible en esta página.</p>';
        } else if (saldo >= costo) {
            caja.innerHTML = '<p>¿Usar <strong>' + costo + ' de tus ' + saldo + ' tokens</strong> para desbloquear ' + que + '?</p>' +
                '<div class="confirmar__botones"><button class="boton boton--dorado" type="button" data-si>Sí, desbloquear</button>' +
                '<button class="boton-chico" type="button" data-no>Cancelar</button></div>';
        } else {
            caja.innerHTML = '<p>Te faltan <strong>' + (costo - saldo) + ' tokens</strong> (tienes ' + saldo + ').</p>' +
                '<p class="confirmar__nota">Gánalos gratis en la ruleta y la trivia del <a href="laboratorio.html">Laboratorio</a> o compra un paquete en tu billetera.</p>' +
                '<div class="confirmar__botones"><button class="boton boton--dorado" type="button" data-billetera>Abrir billetera</button>' +
                '<button class="boton-chico" type="button" data-no>Cancelar</button></div>';
        }
        contenedor.appendChild(caja);
        const primero = caja.querySelector('button');
        if (primero) primero.focus();

        caja.addEventListener('click', function (e) {
            if (e.target.closest('[data-no]')) { caja.remove(); return; }
            if (e.target.closest('[data-billetera]')) { caja.remove(); Economia.abrirBilletera(); return; }
            if (e.target.closest('[data-si]')) {
                const concepto = c.titulo + (tieneCapitulos(c) ? ' · capítulo ' + n : '');
                const r = Economia.desbloquear(idDesbloqueo(c, n), costo, 'Desbloqueo: ' + concepto);
                caja.remove();
                if (!r.ok) { mensaje.textContent = 'No alcanzó el saldo. Revisa tu billetera.'; return; }
                mensaje.textContent = 'Desbloqueaste ' + que + ' de «' + c.titulo + '».';
                animarDesbloqueo();
                refrescarPieza(i);
                if (alTerminar) alTerminar();
            }
        });
    }

    // Candado que se abre con un anillo y chispas doradas
    function animarDesbloqueo() {
        if (reducir || !document.body.animate) return;
        const capa = document.createElement('div');
        capa.className = 'desbloqueo';
        capa.setAttribute('aria-hidden', 'true');
        let chispas = '';
        for (let k = 0; k < 12; k++) chispas += '<span class="desbloqueo__chispa"></span>';
        capa.innerHTML =
            '<span class="desbloqueo__anillo"></span>' + chispas +
            '<svg class="desbloqueo__candado" viewBox="0 0 64 72" width="96" height="108">' +
                '<path class="desbloqueo__arco" d="M18 32 V20 a14 14 0 0 1 28 0 V32" fill="none" stroke="#f4d77b" stroke-width="7" stroke-linecap="round"/>' +
                '<rect x="8" y="30" width="48" height="38" rx="8" fill="#e5b84b" stroke="#b8913a" stroke-width="2"/>' +
                '<path d="M28 44a4 4 0 1 1 8 0c0 1.6-1 2.8-2 3.4V54h-4v-6.6c-1-.6-2-1.8-2-3.4z" fill="#11162b"/>' +
            '</svg>';
        document.body.appendChild(capa);

        const facil = 'cubic-bezier(.2,.8,.2,1)';
        capa.animate([{ transform: 'translate(-50%,-50%) scale(.3)', opacity: 0 }, { transform: 'translate(-50%,-50%) scale(1.08)', opacity: 1, offset: .35 },
                      { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .5 }, { transform: 'translate(-50%,-50%) scale(1)', opacity: 1, offset: .82 },
                      { transform: 'translate(-50%,-50%) scale(1.15)', opacity: 0 }], { duration: 1500, easing: 'ease-out', fill: 'forwards' });
        capa.querySelector('.desbloqueo__arco').animate(
            [{ transform: 'translateY(0) rotate(0)' }, { transform: 'translateY(0) rotate(0)', offset: .3 }, { transform: 'translateY(-9px) rotate(-24deg)' }],
            { duration: 700, delay: 250, easing: facil, fill: 'forwards' });
        capa.querySelector('.desbloqueo__anillo').animate(
            [{ transform: 'scale(.5)', opacity: .95 }, { transform: 'scale(2.4)', opacity: 0 }],
            { duration: 900, delay: 480, easing: 'ease-out', fill: 'both' });
        capa.querySelectorAll('.desbloqueo__chispa').forEach(function (ch, k) {
            const ang = k / 12 * Math.PI * 2;
            const dist = 90 + (k % 3) * 22;
            ch.animate([{ transform: 'translate(0,0) scale(.4) rotate(0)', opacity: 1 },
                        { transform: 'translate(' + Math.cos(ang) * dist + 'px,' + Math.sin(ang) * dist + 'px) scale(1) rotate(160deg)', opacity: 0 }],
                       { duration: 800, delay: 520 + (k % 4) * 30, easing: 'cubic-bezier(.1,.7,.3,1)', fill: 'both' });
        });
        setTimeout(function () { capa.remove(); }, 1700);
    }

    acciones.addEventListener('click', function (e) {
        if (fichaActual < 0) return;
        const leer = e.target.closest('[data-leer]');
        const desb = e.target.closest('[data-desbloquear]');
        const previa = e.target.closest('[data-previa]');
        if (leer) abrirLector(fichaActual, Number(leer.dataset.leer), false);
        else if (previa) abrirLector(fichaActual, 1, true);
        else if (desb) {
            const n = Number(desb.dataset.desbloquear);
            const fila = desb.closest('[data-cap]');
            mostrarConfirmacion(fila, fichaActual, n, function () {
                pintarAcciones(CINTAS[fichaActual]);
                const nueva = acciones.querySelector('[data-cap="' + n + '"]');
                if (nueva) {
                    nueva.classList.add('recien');
                    const b = nueva.querySelector('[data-leer]');
                    if (b) b.focus();
                }
            });
        }
    });

    // ---------- Lector / visor ----------

    function lectorAbierto() { return !lector.hidden; }

    function abrirLector(i, n, previa) {
        // Capítulos con página propia (por ejemplo Insiders): se abren ahí
        const pieza = CINTAS[i];
        const capPagina = tieneCapitulos(pieza) && pieza.capitulos[n - 1] && pieza.capitulos[n - 1].pagina;
        if (capPagina && (abierto(pieza, n) || previa)) {
            if (reducir) { location.href = capPagina; return; }
            document.body.classList.add('saliendo');          // el círculo se cierra antes de cambiar de página
            setTimeout(function () { location.href = capPagina; }, 380);
            return;
        }
        lectorPieza = i; lectorCap = n; lectorPrevia = !!previa;
        focoLector = document.activeElement;
        pintarLector();
        lector.hidden = false;
        lector.scrollTop = 0;
        lector.focus({ preventScroll: true });
    }

    function cerrarLector() {
        const v = lector.querySelector('video');
        if (v) v.pause();
        lector.hidden = true;
        lectorContenido.innerHTML = '';
        if (focoLector && document.body.contains(focoLector)) focoLector.focus({ preventScroll: true });
    }

    function parrafos(lista) {
        return '<div class="prosa">' + lista.map(function (p) { return '<p>' + escapar(p) + '</p>'; }).join('') + '</div>';
    }

    function pintarLector() {
        const c = CINTAS[lectorPieza];
        const n = lectorCap;
        document.getElementById('lectorPieza').textContent = categoria(c.categoria).singular + ' · ' + c.titulo;
        const titulo = document.getElementById('lectorTitulo');
        lector.classList.toggle('es-comic', c.categoria === 'comic');
        lector.classList.toggle('es-libro', c.categoria === 'novela' || c.categoria === 'relato');

        if (tieneCapitulos(c)) {
            const cap = c.capitulos[n - 1];
            titulo.textContent = 'Capítulo ' + n + ' · ' + cap.titulo;
            if (typeof Logros !== 'undefined') {
                Logros.desbloquear('primera-pagina');
                if (n === c.capitulos.length) Logros.desbloquear('hasta-el-final');
            }
            if (c.categoria === 'comic') {
                lectorContenido.innerHTML = '<div class="vinetas">' + cap.vinetas.map(function (v) {
                    return '<figure class="vineta"><div class="vineta__arte" style="background-image:url(\'' + c.paneles + '\');background-size:' + v.zoom + '%;background-position:' + v.x + '% ' + v.y + '%"></div>' +
                        '<figcaption>' + escapar(v.texto) + '</figcaption></figure>';
                }).join('') + '</div>';
            } else {
                lectorContenido.innerHTML = parrafos(cap.parrafos);
            }

            // Pie: capítulo anterior / siguiente (o desbloquear el siguiente)
            let pie = '';
            if (n > 1) pie += '<button class="boton-chico" type="button" data-ir="' + (n - 1) + '">← Capítulo ' + (n - 1) + '</button>';
            if (n < c.capitulos.length) {
                pie += abierto(c, n + 1)
                    ? '<button class="boton boton--dorado" type="button" data-ir="' + (n + 1) + '">Capítulo ' + (n + 1) + ' <span aria-hidden="true">→</span></button>'
                    : '<button class="boton boton--dorado" type="button" data-pedir="' + (n + 1) + '">' + CANDADO + ' Desbloquear capítulo ' + (n + 1) + ' · ' + costoDe(c, n + 1) + ' tokens</button>';
            } else {
                pie += '<span class="lector__fin">Fin de lo publicado</span>';
            }
            lectorPie.innerHTML = pie;
        } else {
            titulo.textContent = c.titulo;
            const previa = lectorPrevia && !abierto(c, 1);
            if (c.categoria === 'ilustracion') {
                lectorContenido.innerHTML = '<figure class="obra' + (previa ? ' es-previa' : '') + '">' +
                    '<img src="' + c.arte.src + '" alt="' + escapar(c.titulo + ': ' + c.sinopsis) + '">' +
                    (previa ? '<span class="obra__marca" aria-hidden="true"></span>' : '') +
                    '<figcaption>' + escapar(c.nota || '') + '</figcaption></figure>';
            } else if (c.categoria === 'animacion') {
                lectorContenido.innerHTML = previa
                    ? '<figure class="obra es-previa"><img src="' + c.arte.src + '" alt=""><span class="obra__marca" aria-hidden="true"></span><figcaption>' + escapar(c.duracion || '') + '</figcaption></figure>'
                    : '<figure class="obra"><video src="' + c.video + '" controls playsinline preload="metadata"></video><figcaption>' + escapar(c.duracion || '') + '</figcaption></figure>';
            } else {
                lectorContenido.innerHTML = previa
                    ? parrafos([c.parrafos[0]]) + '<p class="lector__corte">La vista previa termina aquí.</p>'
                    : parrafos(c.parrafos);
            }
            lectorPie.innerHTML = previa
                ? '<button class="boton boton--dorado" type="button" data-pedir="1">' + CANDADO + ' Desbloquear por ' + costoDe(c, 1) + ' tokens</button>'
                : '';
        }
    }

    lectorPie.addEventListener('click', function (e) {
        const ir = e.target.closest('[data-ir]');
        const pedir = e.target.closest('[data-pedir]');
        if (ir) {
            lectorCap = Number(ir.dataset.ir);
            pintarLector();
            lector.scrollTop = 0;
            lector.focus({ preventScroll: true });
        } else if (pedir) {
            const n = Number(pedir.dataset.pedir);
            mostrarConfirmacion(lectorPie, lectorPieza, n, function () {
                lectorCap = n;
                lectorPrevia = false;
                pintarLector();
                lector.scrollTop = 0;
                if (abierta) pintarAcciones(CINTAS[lectorPieza]);
            });
        }
    });

    document.getElementById('lectorCerrar').addEventListener('click', cerrarLector);

    // El foco no se sale del lector mientras está abierto
    lector.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab') return;
        const enfocables = Array.prototype.filter.call(lector.querySelectorAll('button, video'), function (x) { return !x.disabled; });
        if (!enfocables.length) return;
        const primero = enfocables[0], ultimoEl = enfocables[enfocables.length - 1];
        if (e.shiftKey && (document.activeElement === primero || document.activeElement === lector)) { e.preventDefault(); ultimoEl.focus(); }
        else if (!e.shiftKey && document.activeElement === ultimoEl) { e.preventDefault(); primero.focus(); }
    });

    // Si el saldo cambia (por ejemplo, al comprar en la billetera), la ficha se actualiza
    if (HAY_ECONOMIA) Economia.alCambiar(function () {
        if (abierta && fichaActual >= 0 && !document.querySelector('.confirmar')) pintarAcciones(CINTAS[fichaActual]);
    });

    // Mantener el foco dentro de la ficha mientras está abierta
    ficha.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab') return;
        const enfocables = ficha.querySelectorAll('button');
        const primero = enfocables[0];
        const ultimoEl = enfocables[enfocables.length - 1];
        if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimoEl.focus(); }
        else if (!e.shiftKey && document.activeElement === ultimoEl) { e.preventDefault(); primero.focus(); }
    });


    /* =====================================================
       8. ARRANQUE: esperamos las fuentes para medir los títulos
       ===================================================== */

    function arrancar() {
        construir();
        listo = true;
        medir();
        despertar();
    }

    // Al volver con el botón "atrás" el navegador puede restaurar la página tal como estaba:
    // se mide de nuevo por si cambió el tamaño de la ventana mientras tanto
    window.addEventListener('pageshow', function (e) {
        if (e.persisted && listo) medir();
    });

    let arrancado = false;
    function unaVez() { if (!arrancado) { arrancado = true; arrancar(); } }

    if (document.fonts && document.fonts.load) {
        Promise.all([
            document.fonts.load('700 40px "Unbounded"'),
            document.fonts.load('800 40px "Unbounded"'),
            document.fonts.load('600 20px "Space Grotesk"')
        ]).then(unaVez, unaVez);
        setTimeout(unaVez, 2500);
    } else {
        unaVez();
    }

    // Cuando terminan de cargar todas las fuentes, el indicador se reacomoda
    if (document.fonts && document.fonts.ready) document.fonts.ready.then(moverIndicador);

})();
