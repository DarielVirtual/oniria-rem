/* =========================================================
   ONIRIA · ECONOMÍA DE TOKENS (simulada)
   ---------------------------------------------------------
   Prototipo: los tokens no tienen valor monetario y los pagos son
   simulados. Se guarda solo en este navegador, por usuario (su correo).

   LOS VALORES DE LA ECONOMÍA ESTÁN AQUÍ (CONFIG). Se ajustan con
   las pruebas con usuarios.

   Funciones para las demás páginas:
     Economia.saldo()                      → número de tokens
     Economia.historial()                  → movimientos, el más nuevo primero
     Economia.desbloqueado(id)             → true / false (siempre true con el pase libre del administrador)
     Economia.desbloquear(id, costo, concepto) → { ok, motivo, faltan }
     Economia.ganar(fuente, cantidad, concepto)→ { ok, motivo }   (fuente: 'ruleta' | 'trivia' | 'logro:<id>')
     Economia.usosHoy(fuente)              → cuántas veces se usó hoy
     Economia.comprar(idPaquete)           → { ok, motivo }
     Economia.abrirBilletera()
     Economia.alCambiar(funcion)           → avisa cada vez que cambia el saldo
   ========================================================= */

const CONFIG_ECONOMIA = {

    // Costo fijo de cada cosa (por capítulo en cómic y novela)
    costos: {
        comic: 50,          // por capítulo (el primero es gratis)
        novela: 40,         // por capítulo (el primero es gratis)
        relato: 30,         // por capítulo (el primero es gratis)
        experiencia: 40,
        animacion: 100,
        ilustracion: 15,
        accesorioComun: 20,
        accesorioRaro: 30
    },

    // Paquetes de tokens (pago simulado en pesos mexicanos)
    paquetes: [
        { id: 'basico', nombre: 'Básico', precio: 50,  tokens: 100 },
        { id: 'medio',  nombre: 'Medio',  precio: 150, tokens: 350 },
        { id: 'grande', nombre: 'Grande', precio: 250, tokens: 650 }
    ],

    // Ruleta diaria (Laboratorio): 1 giro gratis, solo da tokens.
    // Esta tabla se publica tal cual dentro de la app.
    ruleta: [
        { tokens: 5,  probabilidad: 0.35 },
        { tokens: 10, probabilidad: 0.30 },
        { tokens: 15, probabilidad: 0.20 },
        { tokens: 25, probabilidad: 0.12 },
        { tokens: 50, probabilidad: 0.03 }
    ],

    // Trivia (Laboratorio)
    trivia: { preguntasPorDia: 5, tokensPorAcierto: 3 },

    // Topes diarios (se reinician a medianoche, hora del teléfono)
    topes: { ruleta: 1, trivia: 5, juego: 3, videos: 5, compras: 3 },
    // Proyecciones: ganas tokens por ver videos (1 minuto cada uno, máximo 'topes.videos' al día),
    // los gastas apoyando a un canal o desbloqueando los extras exclusivos del estudio.
    proyecciones: { tokensPorVideo: 2, segundos: 60, apoyos: [5, 10, 25], insigniaFan: 30, extra: 20 },
    // Cazasueños: 1 token por cada 'puntosPorToken' puntos, máximo 'maximo' por partida (3 partidas con premio al día)
    juego: { puntosPorToken: 10, maximo: 12 },

    // Bonos de una sola vez
    bonos: { bienvenida: 50, porLogro: 10 }
};


/* ---------- A partir de aquí no hace falta editar ---------- */

