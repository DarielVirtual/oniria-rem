/* =========================================================
   ONIRIA · PANEL DE ADMINISTRADOR (admin.html)
   ---------------------------------------------------------
   LO ÚNICO QUE PODRÍAS EDITAR es PIN_HUELLA, la huella (SHA-256)
   del PIN de administrador. El PIN de fábrica es: oniria2026
   Para cambiarlo: abre admin.html, abre la consola (F12) y escribe
       await OniriaAdmin.huella('tu-nuevo-pin')
   Copia el resultado aquí abajo. El PIN nunca se guarda tal cual.

   Qué hace el panel (todo en ESTE navegador, sin servidor):
   1. ACCESO: con el PIN, la cuenta abierta recibe rol 'admin'
      en IndexedDB (almacén "usuarios").
   2. CUENTAS: CRUD completo sobre todas las cuentas:
        Create → crear cuenta de prueba       (BD.crear)
        Read   → lista, búsqueda, filtro por rol (BD.leerTodos / BD.buscar con el índice "rol")
        Update → cambiar nombre y rol         (BD.actualizar)
        Delete → eliminar cuenta y progreso   (BD.eliminar)
   3. HERRAMIENTAS DE DEMOSTRACIÓN sobre el progreso de cada cuenta
      (localStorage, claves "oniria-…:correo"): dar o quitar tokens,
      pase libre (todo desbloqueado), reiniciar logros, oniris o todo.
   4. LA APP: versión del service worker y su caché, buscar
      actualización, reinstalar (borra la caché y el service worker).
   5. BITÁCORA: cada acción se guarda en el almacén "bitacora".

   Es una simulación: sin servidor, quien sepa usar las herramientas
   del navegador puede cambiar sus propios datos. En producción los
   permisos se validarían en un servidor.
   ========================================================= */

const PIN_HUELLA = '4a5143d884c5793fe2bcc2b95d572f885fc7b2819cf85b67e973956d8d50aca9';


/* ---------- A partir de aquí no hace falta editar ---------- */

