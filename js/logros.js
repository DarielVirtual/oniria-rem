/* =========================================================
   ONIRIA · LOGROS (con aviso animado)
   ---------------------------------------------------------
   LO QUE PUEDES EDITAR: la lista LOGROS (nombre, descripción, ícono).
   Cada logro da los tokens de CONFIG_ECONOMIA.bonos.porLogro
   (js/economia.js), una sola vez.

   Cómo se gana cada uno (no hace falta tocarlo):
     bienvenida, explorador → este archivo, al entrar a las salas
     primera-pagina, hasta-el-final → al leer (js/biblioteca.js, js/lectura.js, js/insiders.js)
     llave-en-mano, coleccionista → este archivo, al desbloquear
     ruleta, mente-lucida → js/laboratorio.js
     primer-oniris, cazador-oniris → js/oniris.js (nubes falsas)

   Otras páginas pueden usar:
     Logros.desbloquear('id')   Logros.obtenidos()   Logros.alCambiar(fn)
   ========================================================= */

const LOGROS = [
    { id: 'bienvenida',      nombre: 'Bienvenida al edificio', descripcion: 'Entra a Oniria por primera vez.',                 icono: 'puerta' },
    { id: 'explorador',      nombre: 'Explorador de pisos',    descripcion: 'Visita todas las salas abiertas del edificio.',  icono: 'elevador' },
    { id: 'primera-pagina',  nombre: 'Primera página',         descripcion: 'Abre un capítulo en la Biblioteca.',              icono: 'libro' },
    { id: 'llave-en-mano',   nombre: 'Llave en mano',          descripcion: 'Desbloquea tu primera pieza con tokens.',         icono: 'llave' },
    { id: 'coleccionista',   nombre: 'Coleccionista',          descripcion: 'Desbloquea 5 piezas o capítulos.',                icono: 'estrellas' },
    { id: 'hasta-el-final',  nombre: 'Hasta el final',         descripcion: 'Llega al último capítulo de una historia.',       icono: 'bandera' },
    { id: 'ruleta',          nombre: 'Rueda de la fortuna',    descripcion: 'Gira la ruleta del Laboratorio por primera vez.', icono: 'ruleta' },
    { id: 'mente-lucida',    nombre: 'Mente lúcida',           descripcion: 'Acierta las 5 preguntas de la trivia en un día.', icono: 'ojo' },
    { id: 'cazasuenos',      nombre: 'Cazasueños',             descripcion: 'Haz 100 puntos en una partida de Cazasueños.',    icono: 'estrellas' },
    { id: 'fan',             nombre: 'Fan de la casa',         descripcion: 'Apoya a un canal hasta ganar su insignia de fan.', icono: 'bandera' },
    { id: 'primer-oniris',   nombre: 'Ojos de soñador',        descripcion: 'Encuentra a tu primer oniris escondido.',          icono: 'oniris' },
    { id: 'cazador-oniris',  nombre: 'Cazador de oniris',      descripcion: 'Encuentra a los 5 oniris escondidos en Oniria.',  icono: 'oniris' }
];


/* ---------- A partir de aquí no hace falta editar ---------- */

