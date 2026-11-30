/* =========================================================
   ONIRIA · AVATAR (solo cosmético)
   ---------------------------------------------------------
   LO QUE PUEDES EDITAR:
   - COLORES_AVATAR: los colores del personaje.
   - PIEZAS_AVATAR: cada pieza tiene
       grupo:  'fondo' | 'cabeza' | 'cara' | 'mascota' | 'marco' | 'titulo'
       como:   'gratis'  |  'comun' (20 tokens)  |  'raro' (30 tokens)
               |  'logro' (se gana con el logro indicado en "logro")
     Los costos vienen de CONFIG_ECONOMIA (js/economia.js).

   El avatar también aparece en el botón de usuario de la barra.
   El editor se dibuja en Mi perfil (perfil.html, si existe #avatarEditor).
   ========================================================= */

const COLORES_AVATAR = [
    { id: 'lavanda', nombre: 'Lavanda', color: '#b8a7e8' },
    { id: 'oro',     nombre: 'Oro',     color: '#e5b84b' },
    { id: 'violeta', nombre: 'Violeta', color: '#8a78cf' },
    { id: 'menta',   nombre: 'Menta',   color: '#86d6ad' },
    { id: 'coral',   nombre: 'Coral',   color: '#f2948f' },
    { id: 'cielo',   nombre: 'Cielo',   color: '#8fb8f2' }
];

const PIEZAS_AVATAR = [
    // Fondos con paisajes de Oniria
    { id: 'fondo-noche',       grupo: 'fondo',   nombre: 'Noche estrellada',   como: 'gratis' },
    { id: 'fondo-luna',        grupo: 'fondo',   nombre: 'Luna menguante',     como: 'logro', logro: 'bienvenida' },
    { id: 'fondo-ciudad',      grupo: 'fondo',   nombre: 'Ciudad esmeralda',   como: 'comun', imagen: 'assets/img/fabrica/fabrica_banner.webp' },
    { id: 'fondo-tapiz',       grupo: 'fondo',   nombre: 'Papel tapiz',        como: 'comun', imagen: 'assets/img/recepcion/tapiz.webp' },
    { id: 'fondo-nubes',       grupo: 'fondo',   nombre: 'Fábrica de nubes',   como: 'logro', logro: 'explorador', imagen: 'assets/img/fabrica/fabrica_fondo.webp' },
    { id: 'fondo-laboratorio', grupo: 'fondo',   nombre: 'Laboratorio',        como: 'raro',  imagen: 'assets/img/recepcion/laboratorio.webp' },

    // Accesorios de cabeza
    { id: 'cabeza-nada',       grupo: 'cabeza',  nombre: 'Sin accesorio',      como: 'gratis' },
    { id: 'cabeza-gorro',      grupo: 'cabeza',  nombre: 'Gorro de dormir',    como: 'comun' },
    { id: 'cabeza-portero',    grupo: 'cabeza',  nombre: 'Gorra de portero',   como: 'raro' },
    { id: 'cabeza-copa',       grupo: 'cabeza',  nombre: 'Sombrero de copa',   como: 'raro' },
    { id: 'cabeza-corona',     grupo: 'cabeza',  nombre: 'Corona de estrellas', como: 'logro', logro: 'coleccionista' },

    // Accesorios de cara
    { id: 'cara-nada',         grupo: 'cara',    nombre: 'Sin accesorio',      como: 'gratis' },
    { id: 'cara-lentes',       grupo: 'cara',    nombre: 'Lentes redondos',    como: 'comun' },
    { id: 'cara-antifaz',      grupo: 'cara',    nombre: 'Antifaz para dormir', como: 'logro', logro: 'primera-pagina' },

    // Mascota
    { id: 'mascota-nada',      grupo: 'mascota', nombre: 'Sin mascota',        como: 'gratis' },
    { id: 'mascota-nube',      grupo: 'mascota', nombre: 'Nube',               como: 'comun' },
    { id: 'mascota-linterna',  grupo: 'mascota', nombre: 'Linterna',           como: 'raro' },

    // Marcos
    { id: 'marco-simple',      grupo: 'marco',   nombre: 'Simple',             como: 'gratis' },
    { id: 'marco-dorado',      grupo: 'marco',   nombre: 'Dorado',             como: 'logro', logro: 'llave-en-mano' },
    { id: 'marco-luna',        grupo: 'marco',   nombre: 'Luna',               como: 'comun' },
    { id: 'marco-estrellas',   grupo: 'marco',   nombre: 'Estrellas',          como: 'logro', logro: 'hasta-el-final' },

    // Títulos
    { id: 'titulo-novato',     grupo: 'titulo',  nombre: 'Soñador novato',       como: 'gratis' },
    { id: 'titulo-explorador', grupo: 'titulo',  nombre: 'Explorador del edificio', como: 'logro', logro: 'explorador' },
    { id: 'titulo-lector',     grupo: 'titulo',  nombre: 'Lector nocturno',      como: 'logro', logro: 'hasta-el-final' },
    { id: 'titulo-coleccion',  grupo: 'titulo',  nombre: 'Coleccionista de sueños', como: 'logro', logro: 'coleccionista' },
    { id: 'titulo-lucido',     grupo: 'titulo',  nombre: 'Mente lúcida',         como: 'logro', logro: 'mente-lucida' },
    { id: 'titulo-guardian',   grupo: 'titulo',  nombre: 'Guardián del umbral',  como: 'raro' }
];