const Economia = (function () {

    const C = CONFIG_ECONOMIA;
    const oyentes = [];

    function clave() {
        const u = typeof Sesion !== 'undefined' ? Sesion.obtener() : null;
        return 'oniria-economia:' + ((u && u.correo) || 'invitado');
    }

    function hoy() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function cargar() {
        let e = null;
        try { e = JSON.parse(localStorage.getItem(clave())); } catch (err) { }
        if (!e || typeof e.saldo !== 'number') {
            e = { saldo: 0, historial: [], desbloqueados: {}, diario: { fecha: hoy() }, unaVez: {} };
        }
        if (!e.diario || e.diario.fecha !== hoy()) e.diario = { fecha: hoy() };
        return e;
    }

    let estado = cargar();

    function guardar() {
        try { localStorage.setItem(clave(), JSON.stringify(estado)); } catch (err) { }
        oyentes.forEach(function (f) { try { f(estado.saldo); } catch (err) { } });
    }

    function anotar(tipo, cantidad, concepto) {
        estado.historial.unshift({ fecha: new Date().toISOString(), tipo: tipo, cantidad: cantidad, concepto: concepto });
        if (estado.historial.length > 200) estado.historial.length = 200;
    }

    // Bono de bienvenida (una sola vez por usuario)
    if (!estado.unaVez.bienvenida) {
        estado.unaVez.bienvenida = true;
        estado.saldo += C.bonos.bienvenida;
        anotar('ganancia', C.bonos.bienvenida, 'Bono de bienvenida');
        guardar();
    }

    // Si la persona tiene la página abierta en otra pestaña, nos mantenemos al día
    window.addEventListener('storage', function (ev) {
        if (ev.key === clave()) { estado = cargar(); guardar(); }
    });

    function usosHoy(fuente) {
        if (estado.diario.fecha !== hoy()) estado.diario = { fecha: hoy() };
        return estado.diario[fuente] || 0;
    }

    function ganar(fuente, cantidad, concepto) {
        cantidad = Math.round(cantidad);
        if (!(cantidad > 0)) return { ok: false, motivo: 'cantidad' };

        if (/^logro:/.test(fuente)) {
            if (estado.unaVez[fuente]) return { ok: false, motivo: 'ya-ganado' };
            estado.unaVez[fuente] = true;
        } else if (C.topes[fuente] !== undefined) {
            if (usosHoy(fuente) >= C.topes[fuente]) return { ok: false, motivo: 'tope' };
            estado.diario[fuente] = usosHoy(fuente) + 1;
        }

        estado.saldo += cantidad;
        anotar('ganancia', cantidad, concepto);
        guardar();
        return { ok: true };
    }

    // Gasto que no desbloquea nada (por ejemplo, apoyar a un canal)
    function gastar(cantidad, concepto) {
        cantidad = Math.round(cantidad);
        if (!(cantidad > 0)) return { ok: false, motivo: 'cantidad' };
        if (estado.saldo < cantidad) return { ok: false, motivo: 'saldo', faltan: cantidad - estado.saldo };
        estado.saldo -= cantidad;
        anotar('gasto', -cantidad, concepto);
        guardar();
        return { ok: true };
    }

    function desbloquear(id, costo, concepto) {
        if (estado.paseLibre || estado.desbloqueados[id]) return { ok: true, motivo: 'ya' };
        if (estado.saldo < costo) return { ok: false, motivo: 'saldo', faltan: costo - estado.saldo };
        estado.saldo -= costo;
        estado.desbloqueados[id] = new Date().toISOString();
        anotar('gasto', -costo, concepto);
        guardar();
        return { ok: true };
    }

    function comprar(idPaquete) {
        const p = C.paquetes.find(function (x) { return x.id === idPaquete; });
        if (!p) return { ok: false, motivo: 'paquete' };
        if (usosHoy('compras') >= C.topes.compras) return { ok: false, motivo: 'tope' };
        estado.diario.compras = usosHoy('compras') + 1;
        estado.saldo += p.tokens;
        anotar('compra', p.tokens, 'Paquete ' + p.nombre + ' · $' + p.precio + ' MXN (simulado)');
        guardar();
        return { ok: true, tokens: p.tokens };
    }


    /* ---------- BILLETERA (ventana) ---------- */

    let ventana = null;
    let elementoAnterior = null;

    function moneda(tam) {
        return '<svg class="moneda" width="' + tam + '" height="' + tam + '" viewBox="0 0 24 24" aria-hidden="true">' +
            '<circle cx="12" cy="12" r="11" fill="#e5b84b"/><circle cx="12" cy="12" r="8.2" fill="none" stroke="#11162b" stroke-opacity=".35" stroke-width="1.2"/>' +
            '<path d="M14.6 6.4a6 6 0 1 0 0 11.2 6.8 6.8 0 0 1 0-11.2z" fill="#11162b"/></svg>';
    }

    function fechaCorta(iso) {
        const d = new Date(iso);
        return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short' }) + ' · ' +
               d.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' });
    }

    function escapar(t) {
        const div = document.createElement('div');
        div.textContent = t;
        return div.innerHTML;
    }

    function pintarBilletera() {
        if (!ventana) return;
        const comprasHoy = usosHoy('compras');
        const quedan = Math.max(0, C.topes.compras - comprasHoy);
        const sinRed = navigator.onLine === false;

        ventana.querySelector('.billetera__saldo').innerHTML = moneda(30) + '<span>' + estado.saldo + '</span><small>tokens</small>';

        ventana.querySelector('.billetera__paquetes').innerHTML = C.paquetes.map(function (p) {
            return '<button class="paquete" type="button" data-paquete="' + p.id + '"' + (quedan && !sinRed ? '' : ' disabled') + '>' +
                '<span class="paquete__nombre">' + p.nombre + '</span>' +
                '<span class="paquete__tokens">' + moneda(16) + p.tokens + '</span>' +
                '<span class="paquete__precio">$' + p.precio + ' MXN</span>' +
                '</button>';
        }).join('');

        ventana.querySelector('.billetera__tope').textContent = sinRed
            ? 'Necesitas conexión a internet para comprar tokens.'
            : quedan
                ? 'Puedes hacer ' + quedan + (quedan === 1 ? ' compra más' : ' compras más') + ' hoy.'
                : 'Llegaste al límite de ' + C.topes.compras + ' compras por hoy. Mañana se reinicia.';

        const lista = estado.historial.slice(0, 30);
        ventana.querySelector('.billetera__historial').innerHTML = lista.length
            ? lista.map(function (m) {
                const signo = m.cantidad > 0 ? '+' : '';
                return '<li class="movimiento movimiento--' + m.tipo + '">' +
                    '<span class="movimiento__concepto">' + escapar(m.concepto) + '<small>' + fechaCorta(m.fecha) + '</small></span>' +
                    '<span class="movimiento__cantidad">' + signo + m.cantidad + '</span></li>';
            }).join('')
            : '<li class="movimiento">Aún no hay movimientos.</li>';
    }

    function crearBilletera() {
        ventana = document.createElement('div');
        ventana.className = 'ventana billetera';
        ventana.id = 'billetera';
        ventana.setAttribute('role', 'dialog');
        ventana.setAttribute('aria-modal', 'true');
        ventana.setAttribute('aria-labelledby', 'tituloBilletera');
        ventana.innerHTML =
            '<div class="ventana__panel">' +
                '<button class="ventana__cerrar" type="button" data-cerrar-billetera aria-label="Cerrar">&times;</button>' +
                '<h2 class="ventana__titulo" id="tituloBilletera">Tu billetera</h2>' +
                '<p class="billetera__saldo"></p>' +
                '<h3 class="billetera__subtitulo">Comprar tokens</h3>' +
                '<div class="billetera__paquetes"></div>' +
                '<div class="billetera__confirmar" hidden></div>' +
                '<p class="billetera__tope"></p>' +
                '<p class="aviso">Pago simulado: no se cobra dinero real y los tokens no tienen valor monetario. ' +
                    'También puedes ganar tokens gratis en el Laboratorio (ruleta y trivia).</p>' +
                '<h3 class="billetera__subtitulo">Movimientos</h3>' +
                '<ul class="billetera__historial"></ul>' +
            '</div>';
        document.body.appendChild(ventana);

        const confirmar = ventana.querySelector('.billetera__confirmar');

        ventana.addEventListener('click', function (e) {
            if (e.target === ventana || e.target.closest('[data-cerrar-billetera]')) { cerrarBilletera(); return; }

            const boton = e.target.closest('[data-paquete]');
            if (boton) {
                const p = C.paquetes.find(function (x) { return x.id === boton.dataset.paquete; });
                confirmar.hidden = false;
                confirmar.innerHTML =
                    '<p>Pagar <strong>$' + p.precio + ' MXN</strong> (simulado) y recibir <strong>' + p.tokens + ' tokens</strong>.</p>' +
                    '<div class="billetera__acciones">' +
                        '<button class="boton boton--dorado" type="button" data-pagar="' + p.id + '">Pagar (simulado)</button>' +
                        '<button class="boton-chico" type="button" data-cancelar>Cancelar</button>' +
                    '</div>';
                confirmar.querySelector('[data-pagar]').focus();
                return;
            }

            if (e.target.closest('[data-cancelar]')) { confirmar.hidden = true; confirmar.innerHTML = ''; return; }

            const pagar = e.target.closest('[data-pagar]');
            if (pagar && navigator.onLine === false) { pintarBilletera(); return; }
            if (pagar) {
                pagar.disabled = true;
                pagar.textContent = 'Procesando pago simulado…';
                setTimeout(function () {
                    const r = comprar(pagar.dataset.pagar);
                    confirmar.innerHTML = r.ok
                        ? '<p class="billetera__exito" role="status">Listo: recibiste ' + r.tokens + ' tokens.</p>'
                        : '<p role="status">Llegaste al límite de compras de hoy.</p>';
                    pintarBilletera();
                }, 900);
            }
        });

        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && ventana.classList.contains('abierta')) { e.preventDefault(); cerrarBilletera(); }
        });

        // Si se pierde o vuelve la conexión con la billetera abierta, se actualiza
        window.addEventListener('online', pintarBilletera);
        window.addEventListener('offline', function () {
            const confirmar = ventana.querySelector('.billetera__confirmar');
            confirmar.hidden = true; confirmar.innerHTML = '';
            pintarBilletera();
        });
    }

    function abrirBilletera() {
        if (!ventana) crearBilletera();
        elementoAnterior = document.activeElement;
        const confirmar = ventana.querySelector('.billetera__confirmar');
        confirmar.hidden = true;
        confirmar.innerHTML = '';
        pintarBilletera();
        ventana.classList.add('abierta');
        setTimeout(function () { ventana.querySelector('.ventana__cerrar').focus(); }, 50);
    }

    function cerrarBilletera() {
        ventana.classList.remove('abierta');
        if (elementoAnterior) elementoAnterior.focus();
    }

    return {
        CONFIG: C,
        saldo: function () { return estado.saldo; },
        historial: function () { return estado.historial.slice(); },
        // "Pase libre": lo activa el panel de administrador para demostraciones (todo abierto, sin gastar)
        desbloqueado: function (id) { return !!estado.paseLibre || !!estado.desbloqueados[id]; },
        paseLibre: function () { return !!estado.paseLibre; },
        cuantosDesbloqueados: function () { return Object.keys(estado.desbloqueados).filter(function (k) { return k.indexOf('avatar:') !== 0; }).length; },
        desbloquear: desbloquear,
        gastar: gastar,
        ganar: ganar,
        usosHoy: usosHoy,
        comprar: comprar,
        abrirBilletera: abrirBilletera,
        moneda: moneda,
        alCambiar: function (f) { oyentes.push(f); }
    };

})();
