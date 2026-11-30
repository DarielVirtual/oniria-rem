/* =========================================================
   ONIRIA · MODO LECTURA (libros de texto: novelas y relatos)
   ---------------------------------------------------------
   Cada libro tiene su página (bleeding-souls.html,
   dentro-del-bosque.html…) que carga su texto desde
   js/libros/<libro>.js (la constante LIBRO) y luego este archivo.

   Se abre con ?cap=1, ?cap=2… El primer capítulo es gratis;
   los demás se desbloquean con tokens (los mismos que en la
   Biblioteca: el id es "<libro>:cap<n>").

   NO NECESITAS EDITAR ESTE ARCHIVO: el texto, los créditos y la
   ilustración del encabezado están en el archivo del libro.
   ========================================================= */

(function () {

    if (typeof LIBRO === 'undefined') return;

    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const HAY_ECONOMIA = typeof Economia !== 'undefined';
    const total = LIBRO.capitulos.length;
    const params = new URLSearchParams(location.search);
    let cap = parseInt(params.get('cap'), 10) || 1;
    if (cap < 1 || cap > total) cap = 1;
    const capitulo = LIBRO.capitulos[cap - 1];
    const costo = HAY_ECONOMIA ? (Economia.CONFIG.costos[LIBRO.categoria] || Economia.CONFIG.costos.novela) : 40;
    const pagina = location.pathname.split('/').pop() || '';

    const lectura = document.getElementById('lectura');
    const barraProgreso = document.querySelector('.lectura-progreso span');

    function escapar(t) {
        return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }
    function idCapitulo(n) { return LIBRO.id + ':cap' + n; }
    function abierto(n) { return n === 1 || (HAY_ECONOMIA && Economia.desbloqueado(idCapitulo(n))); }
    function enlace(n) { return pagina + '?cap=' + n; }
    function nombreCap(c) { return c.numero === c.titulo ? c.titulo : c.numero + ' · ' + c.titulo; }

    const CANDADO = '<svg width="11" height="12" viewBox="0 0 16 19" aria-hidden="true"><rect x="1" y="8" width="14" height="11" rx="2" fill="currentColor"/>' +
                    '<path d="M4 8 V5 a4 4 0 0 1 8 0 V8" fill="none" stroke="currentColor" stroke-width="2.4"/></svg>';

    document.title = LIBRO.titulo + (total > 1 ? ' · ' + capitulo.numero : '') + ' · Oniria';

    // Minutos de lectura (unas 220 palabras por minuto)
    function minutos(c) {
        const palabras = c.bloques.reduce(function (s, b) { return s + (typeof b === 'string' ? b.split(/\s+/).length : 0); }, 0);
        return Math.max(1, Math.round(palabras / 220));
    }

    const autores = LIBRO.creditos.map(function (c) { return c[0]; }).join(' y ');


    /* ---------- 1. Encabezado ---------- */

    let indice = '';
    if (total > 1) {
        indice =
            '<details class="indice">' +
                '<summary>Índice · ' + cap + ' de ' + total + '</summary>' +
                '<ol>' + LIBRO.capitulos.map(function (c, k) {
                    const n = k + 1;
                    const estado = n === cap ? ' aria-current="page"' : '';
                    const extra = abierto(n) ? '' : '<span class="indice__precio">' + CANDADO + ' ' + costo + '</span>';
                    return '<li><a href="' + enlace(n) + '"' + estado + '><span class="indice__num">' + escapar(c.numero) + '</span>' +
                        '<span class="indice__titulo">' + escapar(c.titulo) + '</span>' + extra + '</a></li>';
                }).join('') + '</ol>' +
            '</details>';
    }

    const encabezado =
        '<header class="encabezado">' +
            '<img class="encabezado__arte" src="' + LIBRO.encabezado + '" alt="' + escapar(LIBRO.titulo) + '" fetchpriority="high">' +
            '<p class="encabezado__numero">' + escapar(capitulo.numero) + '</p>' +
            (capitulo.titulo !== LIBRO.titulo ? '<h1 class="encabezado__titulo">' + escapar(capitulo.titulo) + '</h1>'
                                              : '<h1 class="solo-lectores">' + escapar(LIBRO.titulo) + '</h1>') +
            '<p class="encabezado__meta">' + escapar(autores) + ' · ' + minutos(capitulo) + ' min de lectura</p>' +
            '<div class="encabezado__herramientas">' + indice +
                '<div class="tamano" role="group" aria-label="Tamaño de letra">' +
                    '<button type="button" data-tam="-1" aria-label="Letra más chica">A−</button>' +
                    '<button type="button" data-tam="1" aria-label="Letra más grande">A+</button>' +
                '</div>' +
            '</div>' +
        '</header>';


    /* ---------- 2. Capítulo bloqueado ---------- */

    if (!abierto(cap)) {
        const primero = capitulo.bloques.find(function (b) { return typeof b === 'string'; }) || '';
        lectura.innerHTML = encabezado +
            '<div class="prosa prosa--previa"><p>' + escapar(primero) + '</p></div>' +
            '<section class="bloqueo-libro">' +
                '<p>' + CANDADO + ' Este capítulo cuesta <strong>' + costo + ' tokens</strong>.</p>' +
                '<div class="bloqueo-libro__botones">' +
                    '<button class="boton-libro boton-libro--lleno" type="button" id="desbloquear">Desbloquear ' + escapar(capitulo.numero.toLowerCase()) + '</button>' +
                    '<a class="boton-libro" href="' + enlace(1) + '">Ir al inicio del libro</a>' +
                '</div>' +
                '<p class="bloqueo-libro__mensaje" id="mensaje" role="status"></p>' +
            '</section>';
        document.getElementById('desbloquear').addEventListener('click', function () {
            const msj = document.getElementById('mensaje');
            if (!HAY_ECONOMIA) { msj.textContent = 'La billetera no está disponible.'; return; }
            const saldo = Economia.saldo();
            if (saldo < costo) {
                msj.innerHTML = 'Te faltan ' + (costo - saldo) + ' tokens. Gánalos en el <a href="laboratorio.html">Laboratorio</a> o ';
                const b = document.createElement('button');
                b.type = 'button'; b.className = 'enlace-libro'; b.textContent = 'abre tu billetera';
                b.addEventListener('click', function () { Economia.abrirBilletera(); });
                msj.appendChild(b);
                msj.appendChild(document.createTextNode('.'));
                return;
            }
            const r = Economia.desbloquear(idCapitulo(cap), costo, 'Desbloqueo: ' + LIBRO.titulo + ' · ' + capitulo.numero);
            if (r.ok) location.reload();
        });
        prepararHerramientas();
        return;
    }


    /* ---------- 3. Texto del capítulo ---------- */

    let prosa = '';
    let tras = true;   // el primer párrafo (y el que sigue a un cambio de escena) no lleva sangría
    capitulo.bloques.forEach(function (b) {
        if (typeof b === 'string') {
            prosa += '<p' + (tras ? ' class="inicio"' : '') + '>' + escapar(b) + '</p>';
            tras = false;
        } else if (b.lugar) {
            prosa += '<p class="lugar"><span>' + escapar(b.lugar) + '</span></p>';
            tras = true;
        } else if (b.separador) {
            prosa += '<hr class="separador">';
            tras = true;
        }
    });

    // Pie: siguiente capítulo, fin y créditos
    let pie = '<nav class="pie-libro" aria-label="Capítulos">';
    if (cap > 1) pie += '<a class="boton-libro" href="' + enlace(cap - 1) + '">← ' + escapar(LIBRO.capitulos[cap - 2].numero) + '</a>';
    if (cap < total) {
        const sig = LIBRO.capitulos[cap];
        pie += abierto(cap + 1)
            ? '<a class="boton-libro boton-libro--lleno" href="' + enlace(cap + 1) + '">' + escapar(nombreCap(sig)) + ' →</a>'
            : '<a class="boton-libro boton-libro--lleno" href="' + enlace(cap + 1) + '">' + CANDADO + ' ' + escapar(sig.numero) + ' · ' + costo + ' tokens</a>';
    }
    pie += '</nav>';

    let fin = '';
    if (cap === total) {
        fin =
            '<section class="fin-libro" id="finLibro">' +
                '<p class="fin-libro__marca">' + escapar(LIBRO.final || 'Fin') + '</p>' +
                (LIBRO.logo ? '<img class="fin-libro__logo" src="' + LIBRO.logo + '" alt="' + escapar(LIBRO.titulo) + '" loading="lazy">' : '') +
                '<dl class="creditos-libro"><dt>Créditos</dt>' +
                    LIBRO.creditos.map(function (c) { return '<dd><strong>' + escapar(c[0]) + '</strong><span>' + escapar(c[1]) + '</span></dd>'; }).join('') +
                '</dl>' +
                '<a class="boton-libro" href="biblioteca.html#' + LIBRO.id + '">Volver a la Biblioteca</a>' +
            '</section>' +
            // Los demás libros de Oniria (js/explora.js)
            (typeof Explora !== 'undefined' ? Explora.html(LIBRO.id) : '');
    }

    lectura.innerHTML = encabezado + '<div class="prosa" id="prosa">' + prosa + '</div>' + pie + fin;
    prepararHerramientas();

    if (typeof Logros !== 'undefined') Logros.desbloquear('primera-pagina');
    const marcaFin = document.getElementById('finLibro');
    if (marcaFin && 'IntersectionObserver' in window) {
        const obs = new IntersectionObserver(function (e) {
            if (!e[0].isIntersecting) return;
            if (typeof Logros !== 'undefined') Logros.desbloquear('hasta-el-final');
            obs.disconnect();
        }, { threshold: 0.4 });
        obs.observe(marcaFin);
    }


    /* ---------- 4. Tamaño de letra y progreso ---------- */

    function prepararHerramientas() {
        const CLAVE = 'oniria-lectura-tamano';
        const TAMANOS = [0.9, 1, 1.12, 1.25];
        let nivel = 1;
        try { const g = parseInt(localStorage.getItem(CLAVE), 10); if (g >= 0 && g < TAMANOS.length) nivel = g; } catch (e) { /* sin almacenamiento */ }
        function aplicar() {
            lectura.style.setProperty('--escala', TAMANOS[nivel]);
            document.querySelectorAll('[data-tam]').forEach(function (b) {
                const d = Number(b.dataset.tam);
                b.disabled = (d < 0 && nivel === 0) || (d > 0 && nivel === TAMANOS.length - 1);
            });
        }
        document.querySelectorAll('[data-tam]').forEach(function (b) {
            b.addEventListener('click', function () {
                nivel = Math.max(0, Math.min(TAMANOS.length - 1, nivel + Number(b.dataset.tam)));
                try { localStorage.setItem(CLAVE, nivel); } catch (e) { /* sin almacenamiento */ }
                aplicar();
            });
        });
        aplicar();
    }

    let pendiente = false;
    function progreso() {
        pendiente = false;
        const max = document.documentElement.scrollHeight - window.innerHeight;
        const p = max > 0 ? Math.min(1, Math.max(0, window.scrollY / max)) : 0;
        barraProgreso.style.transform = 'scaleX(' + p.toFixed(4) + ')';
    }
    window.addEventListener('scroll', function () {
        if (!pendiente) { pendiente = true; requestAnimationFrame(progreso); }
    }, { passive: true });
    progreso();

    // Los párrafos aparecen suavemente la primera vez (solo con movimiento)
    if (!reducir && 'IntersectionObserver' in window) {
        const ps = document.querySelectorAll('#prosa > p');
        const obsP = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (en) {
                if (!en.isIntersecting) return;
                en.target.classList.add('visto');
                obsP.unobserve(en.target);
            });
        }, { rootMargin: '0px 0px -6% 0px' });
        ps.forEach(function (p) {
            if (p.getBoundingClientRect().top > window.innerHeight) { p.classList.add('por-ver'); obsP.observe(p); }
        });
    }

})();
