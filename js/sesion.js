/* =========================================================
   ONIRIA · CUENTAS Y SESIÓN
   ---------------------------------------------------------
   NO NECESITAS EDITAR ESTE ARCHIVO.

   Las cuentas se guardan en la base de datos del navegador
   (IndexedDB, ver js/bd.js) con un CRUD completo:
     Crear      → Sesion.registrar(nombre, correo, extra)
     Leer       → Sesion.iniciar(correo) · Sesion.leerCuenta()
     Actualizar → Sesion.actualizar({ nombre })
     Eliminar   → Sesion.eliminarCuenta()
   Estas cuatro devuelven una promesa y necesitan js/bd.js en la página
   (index.html y perfil.html lo cargan). Sin IndexedDB, usan localStorage.

   Cada cuenta tiene un rol: 'huesped' (todas al registrarse) o
   'admin' (puede abrir el panel de administrador, admin.html).
     Sesion.esAdmin()  → true si la sesión abierta es de un admin
                         (solo para mostrar el enlace; admin.html
                         lo vuelve a revisar en la base de datos)

   La sesión abierta (quién entró) se guarda aparte en localStorage
   para que todas las páginas la lean al instante:
     Sesion.obtener()  → { nombre, correo, rol } o null si nadie ha entrado
     Sesion.exigir()   → si nadie ha entrado, regresa al landing
     Sesion.cerrar()   → sale y regresa al landing

   Es un prototipo: no hay servidor y la contraseña NUNCA se guarda
   ni se envía. Borrar los datos del navegador borra las cuentas.
   ========================================================= */

