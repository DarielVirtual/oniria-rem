/* =========================================================
   ONIRIA · NAVEGACIÓN (barra superior + elevador en celular + pie)
   ---------------------------------------------------------
   Se escribe UNA sola vez aquí y aparece en todas las salas.

   LO ÚNICO QUE NECESITAS EDITAR es la lista PISOS de abajo:
   - Para abrir una sala nueva, escribe su archivo en "url"
     (por ejemplo url: 'biblioteca.html'). Si url es null, sale como "Próximamente".
   - El orden de la lista es el orden del menú y de los pisos del elevador.

   En cada página, el <body> debe decir qué sala es:
       <body class="interior" data-pagina="fabrica">
   y debe tener estos dos espacios vacíos donde se dibuja todo:
       <div id="navegacion"></div>   (al inicio)
       <div id="pie"></div>          (al final)
   ========================================================= */

const PISOS = [
    { id: 'recepcion',      piso: 'PB', menu: 'Recepción',          sala: 'Recepción',              url: 'recepcion.html' },
    { id: 'biblioteca',     piso: '1',  menu: 'Biblioteca',         sala: 'Biblioteca',             url: 'biblioteca.html' },
    { id: 'proyecciones',   piso: '2',  menu: 'Proyecciones',       sala: 'Sala de proyecciones',   url: 'proyecciones.html' },
    { id: 'laboratorio',    piso: '3',  menu: 'Laboratorio',        sala: 'Laboratorio',            url: 'laboratorio.html' },
    { id: 'fabrica',        piso: '4',  menu: 'Acerca de nosotros', sala: 'Fábrica de sueños',      url: 'fabrica.html' },
    { id: 'comunicaciones', piso: '5',  menu: 'Contacto',           sala: 'Sala de comunicaciones', url: 'comunicaciones.html' }
];

const PIE_FRASE = 'Toda gran historia comienza con una puerta';
const PIE_DERECHOS = '© Oniria REM Corporation. Todos los derechos reservados.';


/* ---------- A partir de aquí no hace falta editar ---------- */

/* =========================================================
   MOVIMIENTO: piezas animadas que usan todas las salas
   - Movimiento.desde(elemento o {x, y}): de dónde salen las próximas monedas
   - Movimiento.escalonar(elemento, retraso): las letras suben una por una
   ========================================================= */