const Logros = (function () {

    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const PREMIO = (typeof CONFIG_ECONOMIA !== 'undefined' && CONFIG_ECONOMIA.bonos.porLogro) || 10;
    const oyentes = [];

    // Íconos (trazos dorados sobre el círculo azul noche)
    const ICONOS = {
        puerta:    '<path d="M7 21V4.5L15 3v18"/><path d="M15 5h3v16"/><path d="M4 21h17"/><circle cx="12.3" cy="12.5" r="0.9" fill="currentColor"/>',
        elevador:  '<rect x="5" y="3" width="14" height="18" rx="2"/><path d="M12 3v18"/><path d="M8.5 9.5 10 8l1.5 1.5"/><path d="M12.5 14.5 14 16l1.5-1.5"/>',
        libro:     '<path d="M12 6.5C10 5 7 4.5 3.5 5v13c3.5-.5 6.5 0 8.5 1.5 2-1.5 5-2 8.5-1.5V5C17 4.5 14 5 12 6.5z"/><path d="M12 6.5v13"/>',
        llave:     '<circle cx="8" cy="12" r="4"/><path d="M12 12h9"/><path d="M18 12v3"/><path d="M15.5 12v2.5"/>',
        estrellas: '<path d="M9 3.5l1.6 3.4 3.7.5-2.7 2.6.7 3.7L9 11.9l-3.3 1.8.7-3.7L3.7 7.4l3.7-.5z"/><path d="M17 12.5l1 2.1 2.3.3-1.7 1.6.4 2.3-2-1.1-2 1.1.4-2.3-1.7-1.6 2.3-.3z"/>',
        bandera:   '<path d="M6 21V4"/><path d="M6 4h11l-2.5 4L17 12H6"/>',
        ruleta:    '<circle cx="12" cy="13" r="8"/><path d="M12 5v16M4 13h16M6.3 7.3l11.4 11.4M17.7 7.3 6.3 18.7"/><path d="M10 2.5h4L12 5z" fill="currentColor"/>',
        oniris:    '<path d="M5.5 20.5V11a6.5 6.5 0 0 1 13 0v9.5l-2.2-1.6-2.1 1.6-2.2-1.6-2.2 1.6-2.1-1.6z"/><circle cx="9.6" cy="11" r="1.2" fill="currentColor"/><circle cx="14.4" cy="11" r="1.2" fill="currentColor"/>',
        ojo:       '<path d="M2.5 12S6 5.5 12 5.5 21.5 12 21.5 12 18 18.5 12 18.5 2.5 12 2.5 12z"/><circle cx="12" cy="12" r="3"/><path d="M12 2v2M5 4.5l1.2 1.5M19 4.5l-1.2 1.5"/>'
    };

    function icono(nombre, tam) {
        return '<svg width="' + tam + '" height="' + tam + '" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="1.7" stroke-linecap="round" stroke-linejoin="round" aria-hidden="true">' +
            (ICONOS[nombre] || ICONOS.estrellas) + '</svg>';
    }

    function clave() {
        const u = typeof Sesion !== 'undefined' ? Sesion.obtener() : null;
        return 'oniria-logros:' + ((u && u.correo) || 'invitado');
    }

    function leer() {
        let e = null;
        try { e = JSON.parse(localStorage.getItem(clave())); } catch (err) { }
        if (!e || typeof e !== 'object') e = { obtenidos: {}, visitas: {} };
        e.obtenidos = e.obtenidos || {};
        e.visitas = e.visitas || {};
        return e;
    }

    let estado = leer();

    function guardar() {
        try { localStorage.setItem(clave(), JSON.stringify(estado)); } catch (err) { }
    }


    /* =====================================================
       AVISO ANIMADO: círculo → se abre en cápsula → brilla → se cierra
       ===================================================== */

    const cola = [];
    let mostrando = false;
    let region = null;

    function regionViva() {
        if (region) return region;
        region = document.createElement('div');
        region.className = 'solo-lectores';
        region.setAttribute('role', 'status');
        region.setAttribute('aria-live', 'polite');
        document.body.appendChild(region);
        return region;
    }

    function esperar(ms) { return new Promise(function (r) { setTimeout(r, ms); }); }

    async function mostrarSiguiente() {
        if (mostrando || !cola.length) return;
        mostrando = true;
        const logro = cola.shift();

        regionViva().textContent = 'Logro desbloqueado: ' + logro.nombre + '. Ganaste ' + PREMIO + ' tokens.';

        const aviso = document.createElement('div');
        aviso.className = 'logro-aviso';
        aviso.setAttribute('aria-hidden', 'true');
        aviso.innerHTML =
            '<span class="logro-aviso__brillo"></span>' +
            '<span class="logro-aviso__circulo"><span class="logro-aviso__anillo"></span>' + icono(logro.icono, 30) + '</span>' +
            '<span class="logro-aviso__texto">' +
                '<span class="logro-aviso__titulo">Logro desbloqueado<span class="logro-aviso__mas"> · +' + PREMIO + ' tokens</span></span>' +
                '<span class="logro-aviso__nombre">' + logro.nombre + '</span>' +
            '</span>' +
            '<span class="logro-aviso__premio">+' + PREMIO + '</span>';
        document.body.appendChild(aviso);

        const circulo = aviso.querySelector('.logro-aviso__circulo');
        const texto = aviso.querySelector('.logro-aviso__texto');
        const premio = aviso.querySelector('.logro-aviso__premio');
        const brillo = aviso.querySelector('.logro-aviso__brillo');
        const anillo = aviso.querySelector('.logro-aviso__anillo');

        // Ancho final de la cápsula, medido con el texto real
        aviso.classList.add('midiendo');
        const anchoFinal = Math.min(window.innerWidth - 24, aviso.scrollWidth + 4);
        aviso.classList.remove('midiendo');
        const BASE = 64;

        if (reducir) {
            aviso.style.width = anchoFinal + 'px';
            aviso.classList.add('abierto');
            await esperar(4200);
            aviso.remove();
            mostrando = false;
            mostrarSiguiente();
            return;
        }

        const facil = 'cubic-bezier(.2,.8,.2,1)';
        aviso.style.width = BASE + 'px';

        // 1. Aparece el círculo con un rebote y el ícono girando
        await aviso.animate(
            [{ transform: 'translateX(-50%) scale(0)' }, { transform: 'translateX(-50%) scale(1.15)', offset: 0.65 }, { transform: 'translateX(-50%) scale(1)' }],
            { duration: 520, easing: facil, fill: 'forwards' }
        ).finished;
        circulo.querySelector('svg').animate(
            [{ transform: 'rotate(-90deg) scale(.4)' }, { transform: 'rotate(0) scale(1)' }],
            { duration: 600, easing: facil }
        );
        anillo.animate(
            [{ transform: 'scale(1)', opacity: 0.9 }, { transform: 'scale(1.9)', opacity: 0 }],
            { duration: 900, easing: 'ease-out' }
        );
        await esperar(260);

        // 2. Se abre en cápsula y sube el texto
        aviso.classList.add('abierto');
        await aviso.animate(
            [{ width: BASE + 'px' }, { width: anchoFinal + 'px' }],
            { duration: 560, easing: facil, fill: 'forwards' }
        ).finished;
        aviso.style.width = anchoFinal + 'px';
        texto.animate([{ transform: 'translateY(110%)' }, { transform: 'none' }], { duration: 480, easing: facil, fill: 'both' });
        premio.animate([{ transform: 'scale(0) rotate(-20deg)' }, { transform: 'none' }], { duration: 500, delay: 160, easing: facil, fill: 'both' });

        // 3. Destello que cruza la cápsula
        await esperar(380);
        brillo.animate(
            [{ transform: 'translateX(-120%) skewX(-20deg)' }, { transform: 'translateX(320%) skewX(-20deg)' }],
            { duration: 1000, easing: 'ease-in-out' }
        );

        await esperar(3200);

        // 4. Se cierra: el texto baja, la cápsula vuelve a círculo y desaparece
        texto.animate([{ transform: 'none' }, { transform: 'translateY(110%)' }], { duration: 300, easing: 'ease-in', fill: 'forwards' });
        premio.animate([{ transform: 'none' }, { transform: 'scale(0)' }], { duration: 250, easing: 'ease-in', fill: 'forwards' });
        await esperar(220);
        aviso.classList.remove('abierto');
        await aviso.animate(
            [{ width: anchoFinal + 'px' }, { width: BASE + 'px' }],
            { duration: 420, easing: 'cubic-bezier(.7,0,.3,1)', fill: 'forwards' }
        ).finished;
        await aviso.animate(
            [{ transform: 'translateX(-50%) scale(1)' }, { transform: 'translateX(-50%) scale(0)' }],
            { duration: 300, easing: 'ease-in', fill: 'forwards' }
        ).finished;

        aviso.remove();
        mostrando = false;
        await esperar(250);
        mostrarSiguiente();
    }


    /* =====================================================
       GANAR LOGROS
       ===================================================== */

    function desbloquear(id) {
        const logro = LOGROS.find(function (l) { return l.id === id; });
        if (!logro || estado.obtenidos[id]) return false;
        estado.obtenidos[id] = new Date().toISOString();
        guardar();
        if (typeof Economia !== 'undefined') Economia.ganar('logro:' + id, PREMIO, 'Logro: ' + logro.nombre);
        cola.push(logro);
        oyentes.forEach(function (f) { try { f(id); } catch (e) { } });
        // Pequeña espera para que no aparezca encima de una transición de página
        setTimeout(mostrarSiguiente, 450);
        return true;
    }

    // Visitas: bienvenida y explorador
    const pagina = document.body.dataset.pagina;
    if (pagina) {
        desbloquear('bienvenida');
        estado.visitas[pagina] = true;
        guardar();
        if (typeof PISOS !== 'undefined') {
            const abiertas = PISOS.filter(function (p) { return p.url; }).map(function (p) { return p.id; });
            if (abiertas.every(function (id) { return estado.visitas[id]; })) desbloquear('explorador');
        }
    }

    // Desbloqueos con tokens: llave en mano y coleccionista
    function revisarDesbloqueos() {
        if (typeof Economia === 'undefined' || !Economia.cuantosDesbloqueados) return;
        const n = Economia.cuantosDesbloqueados();
        if (n >= 1) desbloquear('llave-en-mano');
        if (n >= 5) desbloquear('coleccionista');
    }
    if (typeof Economia !== 'undefined') {
        Economia.alCambiar(revisarDesbloqueos);
        revisarDesbloqueos();
    }

    return {
        LISTA: LOGROS,
        PREMIO: PREMIO,
        icono: icono,
        desbloquear: desbloquear,
        obtenidos: function () { return Object.assign({}, estado.obtenidos); },
        alCambiar: function (f) { oyentes.push(f); }
    };

})();