const GRUPOS_AVATAR = [
    { id: 'personaje', nombre: 'Personaje' },
    { id: 'fondo',     nombre: 'Fondo' },
    { id: 'cabeza',    nombre: 'Cabeza' },
    { id: 'cara',      nombre: 'Cara' },
    { id: 'mascota',   nombre: 'Mascota' },
    { id: 'marco',     nombre: 'Marco' },
    { id: 'titulo',    nombre: 'Título' }
];


/* ---------- A partir de aquí no hace falta editar ---------- */

const Avatar = (function () {

    const COSTOS = typeof CONFIG_ECONOMIA !== 'undefined'
        ? { comun: CONFIG_ECONOMIA.costos.accesorioComun, raro: CONFIG_ECONOMIA.costos.accesorioRaro }
        : { comun: 20, raro: 30 };
    let contador = 0;
    const oyentes = [];

    function usuario() { return typeof Sesion !== 'undefined' ? Sesion.obtener() : null; }
    function clave() { const u = usuario(); return 'oniria-avatar:' + ((u && u.correo) || 'invitado'); }

    const PREDETERMINADO = {
        nombre: '', color: 'lavanda',
        fondo: 'fondo-noche', cabeza: 'cabeza-nada', cara: 'cara-nada',
        mascota: 'mascota-nada', marco: 'marco-simple', titulo: 'titulo-novato'
    };

    function leer() {
        let e = null;
        try { e = JSON.parse(localStorage.getItem(clave())); } catch (err) { }
        e = Object.assign({}, PREDETERMINADO, e || {});
        if (!e.nombre) { const u = usuario(); e.nombre = (u && u.nombre) || 'Soñador'; }
        return e;
    }

    let estado = leer();

    function guardar() {
        try { localStorage.setItem(clave(), JSON.stringify(estado)); } catch (err) { }
        oyentes.forEach(function (f) { try { f(estado); } catch (err) { } });
    }

    function pieza(id) { return PIEZAS_AVATAR.find(function (p) { return p.id === id; }); }
    function costo(p) { return COSTOS[p.como] || 0; }

    // ¿La persona ya tiene esta pieza?
    function tiene(p) {
        if (p.como === 'gratis') return true;
        if (p.como === 'logro') return typeof Logros !== 'undefined' && !!Logros.obtenidos()[p.logro];
        return typeof Economia !== 'undefined' && Economia.desbloqueado('avatar:' + p.id);
    }

    function escapar(t) { const d = document.createElement('div'); d.textContent = t; return d.innerHTML; }

    function estrella(cx, cy, r) {
        let d = '';
        for (let i = 0; i < 10; i++) {
            const ang = -Math.PI / 2 + i * Math.PI / 5;
            const rr = i % 2 ? r * 0.45 : r;
            d += (i ? 'L' : 'M') + (cx + Math.cos(ang) * rr).toFixed(1) + ' ' + (cy + Math.sin(ang) * rr).toFixed(1);
        }
        return d + 'Z';
    }


    /* =====================================================
       DIBUJO DEL AVATAR (SVG 200 × 200)
       ===================================================== */

    function svg(e, tam) {
        const n = ++contador;
        const col = (COLORES_AVATAR.find(function (c) { return c.id === e.color; }) || COLORES_AVATAR[0]).color;
        const recorte = 'av-recorte-' + n, brillo = 'av-brillo-' + n, cielo = 'av-cielo-' + n;
        let h = '<svg class="avatar" width="' + tam + '" height="' + tam + '" viewBox="0 0 200 200" aria-hidden="true">' +
            '<defs><clipPath id="' + recorte + '"><circle cx="100" cy="100" r="88"/></clipPath>' +
            '<radialGradient id="' + cielo + '" cx="35%" cy="25%" r="85%"><stop offset="0" stop-color="#4a3f86"/><stop offset="1" stop-color="#11162b"/></radialGradient>' +
            '<radialGradient id="' + brillo + '"><stop offset="0" stop-color="#f4d77b" stop-opacity=".9"/><stop offset="1" stop-color="#f4d77b" stop-opacity="0"/></radialGradient></defs>';

        // Fondo
        const f = pieza(e.fondo) || pieza('fondo-noche');
        h += '<g clip-path="url(#' + recorte + ')"><rect width="200" height="200" fill="url(#' + cielo + ')"/>';
        if (f.imagen) {
            h += '<image href="' + f.imagen + '" x="0" y="0" width="200" height="200" preserveAspectRatio="xMidYMid slice"/>' +
                 '<rect width="200" height="200" fill="#11162b" opacity=".25"/>';
        } else {
            h += '<circle cx="40" cy="44" r="1.6" fill="#fff" opacity=".8"/><circle cx="160" cy="36" r="1.3" fill="#fff" opacity=".7"/>' +
                 '<circle cx="150" cy="120" r="1.4" fill="#f4d77b" opacity=".8"/><circle cx="30" cy="120" r="1.2" fill="#fff" opacity=".6"/>' +
                 '<circle cx="62" cy="22" r="1" fill="#fff" opacity=".6"/>';
            if (f.id === 'fondo-luna') h += '<path d="M58 30a26 26 0 1 0 16 46 30 30 0 0 1-16-46z" fill="#f4d77b" opacity=".95"/>';
        }

        // Linterna (detrás, a la izquierda)
        if (e.mascota === 'mascota-linterna') {
            h += '<circle cx="40" cy="146" r="30" fill="url(#' + brillo + ')"/>' +
                 '<path d="M32 126 q8 -12 16 0" fill="none" stroke="#e5b84b" stroke-width="2.5"/>' +
                 '<rect x="29" y="128" width="22" height="30" rx="5" fill="#f4d77b" stroke="#b8913a" stroke-width="2.5"/>' +
                 '<path d="M40 131v24M29 143h22" stroke="#b8913a" stroke-width="1.5"/>';
        }

        // Cuerpo y cabeza
        h += '<path d="M42 214 C42 160 70 138 100 138 C130 138 158 160 158 214 Z" fill="' + col + '"/>' +
             '<path d="M42 214 C42 160 70 138 100 138 C130 138 158 160 158 214 Z" fill="#11162b" opacity=".18"/>' +
             '<path d="M106 162a10 10 0 1 0 6 18 11 11 0 0 1-6-18z" fill="#f4d77b"/>' +
             '<circle cx="100" cy="96" r="41" fill="' + col + '"/>' +
             '<path d="M93 57 q5 -11 15 -5 q-9 -1 -9 8" fill="none" stroke="#11162b" stroke-opacity=".35" stroke-width="2.5" stroke-linecap="round"/>' +
             '<ellipse cx="78" cy="110" rx="6.5" ry="3.6" fill="#f2948f" opacity=".55"/><ellipse cx="122" cy="110" rx="6.5" ry="3.6" fill="#f2948f" opacity=".55"/>' +
             '<path d="M94 113 q6 6 12 0" fill="none" stroke="#11162b" stroke-width="2.6" stroke-linecap="round"/>';

        // Ojos (o antifaz)
        if (e.cara === 'cara-antifaz') {
            h += '<path d="M57 92 Q100 82 143 92 L143 107 Q100 98 57 107 Z" fill="#302a59"/>' +
                 '<path d="M78 99 q7 5 14 0M108 99 q7 5 14 0" fill="none" stroke="#f4d77b" stroke-width="2.4" stroke-linecap="round"/>' +
                 '<path d="' + estrella(66, 96, 3) + '" fill="#f4d77b"/>';
        } else {
            h += '<ellipse cx="86" cy="98" rx="5.2" ry="6.6" fill="#11162b"/><ellipse cx="114" cy="98" rx="5.2" ry="6.6" fill="#11162b"/>' +
                 '<circle cx="87.8" cy="95.4" r="1.9" fill="#fff"/><circle cx="115.8" cy="95.4" r="1.9" fill="#fff"/>';
        }
        if (e.cara === 'cara-lentes') {
            h += '<circle cx="86" cy="98" r="11" fill="#fff" fill-opacity=".12" stroke="#e5b84b" stroke-width="2.6"/>' +
                 '<circle cx="114" cy="98" r="11" fill="#fff" fill-opacity=".12" stroke="#e5b84b" stroke-width="2.6"/>' +
                 '<path d="M97 97 q3 -3 6 0" fill="none" stroke="#e5b84b" stroke-width="2.4"/>';
        }

        // Cabeza
        switch (e.cabeza) {
            case 'cabeza-gorro':
                h += '<path d="M60 80 Q90 18 150 40 Q128 52 140 80 Z" fill="#7564b8"/>' +
                     '<path d="' + estrella(96, 56, 4) + '" fill="#f4d77b"/><path d="' + estrella(120, 48, 3) + '" fill="#f4d77b"/>' +
                     '<rect x="56" y="74" width="88" height="13" rx="6.5" fill="#f4f0e6"/>' +
                     '<circle cx="152" cy="40" r="8.5" fill="#f4f0e6"/>';
                break;
            case 'cabeza-portero':
                h += '<path d="M62 74 Q63 44 100 42 Q137 44 138 74 Z" fill="#1f2547"/>' +
                     '<rect x="59" y="70" width="82" height="10" rx="3" fill="#11162b"/>' +
                     '<path d="M58 79 Q100 94 142 79 Q100 87 58 79 Z" fill="#0b0e1c"/>' +
                     '<circle cx="100" cy="57" r="6.5" fill="#e5b84b"/><path d="' + estrella(100, 57, 3.6) + '" fill="#11162b"/>';
                break;
            case 'cabeza-copa':
                h += '<rect x="72" y="20" width="56" height="44" rx="4" fill="#1b1f33"/>' +
                     '<rect x="72" y="50" width="56" height="8" fill="#e5b84b"/>' +
                     '<ellipse cx="100" cy="64" rx="46" ry="8" fill="#1b1f33"/>';
                break;
            case 'cabeza-corona':
                [[66, 62, 6], [82, 50, 7.5], [100, 45, 9], [118, 50, 7.5], [134, 62, 6]].forEach(function (s) {
                    h += '<path d="' + estrella(s[0], s[1], s[2]) + '" fill="#f4d77b" stroke="#b8913a" stroke-width="1"/>';
                });
                break;
        }

        // Nube (adelante, a la derecha)
        if (e.mascota === 'mascota-nube') {
            h += '<g transform="translate(150 146)">' +
                 '<circle cx="-12" cy="4" r="11" fill="#f4f0e6"/><circle cx="2" cy="-4" r="14" fill="#f4f0e6"/><circle cx="15" cy="5" r="10" fill="#f4f0e6"/>' +
                 '<rect x="-20" y="4" width="42" height="11" rx="5.5" fill="#f4f0e6"/>' +
                 '<circle cx="-3" cy="3" r="1.8" fill="#11162b"/><circle cx="7" cy="3" r="1.8" fill="#11162b"/>' +
                 '<path d="M-1 8 q3 2.5 6 0" fill="none" stroke="#11162b" stroke-width="1.4" stroke-linecap="round"/></g>';
        }
        h += '</g>';

        // Marco
        switch (e.marco) {
            case 'marco-dorado':
                h += '<circle cx="100" cy="100" r="92" fill="none" stroke="#e5b84b" stroke-width="7"/><circle cx="100" cy="100" r="86.5" fill="none" stroke="#f4d77b" stroke-width="1.5" opacity=".7"/>';
                break;
            case 'marco-luna':
                h += '<circle cx="100" cy="100" r="92" fill="none" stroke="#b8a7e8" stroke-width="5"/>' +
                     '<circle cx="164" cy="36" r="17" fill="#11162b"/><path d="M160 22a14 14 0 1 0 10 25 16 16 0 0 1-10-25z" fill="#f4d77b"/>';
                break;
            case 'marco-estrellas':
                h += '<circle cx="100" cy="100" r="92" fill="none" stroke="#7564b8" stroke-width="5"/>';
                [[100, 8], [192, 100], [100, 192], [8, 100], [35, 35], [165, 165]].forEach(function (s, k) {
                    h += '<path d="' + estrella(s[0], s[1], k < 4 ? 9 : 6) + '" fill="#f4d77b" stroke="#11162b" stroke-width="1.5"/>';
                });
                break;
            default:
                h += '<circle cx="100" cy="100" r="91" fill="none" stroke="#b8a7e8" stroke-opacity=".55" stroke-width="3"/>';
        }
        return h + '</svg>';
    }


    /* =====================================================
       MINI AVATAR EN LA BARRA
       ===================================================== */

    function pintarBarra() {
        const b = document.getElementById('botonUsuario');
        if (!b) return;
        b.classList.add('con-avatar');
        b.innerHTML = svg(estado, 40);
    }
    pintarBarra();
    oyentes.push(pintarBarra);


    /* =====================================================
       EDITOR (solo si la página tiene #avatarEditor)
       ===================================================== */

    const editor = document.getElementById('avatarEditor');
    if (editor) iniciarEditor();

    function iniciarEditor() {
        let grupo = 'personaje';
        let prueba = null;          // pieza que se está probando sin tenerla

        const vista = document.getElementById('avatarVista');
        const nombreVista = document.getElementById('avatarNombre');
        const tituloVista = document.getElementById('avatarTitulo');
        const pestanas = document.getElementById('avatarGrupos');
        const opciones = document.getElementById('avatarOpciones');
        const mensaje = document.getElementById('avatarMensaje');

        function vistaPrevia() {
            const e = Object.assign({}, estado);
            if (prueba) e[prueba.grupo] = prueba.id;
            vista.innerHTML = svg(e, 220);
            nombreVista.textContent = estado.nombre;
            const t = pieza(e.titulo);
            tituloVista.textContent = t ? t.nombre : '';
            vista.classList.toggle('es-prueba', !!prueba);
        }

        pestanas.innerHTML = GRUPOS_AVATAR.map(function (g) {
            return '<button type="button" class="avatar-grupo" data-grupo="' + g.id + '" aria-pressed="' + (g.id === grupo) + '">' + g.nombre + '</button>';
        }).join('');

        function etiqueta(p) {
            if (estado[p.grupo] === p.id) return '<span class="pieza__estado es-puesta">Puesto</span>';
            if (tiene(p)) return '<span class="pieza__estado">' + (p.como === 'gratis' ? 'Gratis' : 'Tuyo') + '</span>';
            if (p.como === 'logro') {
                const l = typeof Logros !== 'undefined' && Logros.LISTA.find(function (x) { return x.id === p.logro; });
                return '<span class="pieza__estado es-logro">Logro: ' + escapar(l ? l.nombre : p.logro) + '</span>';
            }
            return '<span class="pieza__estado es-precio">' + (typeof Economia !== 'undefined' ? Economia.moneda(14) : '') + costo(p) + ' · ' + (p.como === 'raro' ? 'raro' : 'común') + '</span>';
        }

        function pintarOpciones() {
            pestanas.querySelectorAll('[data-grupo]').forEach(function (b) { b.setAttribute('aria-pressed', String(b.dataset.grupo === grupo)); });
            if (grupo === 'personaje') {
                opciones.innerHTML =
                    '<label class="avatar-campo" for="avatarNombreCampo">Nombre del avatar' +
                        '<input type="text" id="avatarNombreCampo" maxlength="20" value="' + escapar(estado.nombre) + '">' +
                    '</label>' +
                    '<p class="avatar-campo__titulo">Color</p>' +
                    '<div class="avatar-colores">' + COLORES_AVATAR.map(function (c) {
                        return '<button type="button" class="avatar-color" data-color="' + c.id + '" aria-pressed="' + (estado.color === c.id) + '" aria-label="' + c.nombre + '" style="--c:' + c.color + '"></button>';
                    }).join('') + '</div>';
                return;
            }
            opciones.innerHTML = '<div class="piezas">' + PIEZAS_AVATAR.filter(function (p) { return p.grupo === grupo; }).map(function (p) {
                const bloqueada = !tiene(p);
                return '<button type="button" class="pieza' + (estado[p.grupo] === p.id ? ' es-puesta' : '') + (bloqueada ? ' es-bloqueada' : '') +
                    (prueba && prueba.id === p.id ? ' es-probando' : '') + '" data-pieza="' + p.id + '">' +
                    '<span class="pieza__nombre">' + escapar(p.nombre) + '</span>' + etiqueta(p) + '</button>';
            }).join('') + '</div><div class="pieza-confirmar" id="piezaConfirmar"></div>';
        }

        function confirmarCompra(p) {
            const caja = document.getElementById('piezaConfirmar');
            const saldo = typeof Economia !== 'undefined' ? Economia.saldo() : 0;
            const c = costo(p);
            if (saldo >= c) {
                caja.innerHTML = '<p>¿Usar <strong>' + c + ' de tus ' + saldo + ' tokens</strong> para quedarte con «' + escapar(p.nombre) + '»?</p>' +
                    '<div class="pieza-confirmar__botones"><button class="boton boton--dorado" type="button" data-comprar="' + p.id + '">Sí, comprar</button>' +
                    '<button class="boton-chico" type="button" data-quitar-prueba>Quitar prueba</button></div>';
            } else {
                caja.innerHTML = '<p>Te faltan <strong>' + (c - saldo) + ' tokens</strong> para «' + escapar(p.nombre) + '». Gánalos en la ruleta y la trivia de aquí arriba, o compra un paquete en tu billetera.</p>' +
                    '<div class="pieza-confirmar__botones"><button class="boton-chico" type="button" data-quitar-prueba>Quitar prueba</button></div>';
            }
        }

        pestanas.addEventListener('click', function (ev) {
            const b = ev.target.closest('[data-grupo]');
            if (!b) return;
            grupo = b.dataset.grupo;
            prueba = null;
            mensaje.textContent = '';
            pintarOpciones();
            vistaPrevia();
        });

        opciones.addEventListener('input', function (ev) {
            if (ev.target.id !== 'avatarNombreCampo') return;
            estado.nombre = ev.target.value.trim() || 'Soñador';
            guardar();
            vistaPrevia();
        });

        opciones.addEventListener('click', function (ev) {
            const color = ev.target.closest('[data-color]');
            const btn = ev.target.closest('[data-pieza]');
            const comprar = ev.target.closest('[data-comprar]');
            const quitar = ev.target.closest('[data-quitar-prueba]');

            if (color) {
                estado.color = color.dataset.color;
                guardar(); pintarOpciones(); vistaPrevia();
                opciones.querySelector('[data-color="' + estado.color + '"]').focus();
                return;
            }
            if (quitar) { prueba = null; pintarOpciones(); vistaPrevia(); return; }
            if (comprar) {
                const p = pieza(comprar.dataset.comprar);
                const r = Economia.desbloquear('avatar:' + p.id, costo(p), 'Avatar: ' + p.nombre);
                if (!r.ok) { confirmarCompra(p); return; }
                estado[p.grupo] = p.id;
                prueba = null;
                guardar(); pintarOpciones(); vistaPrevia();
                mensaje.textContent = 'Ya es tuyo: «' + p.nombre + '». Lo tienes puesto.';
                vista.classList.remove('destello'); void vista.offsetWidth; vista.classList.add('destello');
                return;
            }
            if (btn) {
                const p = pieza(btn.dataset.pieza);
                mensaje.textContent = '';
                if (tiene(p)) {
                    estado[p.grupo] = p.id;
                    prueba = null;
                    guardar(); pintarOpciones(); vistaPrevia();
                    const nb = opciones.querySelector('[data-pieza="' + p.id + '"]'); if (nb) nb.focus();
                } else if (p.como === 'logro') {
                    prueba = p;
                    pintarOpciones(); vistaPrevia();
                    const l = typeof Logros !== 'undefined' && Logros.LISTA.find(function (x) { return x.id === p.logro; });
                    document.getElementById('piezaConfirmar').innerHTML =
                        '<p>Así se vería. Se gana con el logro <strong>«' + escapar(l ? l.nombre : p.logro) + '»</strong>' +
                        (l ? ': ' + escapar(l.descripcion.charAt(0).toLowerCase() + l.descripcion.slice(1)) : '.') + '</p>' +
                        '<div class="pieza-confirmar__botones"><button class="boton-chico" type="button" data-quitar-prueba>Quitar prueba</button></div>';
                } else {
                    prueba = p;               // se prueba antes de comprar
                    pintarOpciones(); vistaPrevia();
                    confirmarCompra(p);
                }
            }
        });

        // Si se gana un logro o cambia el saldo, se actualizan los candados
        if (typeof Logros !== 'undefined') Logros.alCambiar(function () { pintarOpciones(); });
        if (typeof Economia !== 'undefined') Economia.alCambiar(function () { if (!prueba) pintarOpciones(); });

        pintarOpciones();
        vistaPrevia();
    }

    return {
        svg: function (tam) { return svg(estado, tam); },
        estado: function () { return Object.assign({}, estado); },
        alCambiar: function (f) { oyentes.push(f); }
    };

})();