const Movimiento = (function () {
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    let origen = null, origenHora = 0;
    let toque = null, toqueHora = 0;

    window.addEventListener('pointerdown', function (e) { toque = { x: e.clientX, y: e.clientY }; toqueHora = Date.now(); }, { passive: true });

    function desde(cosa) {
        if (!cosa) return;
        if (cosa.getBoundingClientRect) {
            const r = cosa.getBoundingClientRect();
            origen = { x: r.left + r.width / 2, y: r.top + r.height / 2 };
        } else origen = cosa;
        origenHora = Date.now();
    }

    function puntoDeSalida() {
        if (origen && Date.now() - origenHora < 3000) return origen;
        if (toque && Date.now() - toqueHora < 8000) return toque;
        return { x: window.innerWidth / 2, y: window.innerHeight * 0.6 };
    }

    // Curva en S de la salida al saldo; los puntos van espaciados por distancia (velocidad constante)
    function recorrido(a, b) {
        const dx = b.x - a.x, dy = b.y - a.y;
        const c1 = { x: a.x + dx * 0.15 - dy * 0.35, y: a.y + dy * 0.05 + dx * 0.25 };
        const c2 = { x: b.x - dx * 0.15 + dy * 0.35, y: b.y - dy * 0.05 - dx * 0.25 };
        const finos = [];
        for (let i = 0; i <= 80; i++) {
            const t = i / 80, u = 1 - t;
            finos.push({
                x: u * u * u * a.x + 3 * u * u * t * c1.x + 3 * u * t * t * c2.x + t * t * t * b.x,
                y: u * u * u * a.y + 3 * u * u * t * c1.y + 3 * u * t * t * c2.y + t * t * t * b.y
            });
        }
        const largos = [0];
        for (let i = 1; i < finos.length; i++) largos.push(largos[i - 1] + Math.hypot(finos[i].x - finos[i - 1].x, finos[i].y - finos[i - 1].y));
        const total = largos[largos.length - 1], puntos = [];
        for (let k = 0, j = 0; k <= 20; k++) {
            const meta = total * k / 20;
            while (j < largos.length - 1 && largos[j + 1] < meta) j++;
            puntos.push(finos[j]);
        }
        return puntos;
    }

    // REBOTE: cae, se aplasta un poco, rebota dos veces cada vez más bajo y descansa
    function rebote(el) {
        if (!el || !el.animate) return;
        el.animate([
            { transform: 'translateY(-10px)', easing: 'cubic-bezier(.5,0,1,1)' },
            { transform: 'translateY(0) scale(1.18, .8)', offset: 0.2, easing: 'cubic-bezier(0,0,.4,1)' },
            { transform: 'translateY(-7px) scale(.96, 1.04)', offset: 0.42, easing: 'cubic-bezier(.5,0,1,1)' },
            { transform: 'translateY(0) scale(1.1, .9)', offset: 0.58, easing: 'cubic-bezier(0,0,.4,1)' },
            { transform: 'translateY(-3px)', offset: 0.72, easing: 'cubic-bezier(.5,0,1,1)' },
            { transform: 'translateY(0) scale(1.04, .96)', offset: 0.84 },
            { transform: 'none' }
        ], { duration: 950 });
    }

    // TRAYECTORIA: monedas que vuelan en curva hasta el saldo
    function monedas(cantidad) {
        const destino = document.getElementById('botonSaldo');
        if (reducir || !destino || !document.body.animate || typeof Economia === 'undefined') return;
        const barra = document.querySelector('.barra');
        if (barra) barra.classList.remove('barra--oculta');
        const icono = destino.querySelector('.moneda');
        const r = destino.getBoundingClientRect();
        const b = { x: r.left + 20, y: r.top + r.height / 2 };
        const a = puntoDeSalida();
        origen = null;
        const n = Math.max(3, Math.min(10, Math.ceil(cantidad / 3)));
        let llegaron = 0;
        for (let i = 0; i < n; i++) {
            const m = document.createElement('span');
            m.className = 'moneda-vuela';
            m.innerHTML = Economia.moneda(22);
            document.body.appendChild(m);
            const salida = { x: a.x + (Math.random() - 0.5) * 40, y: a.y + (Math.random() - 0.5) * 30 };
            const puntos = recorrido(salida, b);
            const cuadros = [{ transform: 'translate(' + salida.x + 'px,' + salida.y + 'px) scale(.3)', opacity: 0, offset: 0 },
                             { transform: 'translate(' + salida.x + 'px,' + salida.y + 'px) scale(1)', opacity: 1, offset: 0.14 }];
            puntos.forEach(function (p, k) {
                if (k === 0) return;
                cuadros.push({ transform: 'translate(' + p.x + 'px,' + p.y + 'px) scale(' + (1 - k / 20 * 0.3) + ')', opacity: 1, offset: 0.14 + 0.86 * k / 20 });
            });
            m.animate(cuadros, { duration: 900, delay: i * 70, easing: 'linear', fill: 'backwards' }).onfinish = function () {
                m.remove();
                llegaron++;
                if (llegaron === 1) rebote(icono);
            };
        }
        // "+N" que sube junto al saldo
        const etiqueta = document.createElement('span');
        etiqueta.className = 'ganancia-flota';
        etiqueta.textContent = '+' + cantidad;
        etiqueta.style.left = (r.left + r.width / 2) + 'px';
        etiqueta.style.top = (r.bottom + 4) + 'px';
        document.body.appendChild(etiqueta);
        etiqueta.animate([{ transform: 'translate(-50%, 0)', opacity: 0 }, { transform: 'translate(-50%, 6px)', opacity: 1, offset: 0.3 }, { transform: 'translate(-50%, 18px)', opacity: 0 }],
            { duration: 1400, delay: 900, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'backwards' }).onfinish = function () { etiqueta.remove(); };
    }

    // LETRAS ESCALONADAS: cada letra sube a su lugar, una tras otra
    function escalonar(el, retraso) {
        if (!el || reducir || !el.animate) return;
        const texto = el.textContent;
        el.classList.add('escalonando');
        el.setAttribute('aria-label', texto);
        el.innerHTML = Array.from(texto).map(function (c) {
            return '<span class="letra" aria-hidden="true">' + (c === ' ' ? ' ' : c.replace(/[<&]/g, '')) + '</span>';
        }).join('');
        const letras = el.querySelectorAll('.letra');
        let ultima = null;
        letras.forEach(function (l, i) {
            ultima = l.animate([
                { transform: 'translateY(0.7em)', opacity: 0 },
                { transform: 'translateY(-0.06em)', opacity: 1, offset: 0.7 },
                { transform: 'none', opacity: 1 }
            ], { duration: 560, delay: (retraso || 0) + i * 45, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' });
        });
        if (ultima) ultima.onfinish = function () {
            el.textContent = texto;
            el.removeAttribute('aria-label');
            el.classList.remove('escalonando');
        };
    }

    return { desde: desde, monedas: monedas, rebote: rebote, escalonar: escalonar };
})();


(function () {

    const paginaActual = document.body.dataset.pagina || '';
    const usuario = (typeof Sesion !== 'undefined' && Sesion.obtener()) || { nombre: 'Visitante' };
    const indiceActual = Math.max(0, PISOS.findIndex(function (p) { return p.id === paginaActual; }));
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const iconoUsuario =
        '<svg width="22" height="22" viewBox="0 0 24 24" fill="none" stroke="currentColor" stroke-width="2" stroke-linecap="round" aria-hidden="true">' +
        '<path d="M20 21v-2a4 4 0 0 0-4-4H8a4 4 0 0 0-4 4v2"></path><circle cx="12" cy="7" r="4"></circle></svg>';

    function escapar(texto) {
        const div = document.createElement('div');
        div.textContent = texto;
        return div.innerHTML;
    }


    // ---------- BARRA SUPERIOR ----------
    const enlaces = PISOS.map(function (p) {
        if (!p.url) {
            return '<li><span class="barra__enlace barra__enlace--cerrado" title="Próximamente">' + p.menu +
                   '<small>Pronto</small></span></li>';
        }
        const actual = p.id === paginaActual ? ' aria-current="page"' : '';
        return '<li><a class="barra__enlace" href="' + p.url + '"' + actual + '>' + p.menu + '</a></li>';
    }).join('');

    const barraHTML =
        '<header class="barra">' +
            '<a class="barra__logo" href="recepcion.html" aria-label="Oniria REM Corporation · ir a la recepción">' +
                '<img src="assets/img/comun/oniria-logo-corto.svg" alt="" width="140" height="50">' +
            '</a>' +
            '<nav class="barra__nav" aria-label="Salas del edificio"><ul>' + enlaces + '</ul></nav>' +
            // Saldo de tokens (js/economia.js); al tocarlo abre la billetera
            (typeof Economia !== 'undefined'
                ? '<button class="saldo" type="button" id="botonSaldo" aria-label="Billetera: ' + Economia.saldo() + ' tokens">' +
                      Economia.moneda(20) + '<span id="saldoCifra">' + Economia.saldo() + '</span></button>'
                : '') +
            '<div class="barra__usuario">' +
                '<button class="boton-icono" type="button" id="botonUsuario" aria-expanded="false" aria-controls="menuUsuario" aria-label="Menú de usuario">' + iconoUsuario + '</button>' +
                '<div class="menu-usuario" id="menuUsuario" hidden>' +
                    '<div class="menu-usuario__cabeza"><span class="menu-usuario__avatar" id="menuAvatar" aria-hidden="true"></span>' +
                        '<div><p>' + (Sesion.esAdmin && Sesion.esAdmin() ? 'Administrador' : 'Visitante registrado') + '</p><strong>' + escapar(usuario.nombre) + '</strong></div></div>' +
                    '<a class="menu-usuario__perfil" href="perfil.html">Mi perfil y avatar <span aria-hidden="true">→</span></a>' +
                    // Solo las cuentas administradoras ven el acceso directo al panel (admin.html revisa el rol de nuevo)
                    (Sesion.esAdmin && Sesion.esAdmin()
                        ? '<a class="menu-usuario__admin" href="admin.html">Panel de administrador <span aria-hidden="true">→</span></a>'
                        : '') +
                    '<label class="menu-usuario__ajuste menu-usuario__ajuste--vidrio" for="ajusteVidrio">Intensidad del vidrio' +
                        '<input type="range" id="ajusteVidrio" min="0" max="1.5" step="0.05" value="1">' +
                    '</label>' +
                    (typeof OniriaLigero !== 'undefined'
                        ? '<label class="menu-usuario__ajuste" for="modoLigero">Modo ligero' +
                              '<select id="modoLigero">' +
                                  '<option value="auto">Automático' + (OniriaLigero.preferencia === 'auto' ? (OniriaLigero.activo ? ' (activo)' : ' (inactivo)') : '') + '</option>' +
                                  '<option value="si">Siempre</option>' +
                                  '<option value="no">Nunca</option>' +
                              '</select>' +
                          '</label>'
                        : '') +
                    '<button class="boton-chico" type="button" data-salir>Salir del edificio</button>' +
                '</div>' +
            '</div>' +
            '<button class="boton-elevador" type="button" id="botonElevador" aria-expanded="false" aria-controls="elevador" aria-label="Abrir el elevador (menú)">' +
                '<span aria-hidden="true">▲</span><span aria-hidden="true">▼</span>' +
            '</button>' +
        '</header>';


    // ---------- ELEVADOR (menú en celular) ----------
    const botonesElevador = PISOS.map(function (p, i) {
        const actual = i === indiceActual ? ' es-actual' : '';
        const contenido = '<span class="elevador__num">' + p.piso + '</span><span class="elevador__nombre">' + p.sala +
                          (p.url ? '' : '<small>Próximamente</small>') + '</span>';
        if (!p.url) return '<span class="elevador__boton es-cerrado" aria-disabled="true">' + contenido + '</span>';
        return '<a class="elevador__boton' + actual + '" href="' + p.url + '" data-indice="' + i + '"' +
               (i === indiceActual ? ' aria-current="page"' : '') + '>' + contenido + '</a>';
    }).join('');

    const elevadorHTML =
        '<div class="elevador" id="elevador" role="dialog" aria-modal="true" aria-label="Elevador: elige un piso" hidden>' +
            '<div class="elevador__cabina">' +
                '<div class="elevador__pantalla" aria-hidden="true">' +
                    '<span class="elevador__flecha">◆</span><span class="elevador__indicador">' + PISOS[indiceActual].piso + '</span>' +
                '</div>' +
                '<p class="elevador__titulo">Elevador Oniria · ¿A qué piso vamos?</p>' +
                '<div class="elevador__botones">' + botonesElevador + '</div>' +
                '<div class="elevador__pie">' +
                    '<button class="elevador__accion" type="button" data-salir>⇤ Salir del edificio</button>' +
                    '<button class="elevador__accion" type="button" data-cerrar-elevador>Cerrar puertas ✕</button>' +
                '</div>' +
            '</div>' +
            '<div class="elevador__puerta elevador__puerta--izq" aria-hidden="true"></div>' +
            '<div class="elevador__puerta elevador__puerta--der" aria-hidden="true"></div>' +
        '</div>';


    // ---------- PIE DE PÁGINA ----------
    const pieHTML =
        '<footer class="pie">' +
            '<p class="pie__frase">' + PIE_FRASE + '</p>' +
            '<p class="pie__derechos">' + PIE_DERECHOS + ' · <a href="terminos.html">Términos y condiciones</a></p>' +
        '</footer>';

    const espacioNav = document.getElementById('navegacion');
    const espacioPie = document.getElementById('pie');
    if (espacioNav) espacioNav.outerHTML = barraHTML + elevadorHTML;
    if (espacioPie) espacioPie.outerHTML = pieHTML;


    // ---------- COMPORTAMIENTO ----------
    // Modo ligero (js/ligero.js): al elegir otra opción se guarda y la página se recarga
    const selectorLigero = document.getElementById('modoLigero');
    if (selectorLigero) {
        selectorLigero.value = OniriaLigero.preferencia;
        selectorLigero.addEventListener('change', function () { OniriaLigero.elegir(selectorLigero.value); });
    }

    const botonUsuario = document.getElementById('botonUsuario');
    const menuUsuario = document.getElementById('menuUsuario');
    const botonElevador = document.getElementById('botonElevador');
    const elevador = document.getElementById('elevador');
    const indicador = elevador.querySelector('.elevador__indicador');
    const flecha = elevador.querySelector('.elevador__flecha');

    // Billetera: el saldo se actualiza solo cuando cambia
    const botonSaldo = document.getElementById('botonSaldo');
    if (botonSaldo) {
        botonSaldo.addEventListener('click', function () { Economia.abrirBilletera(); });
        let saldoAntes = Economia.saldo();
        Economia.alCambiar(function (saldo) {
            const diferencia = saldo - saldoAntes;
            saldoAntes = saldo;
            botonSaldo.setAttribute('aria-label', 'Billetera: ' + saldo + ' tokens');
            if (diferencia > 0 && !reducirMovimiento) {
                // Ganaste: las monedas vuelan al saldo y la cifra cambia cuando llegan
                Movimiento.monedas(diferencia);
                setTimeout(function () { document.getElementById('saldoCifra').textContent = Economia.saldo(); }, 950);
                return;
            }
            document.getElementById('saldoCifra').textContent = saldo;
            botonSaldo.classList.remove('cambio');
            void botonSaldo.offsetWidth;          // reinicia la animación
            botonSaldo.classList.add('cambio');
        });
    }

    // Menú del usuario (con tu avatar en grande y el enlace a tu perfil)
    botonUsuario.addEventListener('click', function () {
        const abierto = menuUsuario.hidden;
        if (abierto && typeof Avatar !== 'undefined') document.getElementById('menuAvatar').innerHTML = Avatar.svg(58);
        menuUsuario.hidden = !abierto;
        botonUsuario.setAttribute('aria-expanded', String(abierto));
    });
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !menuUsuario.hidden) {
            menuUsuario.hidden = true;
            botonUsuario.setAttribute('aria-expanded', 'false');
            botonUsuario.focus();
        }
    });

    // Marcador de la barra: se desliza hacia la sala bajo el mouse
    const lista = document.querySelector('.barra__nav ul');
    if (lista) {
        const marcador = document.createElement('li');
        marcador.className = 'barra__marcador';
        marcador.setAttribute('aria-hidden', 'true');
        lista.prepend(marcador);
        const actualEnlace = lista.querySelector('[aria-current="page"]');
        function poner(el, hover) {
            if (!el) { marcador.style.opacity = '0'; return; }
            const r = el.getBoundingClientRect();
            const base = lista.getBoundingClientRect();
            marcador.style.opacity = '1';
            marcador.style.width = r.width + 'px';
            marcador.style.transform = 'translateX(' + (r.left - base.left) + 'px)';
            marcador.classList.toggle('es-hover', !!hover && el !== actualEnlace);
        }
        // La primera vez aparece sin deslizarse
        marcador.style.transition = 'none';
        poner(actualEnlace);
        requestAnimationFrame(function () { marcador.style.transition = ''; });
        if (document.fonts && document.fonts.ready) document.fonts.ready.then(function () { poner(actualEnlace); });
        lista.addEventListener('pointerover', function (e) {
            const a = e.target.closest('a.barra__enlace');
            if (a) poner(a, true);
        });
        lista.addEventListener('pointerleave', function () { poner(actualEnlace); });
        lista.addEventListener('focusin', function (e) {
            const a = e.target.closest('a.barra__enlace');
            if (a) poner(a, true);
        });
        lista.addEventListener('focusout', function () { poner(actualEnlace); });
        window.addEventListener('resize', function () { poner(actualEnlace); });
    }

    // APERTURA CIRCULAR al salir: el círculo se cierra y luego cambia la página
    document.addEventListener('click', function (e) {
        const a = e.target.closest('a.barra__enlace, a.barra__logo, a.menu-usuario__perfil');
        if (!a || reducirMovimiento || e.defaultPrevented || e.ctrlKey || e.metaKey || e.shiftKey || e.button !== 0) return;
        if (a.getAttribute('aria-current') === 'page') return;
        e.preventDefault();
        document.body.classList.add('saliendo');
        setTimeout(function () { window.location.href = a.href; }, 380);
    });
    window.addEventListener('pageshow', function () { document.body.classList.remove('saliendo'); });

    // Al bajar: la barra se compacta; bajando más se esconde y al subir regresa
    const barra = document.querySelector('.barra');
    let yAntes = window.scrollY, pendienteBarra = false;
    window.addEventListener('scroll', function () {
        if (pendienteBarra) return;
        pendienteBarra = true;
        requestAnimationFrame(function () {
            pendienteBarra = false;
            const y = window.scrollY;
            barra.classList.toggle('barra--compacta', y > 30);
            if (Math.abs(y - yAntes) > 6) {
                const ocultar = y > yAntes && y > 260 && menuUsuario.hidden;
                barra.classList.toggle('barra--oculta', ocultar);
                yAntes = y;
            }
        });
    }, { passive: true });
    barra.addEventListener('focusin', function () { barra.classList.remove('barra--oculta'); });
    document.addEventListener('click', function (e) {
        if (!menuUsuario.hidden && !e.target.closest('.barra__usuario')) {
            menuUsuario.hidden = true;
            botonUsuario.setAttribute('aria-expanded', 'false');
        }
    });

    // Salir
    document.querySelectorAll('[data-salir]').forEach(function (b) {
        b.addEventListener('click', function () { Sesion.cerrar(); });
    });

    // Abrir el elevador: aparece la cabina con las puertas cerradas y luego se abren
    function abrirElevador() {
        elevador.hidden = false;
        botonElevador.setAttribute('aria-expanded', 'true');
        document.body.classList.add('sin-scroll');
        requestAnimationFrame(function () {
            requestAnimationFrame(function () { elevador.classList.add('abierto'); });
        });
        setTimeout(function () {
            const primero = elevador.querySelector('a.elevador__boton:not(.es-actual)') || elevador.querySelector('button');
            if (primero) primero.focus();
        }, 400);
    }

    function cerrarElevador() {
        elevador.classList.remove('abierto');
        botonElevador.setAttribute('aria-expanded', 'false');
        document.body.classList.remove('sin-scroll');
        setTimeout(function () { elevador.hidden = true; }, reducirMovimiento ? 0 : 650);
        botonElevador.focus();
    }

    botonElevador.addEventListener('click', abrirElevador);
    elevador.querySelector('[data-cerrar-elevador]').addEventListener('click', cerrarElevador);
    document.addEventListener('keydown', function (e) {
        if (e.key === 'Escape' && !elevador.hidden) cerrarElevador();
    });

    // Mientras el elevador está abierto, Tab da vueltas dentro de él
    elevador.addEventListener('keydown', function (e) {
        if (e.key !== 'Tab') return;
        const enfocables = elevador.querySelectorAll('a.elevador__boton, button');
        const primero = enfocables[0], ultimo = enfocables[enfocables.length - 1];
        if (e.shiftKey && document.activeElement === primero) { e.preventDefault(); ultimo.focus(); }
        else if (!e.shiftKey && document.activeElement === ultimo) { e.preventDefault(); primero.focus(); }
    });

    // Elegir piso: se ilumina el botón, el indicador cuenta los pisos,
    // se cierran las puertas y llegamos a la sala
    elevador.querySelectorAll('a.elevador__boton').forEach(function (boton) {
        boton.addEventListener('click', function (e) {
            const destino = parseInt(boton.dataset.indice, 10);
            if (destino === indiceActual) { e.preventDefault(); cerrarElevador(); return; }
            if (reducirMovimiento) return; // navega de inmediato

            e.preventDefault();
            boton.classList.add('encendido');
            const paso = destino > indiceActual ? 1 : -1;
            flecha.textContent = paso > 0 ? '▲' : '▼';
            let piso = indiceActual;

            const contador = setInterval(function () {
                piso += paso;
                indicador.textContent = PISOS[piso].piso;
                if (piso === destino) {
                    clearInterval(contador);
                    elevador.classList.remove('abierto');            // se cierran las puertas
                    setTimeout(function () { window.location.href = boton.href; }, 650);
                }
            }, 260);
        });
    });

    // Al volver con el botón "atrás", el elevador aparece cerrado
    window.addEventListener('pageshow', function () {
        elevador.hidden = true;
        elevador.classList.remove('abierto');
        document.body.classList.remove('sin-scroll');
        indicador.textContent = PISOS[indiceActual].piso;
        flecha.textContent = '◆';
        elevador.querySelectorAll('.encendido').forEach(function (b) { b.classList.remove('encendido'); });
    });

})();