const OniriaAdmin = (function () {

    const $ = function (id) { return document.getElementById(id); };
    const sesion = Sesion.obtener();
    if (!sesion) return {};

    const ROLES = { huesped: 'Huésped', admin: 'Administrador' };
    let cuentas = [];          // lo último que se leyó de la base
    let abierta = null;        // correo de la cuenta desplegada

    function escapar(t) { const d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }
    function fecha(iso, conHora) {
        if (!iso) return '—';
        const d = new Date(iso);
        if (isNaN(d)) return '—';
        return d.toLocaleDateString('es-MX', { day: 'numeric', month: 'short', year: 'numeric' }) +
            (conHora ? ' · ' + d.toLocaleTimeString('es-MX', { hour: '2-digit', minute: '2-digit' }) : '');
    }
    function mensaje(id, texto, error) {
        const el = $(id);
        if (!el) return;
        el.textContent = texto;
        el.classList.toggle('es-error', !!error);
    }

    // Huella SHA-256 de un texto (para el PIN). Necesita https o localhost.
    async function huella(texto) {
        const datos = new TextEncoder().encode('oniria:' + texto);
        const hash = await crypto.subtle.digest('SHA-256', datos);
        return Array.from(new Uint8Array(hash)).map(function (b) { return b.toString(16).padStart(2, '0'); }).join('');
    }


    /* =====================================================
       BITÁCORA (almacén "bitacora")
       ===================================================== */

    function anotar(accion, detalle) {
        return BD.crear('bitacora', { fecha: new Date().toISOString(), admin: sesion.correo, accion: accion, detalle: detalle || '' })
            .catch(function () { /* la bitácora nunca detiene una acción */ });
    }

    async function pintarBitacora() {
        const lista = $('listaBitacora');
        let entradas = [];
        try { entradas = await BD.leerTodos('bitacora'); } catch (e) { }
        entradas.sort(function (a, b) { return b.id - a.id; });
        if (!entradas.length) { lista.innerHTML = '<li class="admin-vacio">Todavía no hay acciones registradas.</li>'; return; }
        lista.innerHTML = entradas.slice(0, 40).map(function (e) {
            return '<li><div><strong>' + escapar(e.accion) + '</strong>' +
                (e.detalle ? '<span>' + escapar(e.detalle) + '</span>' : '') +
                '<span class="admin-quien">' + escapar(e.admin) + ' · ' + fecha(e.fecha, true) + '</span></div></li>';
        }).join('');
    }


    /* =====================================================
       PROGRESO DE CADA CUENTA (localStorage)
       Las mismas claves que usan economia.js, logros.js y oniris.js
       ===================================================== */

    function leerLS(clave, base) { try { const t = localStorage.getItem(clave); return t ? JSON.parse(t) : base; } catch (e) { return base; } }
    function guardarLS(clave, valor) { try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { } }

    function hoy() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function economiaDe(correo) {
        const e = leerLS('oniria-economia:' + correo, null);
        if (e && typeof e.saldo === 'number') return e;
        return { saldo: 0, historial: [], desbloqueados: {}, diario: { fecha: hoy() }, unaVez: {} };
    }

    function progresoDe(correo) {
        const e = leerLS('oniria-economia:' + correo, null) || {};
        const l = leerLS('oniria-logros:' + correo, {}) || {};
        const o = leerLS('oniria-oniris:' + correo, {}) || {};
        return {
            tokens: typeof e.saldo === 'number' ? e.saldo : 0,
            piezas: Object.keys(e.desbloqueados || {}).filter(function (k) { return k.indexOf('avatar:') !== 0; }).length,
            paseLibre: !!e.paseLibre,
            logros: Object.keys(l.obtenidos || {}).length,
            oniris: Object.keys(o).filter(function (k) { return o[k]; }).length
        };
    }

    function ajustarTokens(correo, cantidad, ponerEnCero) {
        const e = economiaDe(correo);
        const antes = e.saldo;
        e.saldo = ponerEnCero ? 0 : Math.max(0, e.saldo + cantidad);
        const cambio = e.saldo - antes;
        e.historial = e.historial || [];
        e.historial.unshift({ fecha: new Date().toISOString(), tipo: cambio >= 0 ? 'ganancia' : 'gasto', cantidad: cambio, concepto: 'Ajuste del administrador' });
        if (e.historial.length > 200) e.historial.length = 200;
        guardarLS('oniria-economia:' + correo, e);
        return cambio;
    }

    function cambiarPaseLibre(correo) {
        const e = economiaDe(correo);
        e.paseLibre = !e.paseLibre;
        guardarLS('oniria-economia:' + correo, e);
        return e.paseLibre;
    }

    function reiniciarLogros(correo) {
        try { localStorage.removeItem('oniria-logros:' + correo); } catch (err) { }
        // Para que los logros vuelvan a dar su bono de tokens
        const e = leerLS('oniria-economia:' + correo, null);
        if (e && e.unaVez) {
            Object.keys(e.unaVez).forEach(function (k) { if (k.indexOf('logro:') === 0) delete e.unaVez[k]; });
            guardarLS('oniria-economia:' + correo, e);
        }
    }

    function reiniciarOniris(correo) {
        try { localStorage.removeItem('oniria-oniris:' + correo); } catch (err) { }
    }

    // Todas las claves "oniria-…:correo" (tokens, logros, avatar, oniris, trivia, videos…)
    function borrarProgreso(correo) {
        try {
            const claves = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && k.indexOf('oniria-') === 0 && k.slice(-(correo.length + 1)) === ':' + correo) claves.push(k);
            }
            claves.forEach(function (k) { localStorage.removeItem(k); });
        } catch (err) { }
    }


    /* =====================================================
       CUENTAS (IndexedDB, almacén "usuarios")
       ===================================================== */

    // Read: todas, o solo las de un rol usando el índice "rol"
    async function leerCuentas() {
        const rol = $('filtroRol').value;
        const lista = rol ? await BD.buscar('usuarios', 'rol', rol) : await BD.leerTodos('usuarios');
        lista.forEach(function (c) { if (!c.rol) c.rol = 'huesped'; });
        lista.sort(function (a, b) { return String(b.creado || '').localeCompare(String(a.creado || '')); });
        return lista;
    }

    async function pintarCifras() {
        const todas = await BD.leerTodos('usuarios');
        $('cifraCuentas').textContent = todas.length;
        $('cifraAdmins').textContent = todas.filter(function (c) { return c.rol === 'admin'; }).length;
        $('cifraBD').textContent = 'v' + BD.VERSION;
        $('adminCifras').hidden = false;
    }

    function tarjetaCuenta(c) {
        const p = progresoDe(c.correo);
        const yo = c.correo === sesion.correo;
        const id = 'cta-' + btoa(unescape(encodeURIComponent(c.correo))).replace(/[^a-z0-9]/gi, '');
        return '<details class="admin-cuenta' + (c.rol === 'admin' ? ' es-admin' : '') + '" data-correo="' + escapar(c.correo) + '"' + (abierta === c.correo ? ' open' : '') + '>' +
            '<summary>' +
                '<span class="admin-cuenta__nombre">' + escapar(c.nombre || '(sin nombre)') + (yo ? ' <em>(tú)</em>' : '') + '</span>' +
                '<span class="admin-cuenta__correo">' + escapar(c.correo) + '</span>' +
                '<span class="admin-insignia admin-insignia--' + c.rol + '">' + ROLES[c.rol] + '</span>' +
                '<span class="admin-cuenta__tokens">' + p.tokens + ' tokens</span>' +
            '</summary>' +
            '<div class="admin-cuenta__cuerpo">' +
                '<dl class="cuenta__datos admin-datos">' +
                    '<div><dt>Miembro desde</dt><dd>' + fecha(c.creado) + '</dd></div>' +
                    '<div><dt>Última edición</dt><dd>' + fecha(c.actualizado) + '</dd></div>' +
                    '<div><dt>Logros</dt><dd>' + p.logros + '</dd></div>' +
                    '<div><dt>Oniris</dt><dd>' + p.oniris + '</dd></div>' +
                    '<div><dt>Piezas desbloqueadas</dt><dd>' + (p.paseLibre ? 'Todas (pase libre)' : p.piezas) + '</dd></div>' +
                    '<div><dt>Términos</dt><dd>' + escapar(c.terminos || '—') + '</dd></div>' +
                '</dl>' +

                '<form class="admin-form admin-form--editar" data-accion="editar">' +
                    '<label class="admin-campo" for="' + id + '-nombre">Nombre o apodo' +
                        '<input type="text" id="' + id + '-nombre" name="nombre" required maxlength="30" value="' + escapar(c.nombre || '') + '">' +
                    '</label>' +
                    '<label class="admin-campo" for="' + id + '-rol">Rol' +
                        '<select id="' + id + '-rol" name="rol">' +
                            '<option value="huesped"' + (c.rol === 'huesped' ? ' selected' : '') + '>Huésped</option>' +
                            '<option value="admin"' + (c.rol === 'admin' ? ' selected' : '') + '>Administrador</option>' +
                        '</select>' +
                    '</label>' +
                    '<button class="boton boton--dorado" type="submit">Guardar cambios</button>' +
                '</form>' +

                '<p class="admin-subtitulo">Herramientas de demostración</p>' +
                '<div class="admin-botones">' +
                    '<button class="boton-chico" type="button" data-accion="tokens" data-cantidad="50">+50 tokens</button>' +
                    '<button class="boton-chico" type="button" data-accion="tokens" data-cantidad="200">+200 tokens</button>' +
                    '<button class="boton-chico" type="button" data-accion="tokens-cero" data-confirmar="¿Seguro? Toca otra vez">Dejar en 0 tokens</button>' +
                    '<button class="boton-chico' + (p.paseLibre ? ' es-activo' : '') + '" type="button" data-accion="pase" aria-pressed="' + p.paseLibre + '">' +
                        (p.paseLibre ? 'Quitar pase libre' : 'Dar pase libre (todo desbloqueado)') + '</button>' +
                    '<button class="boton-chico" type="button" data-accion="logros" data-confirmar="¿Seguro? Toca otra vez">Reiniciar logros</button>' +
                    '<button class="boton-chico" type="button" data-accion="oniris" data-confirmar="¿Seguro? Toca otra vez">Reiniciar oniris</button>' +
                    '<button class="boton-chico admin-peligro" type="button" data-accion="progreso" data-confirmar="¿Seguro? Toca otra vez">Borrar todo su progreso</button>' +
                    (yo ? '' : '<button class="boton-chico admin-peligro" type="button" data-accion="eliminar" data-confirmar="¿Eliminar la cuenta? Toca otra vez">Eliminar cuenta</button>') +
                '</div>' +
                (yo ? '<p class="lab-panel__nota">Tu propia cuenta se elimina desde Mi perfil.</p>' : '') +
                '<p class="cuenta__mensaje" role="status" data-mensaje></p>' +
            '</div>' +
        '</details>';
    }

    async function pintarCuentas() {
        cuentas = await leerCuentas();
        const texto = $('filtroTexto').value.trim().toLowerCase();
        const visibles = cuentas.filter(function (c) {
            return !texto || String(c.nombre || '').toLowerCase().indexOf(texto) !== -1 || c.correo.indexOf(texto) !== -1;
        });
        $('cuentaCuentas').textContent = visibles.length + (visibles.length === 1 ? ' cuenta' : ' cuentas');
        $('listaCuentas').innerHTML = visibles.length
            ? visibles.map(tarjetaCuenta).join('')
            : '<p class="admin-vacio">No hay cuentas con ese filtro.</p>';
    }

    async function refrescarTodo() {
        await Promise.all([pintarCuentas(), pintarCifras(), pintarBitacora()]);
    }

    // Mensaje dentro de la tarjeta de una cuenta (sobrevive al repintado)
    function avisarEnCuenta(correo, texto, error) {
        const tarjeta = document.querySelector('.admin-cuenta[data-correo="' + CSS.escape(correo) + '"]');
        const el = tarjeta && tarjeta.querySelector('[data-mensaje]');
        if (el) { el.textContent = texto; el.classList.toggle('es-error', !!error); }
    }

    // Si el administrador cambia su propia cuenta, la sesión abierta se actualiza
    async function siSoyYo(correo) {
        if (correo !== sesion.correo) return;
        const yo = await Sesion.refrescar();
        if (yo && yo.rol !== 'admin') location.reload();
    }

    async function accionCuenta(correo, accion, boton, form) {
        const c = cuentas.find(function (x) { return x.correo === correo; });
        if (!c) return;
        abierta = correo;
        let aviso = '';
        try {
            if (accion === 'editar') {
                const nombre = form.nombre.value.trim();
                const rol = form.rol.value === 'admin' ? 'admin' : 'huesped';
                if (!nombre) { avisarEnCuenta(correo, 'Escribe un nombre.', true); return; }
                const cambios = [];
                if (nombre !== c.nombre) cambios.push('nombre: "' + c.nombre + '" → "' + nombre + '"');
                if (rol !== c.rol) cambios.push('rol: ' + ROLES[c.rol] + ' → ' + ROLES[rol]);
                if (!cambios.length) { avisarEnCuenta(correo, 'No hay cambios que guardar.'); return; }
                await BD.actualizar('usuarios', Object.assign({}, c, { nombre: nombre, rol: rol, actualizado: new Date().toISOString() }));
                await anotar('Cuenta editada', correo + ' · ' + cambios.join(', '));
                aviso = 'Cambios guardados.';
                await siSoyYo(correo);
            } else if (accion === 'tokens') {
                const n = ajustarTokens(correo, Number(boton.dataset.cantidad), false);
                await anotar('Tokens', correo + ' · +' + n);
                aviso = 'Se agregaron ' + n + ' tokens.';
            } else if (accion === 'tokens-cero') {
                ajustarTokens(correo, 0, true);
                await anotar('Tokens', correo + ' · saldo en 0');
                aviso = 'Saldo en 0.';
            } else if (accion === 'pase') {
                const activo = cambiarPaseLibre(correo);
                await anotar('Pase libre', correo + ' · ' + (activo ? 'activado' : 'desactivado'));
                aviso = activo ? 'Pase libre activado: todo está desbloqueado para esta cuenta.' : 'Pase libre desactivado.';
            } else if (accion === 'logros') {
                reiniciarLogros(correo);
                await anotar('Logros reiniciados', correo);
                aviso = 'Logros reiniciados.';
            } else if (accion === 'oniris') {
                reiniciarOniris(correo);
                await anotar('Oniris reiniciados', correo);
                aviso = 'Oniris reiniciados.';
            } else if (accion === 'progreso') {
                borrarProgreso(correo);
                await anotar('Progreso borrado', correo);
                aviso = 'Se borró todo su progreso.';
            } else if (accion === 'eliminar') {
                if (correo === sesion.correo) return;
                await BD.eliminar('usuarios', correo);
                borrarProgreso(correo);
                await anotar('Cuenta eliminada', correo + ' (' + c.nombre + ')');
                abierta = null;
                mensaje('mensajeNueva', '');
            }
            await refrescarTodo();
            if (aviso) avisarEnCuenta(correo, aviso);
        } catch (e) {
            avisarEnCuenta(correo, 'No se pudo completar: ' + (e && e.message ? e.message : 'error desconocido'), true);
        }
    }

    // Create: cuenta de prueba
    async function crearCuenta(ev) {
        ev.preventDefault();
        const correo = $('nuevaCorreo').value.trim().toLowerCase();
        const nombre = $('nuevaNombre').value.trim();
        const rol = $('nuevaRol').value === 'admin' ? 'admin' : 'huesped';
        const ahora = new Date().toISOString();
        try {
            await BD.crear('usuarios', { correo: correo, nombre: nombre, rol: rol, creado: ahora, actualizado: ahora, terminos: 'Creada por el administrador' });
            await anotar('Cuenta creada', correo + ' · ' + ROLES[rol]);
            $('formNueva').reset();
            mensaje('mensajeNueva', 'Cuenta creada: ' + correo + '.');
            abierta = correo;
            await refrescarTodo();
        } catch (e) {
            mensaje('mensajeNueva', e && e.name === 'ConstraintError' ? 'Ya existe una cuenta con ese correo.' : 'No se pudo crear la cuenta.', true);
        }
    }


    /* =====================================================
       LA APP: service worker, caché y respaldo
       ===================================================== */

    async function pintarApp() {
        let sw = 'No disponible en este navegador';
        let cache = '—';
        try {
            if ('serviceWorker' in navigator) {
                const reg = await navigator.serviceWorker.getRegistration();
                sw = reg && reg.active ? 'Activo' + (reg.waiting ? ' (hay una versión nueva esperando)' : '') : 'Sin registrar (se registra al cargar la página)';
            }
            if ('caches' in window) {
                const nombres = (await caches.keys()).filter(function (n) { return n.indexOf('oniria-') === 0; });
                if (nombres.length) {
                    const archivos = await (await caches.open(nombres[0])).keys();
                    cache = nombres[0] + ' · ' + archivos.length + ' archivos';
                    $('cifraVersion').textContent = nombres[0].replace('oniria-', '');
                } else cache = 'Vacía';
            }
        } catch (e) { }
        $('appSW').textContent = sw;
        $('appCache').textContent = cache;
        $('appBD').textContent = 'IndexedDB "oniria" · versión ' + BD.VERSION + ' · almacenes: usuarios, bitacora';
        $('appLigero').textContent = typeof OniriaLigero === 'undefined' ? '—'
            : (OniriaLigero.activo ? 'Activo' : 'Inactivo') + ' (' + ({ auto: 'automático', si: 'siempre', no: 'nunca' })[OniriaLigero.preferencia] + ')';
    }

    async function buscarActualizacion() {
        mensaje('mensajeApp', 'Buscando…');
        try {
            const reg = await navigator.serviceWorker.getRegistration();
            if (!reg) { mensaje('mensajeApp', 'No hay service worker registrado.', true); return; }
            const antes = (await caches.keys()).join();
            await reg.update();
            await anotar('Buscar actualización', '');
            // El service worker nuevo se instala y se activa solo (skipWaiting); damos un momento
            setTimeout(async function () {
                const despues = (await caches.keys()).join();
                mensaje('mensajeApp', despues !== antes ? 'Se instaló una versión nueva. Recarga la página para usarla.' : 'Ya tienes la versión más reciente.');
                pintarApp();
            }, 2500);
        } catch (e) {
            mensaje('mensajeApp', 'No se pudo buscar (¿sin conexión?).', true);
        }
    }

    async function reinstalar() {
        mensaje('mensajeApp', 'Reinstalando…');
        try {
            await anotar('Reinstalar la app', 'caché y service worker borrados');
            const regs = 'serviceWorker' in navigator ? await navigator.serviceWorker.getRegistrations() : [];
            await Promise.all(regs.map(function (r) { return r.unregister(); }));
            const nombres = 'caches' in window ? await caches.keys() : [];
            await Promise.all(nombres.map(function (n) { return caches.delete(n); }));
            // Al recargar, js/registrar-sw.js registra el service worker y vuelve a guardar todo
            location.reload();
        } catch (e) {
            mensaje('mensajeApp', 'No se pudo reinstalar.', true);
        }
    }

    async function descargarRespaldo() {
        const todas = await BD.leerTodos('usuarios');
        const datos = todas.map(function (c) { return Object.assign({}, c, { progreso: progresoDe(c.correo) }); });
        const archivo = new Blob([JSON.stringify({ exportado: new Date().toISOString(), cuentas: datos }, null, 2)], { type: 'application/json' });
        const a = document.createElement('a');
        a.href = URL.createObjectURL(archivo);
        a.download = 'oniria-cuentas-' + hoy() + '.json';
        document.body.appendChild(a);
        a.click();
        a.remove();
        setTimeout(function () { URL.revokeObjectURL(a.href); }, 1000);
        await anotar('Respaldo descargado', todas.length + ' cuentas');
        pintarBitacora();
    }


    /* =====================================================
       CONFIRMAR: los botones con data-confirmar piden un segundo toque
       ===================================================== */

    function confirmar(boton) {
        if (!boton.dataset.confirmar) return true;
        if (boton.dataset.armado === '1') {
            boton.dataset.armado = '';
            boton.textContent = boton.dataset.original;
            return true;
        }
        boton.dataset.original = boton.textContent;
        boton.dataset.armado = '1';
        boton.textContent = boton.dataset.confirmar;
        clearTimeout(boton._espera);
        boton._espera = setTimeout(function () {
            if (boton.dataset.armado === '1') { boton.dataset.armado = ''; boton.textContent = boton.dataset.original; }
        }, 4000);
        return false;
    }


    /* =====================================================
       ACCESO CON PIN
       ===================================================== */

    const CLAVE_INTENTOS = 'oniria-admin-intentos';

    async function entrar(ev) {
        ev.preventDefault();
        const intentos = leerLS(CLAVE_INTENTOS, { n: 0, hasta: 0 });
        if (Date.now() < intentos.hasta) {
            mensaje('mensajeAcceso', 'Demasiados intentos. Espera ' + Math.ceil((intentos.hasta - Date.now()) / 1000) + ' segundos.', true);
            return;
        }
        if (!(window.crypto && crypto.subtle)) {
            mensaje('mensajeAcceso', 'El acceso necesita una conexión segura (https).', true);
            return;
        }
        const ok = (await huella($('pinAcceso').value)) === PIN_HUELLA;
        if (!ok) {
            intentos.n += 1;
            if (intentos.n >= 5) { intentos.n = 0; intentos.hasta = Date.now() + 30000; }
            guardarLS(CLAVE_INTENTOS, intentos);
            mensaje('mensajeAcceso', 'PIN incorrecto.', true);
            $('pinAcceso').select();
            return;
        }
        try { localStorage.removeItem(CLAVE_INTENTOS); } catch (e) { }
        // Update: la cuenta abierta recibe el rol de administrador
        const cuenta = await BD.leer('usuarios', sesion.correo);
        if (!cuenta) { mensaje('mensajeAcceso', 'Tu cuenta no está en la base de datos de este navegador. Regístrate de nuevo.', true); return; }
        await BD.actualizar('usuarios', Object.assign({}, cuenta, { rol: 'admin', actualizado: new Date().toISOString() }));
        await Sesion.refrescar();
        await anotar('Acceso concedido', sesion.correo + ' ahora es administrador');
        location.reload();
    }


    /* =====================================================
       ARRANQUE: el rol se revisa en la base de datos, no en la sesión
       ===================================================== */

    async function iniciar() {
        if (!BD.disponible) { $('panelSinBD').hidden = false; $('adminQuien').textContent = 'Sin base de datos'; return; }
        let cuenta = null;
        try { cuenta = await BD.leer('usuarios', sesion.correo); } catch (e) { }
        // La sesión guarda una copia del rol para la interfaz: si no coincide, se corrige
        if (cuenta && (cuenta.rol || 'huesped') !== (sesion.rol || 'huesped')) await Sesion.refrescar();

        if (!cuenta || cuenta.rol !== 'admin') {
            $('adminQuien').textContent = 'Tu cuenta es de huésped';
            $('panelAcceso').hidden = false;
            $('formAcceso').addEventListener('submit', entrar);
            return;
        }

        $('adminQuien').textContent = 'Administrando como ' + cuenta.nombre + ' · ' + cuenta.correo;
        $('panelAdmin').hidden = false;

        $('filtroTexto').addEventListener('input', pintarCuentas);
        $('filtroRol').addEventListener('change', pintarCuentas);
        $('formNueva').addEventListener('submit', crearCuenta);

        $('listaCuentas').addEventListener('submit', function (ev) {
            const form = ev.target.closest('form[data-accion]');
            if (!form) return;
            ev.preventDefault();
            accionCuenta(form.closest('.admin-cuenta').dataset.correo, 'editar', null, form);
        });
        $('listaCuentas').addEventListener('click', function (ev) {
            const boton = ev.target.closest('button[data-accion]');
            if (!boton || !confirmar(boton)) return;
            accionCuenta(boton.closest('.admin-cuenta').dataset.correo, boton.dataset.accion, boton, null);
        });
        $('listaCuentas').addEventListener('toggle', function (ev) {
            if (ev.target.open) abierta = ev.target.dataset.correo;
            else if (abierta === ev.target.dataset.correo) abierta = null;
        }, true);

        $('buscarActualizacion').addEventListener('click', buscarActualizacion);
        $('reinstalarApp').addEventListener('click', function () { if (confirmar(this)) reinstalar(); });
        $('descargarRespaldo').addEventListener('click', descargarRespaldo);
        $('vaciarBitacora').addEventListener('click', async function () {
            if (!confirmar(this)) return;
            await BD.vaciar('bitacora');
            await anotar('Bitácora vaciada', '');
            pintarBitacora();
        });
        $('dejarAdmin').addEventListener('click', async function () {
            if (!confirmar(this)) return;
            const yo = await BD.leer('usuarios', sesion.correo);
            await BD.actualizar('usuarios', Object.assign({}, yo, { rol: 'huesped', actualizado: new Date().toISOString() }));
            await anotar('Dejó de ser administrador', sesion.correo);
            await Sesion.refrescar();
            location.reload();
        });

        await refrescarTodo();
        pintarApp();
        // En la primera visita el service worker se instala unos segundos después: se actualiza el dato
        if ('serviceWorker' in navigator) {
            navigator.serviceWorker.ready.then(function () { setTimeout(pintarApp, 1500); });
        }
    }

    iniciar();

    return { huella: huella };

})();