const Sesion = (function () {

    const CLAVE_SESION = 'oniria-sesion';
    const CLAVE_USUARIOS = 'oniria-usuarios';   // respaldo sin IndexedDB (y cuentas de versiones anteriores)
    const PAGINA_LANDING = 'index.html';
    const ALMACEN = 'usuarios';

    // Lectura y escritura segura (algunos navegadores en modo privado bloquean el almacenamiento)
    function leer(clave, valorPorDefecto) {
        try {
            const texto = localStorage.getItem(clave);
            return texto ? JSON.parse(texto) : valorPorDefecto;
        } catch (error) {
            return valorPorDefecto;
        }
    }

    function escribir(clave, valor) {
        try {
            localStorage.setItem(clave, JSON.stringify(valor));
        } catch (error) {
            /* Si no se puede guardar, la sesión dura solo mientras la página esté abierta */
        }
    }

    function normalizar(correo) { return String(correo || '').trim().toLowerCase(); }
    function hayBD() { return typeof BD !== 'undefined' && BD.disponible; }

    // Lo que se guarda como sesión abierta (solo lo necesario)
    function abrirSesion(usuario) {
        escribir(CLAVE_SESION, { nombre: usuario.nombre, correo: usuario.correo, rol: usuario.rol || 'huesped' });
        return usuario;
    }

    function errorConCodigo(codigo, mensaje) {
        const e = new Error(mensaje);
        e.codigo = codigo;
        return e;
    }


    /* ---------- Acceso a los datos (IndexedDB o localStorage) ---------- */

    // Cuentas creadas antes de usar IndexedDB: se pasan a la base una sola vez
    let migracion = null;
    function migrar() {
        if (!hayBD()) return Promise.resolve();
        if (migracion) return migracion;
        const viejos = leer(CLAVE_USUARIOS, {});
        const lista = Object.keys(viejos).map(function (k) { return viejos[k]; });
        migracion = Promise.all(lista.map(function (u) {
            return BD.leer(ALMACEN, u.correo).then(function (existe) {
                if (!existe) return BD.actualizar(ALMACEN, Object.assign({ creado: new Date().toISOString(), rol: 'huesped' }, u));
            });
        })).then(function () {
            try { localStorage.removeItem(CLAVE_USUARIOS); } catch (e) { }
        }).catch(function () { /* si falla, se intenta la próxima vez */ migracion = null; });
        return migracion;
    }

    function buscar(correo) {
        if (!hayBD()) return Promise.resolve(leer(CLAVE_USUARIOS, {})[correo]);
        return migrar().then(function () { return BD.leer(ALMACEN, correo); });
    }

    function guardarNuevo(usuario) {
        if (!hayBD()) {
            const usuarios = leer(CLAVE_USUARIOS, {});
            if (usuarios[usuario.correo]) return Promise.reject(errorConCodigo('existe', 'Ya existe una cuenta con ese correo.'));
            usuarios[usuario.correo] = usuario;
            escribir(CLAVE_USUARIOS, usuarios);
            return Promise.resolve();
        }
        return migrar().then(function () { return BD.crear(ALMACEN, usuario); }).catch(function (e) {
            if (e && e.name === 'ConstraintError') throw errorConCodigo('existe', 'Ya existe una cuenta con ese correo.');
            throw e;
        });
    }

    function guardarCambios(usuario) {
        if (!hayBD()) {
            const usuarios = leer(CLAVE_USUARIOS, {});
            usuarios[usuario.correo] = usuario;
            escribir(CLAVE_USUARIOS, usuarios);
            return Promise.resolve();
        }
        return BD.actualizar(ALMACEN, usuario);
    }

    function borrar(correo) {
        if (!hayBD()) {
            const usuarios = leer(CLAVE_USUARIOS, {});
            delete usuarios[correo];
            escribir(CLAVE_USUARIOS, usuarios);
            return Promise.resolve();
        }
        return BD.eliminar(ALMACEN, correo);
    }

    // Borra el progreso guardado de una cuenta (tokens, logros, avatar, oniris…)
    function borrarProgreso(correo) {
        try {
            const claves = [];
            for (let i = 0; i < localStorage.length; i++) {
                const k = localStorage.key(i);
                if (k && k.indexOf('oniria-') === 0 && k.slice(-(correo.length + 1)) === ':' + correo) claves.push(k);
            }
            claves.forEach(function (k) { localStorage.removeItem(k); });
        } catch (e) { }
    }


    return {

        // CREAR: registra una cuenta nueva y abre la sesión
        // extra (opcional): por ejemplo { terminos: 'versión aceptada', aceptados: 'fecha' }
        registrar: function (nombre, correo, extra) {
            const ahora = new Date().toISOString();
            const usuario = Object.assign({
                correo: normalizar(correo),
                nombre: String(nombre || '').trim(),
                creado: ahora,
                actualizado: ahora
            }, extra || {}, { rol: 'huesped' });   // toda cuenta nueva empieza como huésped
            return guardarNuevo(usuario).then(function () { return abrirSesion(usuario); });
        },

        // LEER: inicia sesión con una cuenta que ya existe
        iniciar: function (correo) {
            correo = normalizar(correo);
            return buscar(correo).then(function (usuario) {
                if (!usuario) throw errorConCodigo('no-existe', 'No encontramos una cuenta con ese correo.');
                return abrirSesion(usuario);
            });
        },

        // LEER: la cuenta completa de quien tiene la sesión abierta
        leerCuenta: function () {
            const s = this.obtener();
            return s ? buscar(s.correo) : Promise.resolve(undefined);
        },

        // ACTUALIZAR: cambia el nombre de la cuenta abierta
        actualizar: function (cambios) {
            const s = this.obtener();
            if (!s) return Promise.reject(errorConCodigo('sin-sesion', 'No hay una sesión abierta.'));
            return buscar(s.correo).then(function (usuario) {
                usuario = Object.assign(usuario || { correo: s.correo, creado: new Date().toISOString() }, {
                    nombre: String(cambios.nombre || '').trim() || s.nombre,
                    actualizado: new Date().toISOString()
                });
                return guardarCambios(usuario).then(function () { return abrirSesion(usuario); });
            });
        },

        // ELIMINAR: borra la cuenta abierta y todo su progreso, y sale
        eliminarCuenta: function () {
            const s = this.obtener();
            if (!s) return Promise.resolve();
            return borrar(s.correo).then(function () {
                borrarProgreso(s.correo);
                try { localStorage.removeItem(CLAVE_SESION); } catch (e) { }
            });
        },

        obtener: function () {
            return leer(CLAVE_SESION, null);
        },

        // Solo para la interfaz (mostrar u ocultar el enlace al panel)
        esAdmin: function () {
            const s = this.obtener();
            return !!(s && s.rol === 'admin');
        },

        // Vuelve a escribir la sesión abierta con los datos de la base (por ejemplo, si cambió su rol)
        refrescar: function () {
            return this.leerCuenta().then(function (usuario) {
                if (usuario) abrirSesion(usuario);
                return usuario;
            });
        },

        exigir: function () {
            const usuario = this.obtener();
            if (!usuario) window.location.replace(PAGINA_LANDING);
            return usuario;
        },

        cerrar: function () {
            try { localStorage.removeItem(CLAVE_SESION); } catch (error) { }
            window.location.href = PAGINA_LANDING;
        }
    };

})();
