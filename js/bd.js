/* =========================================================
   ONIRIA · BASE DE DATOS LOCAL (IndexedDB)
   ---------------------------------------------------------
   Base de datos del navegador para las cuentas de Oniria.
   Funciona sin servidor y sin internet (también en la PWA instalada).

   Base:    "oniria" (versión 2)
   Almacén: "usuarios"  · clave: correo
            { correo, nombre, rol, creado, actualizado, terminos, aceptados }
            rol: 'huesped' (todos) o 'admin' (panel de administrador)
            índices: "nombre" y "rol" (por ejemplo, todas las cuentas admin)
   Almacén: "bitacora"  · clave: id automático
            { id, fecha, admin, accion, detalle }
            lo que hace cada administrador (admin.html)
            índice: "fecha"

   CRUD (todas devuelven una promesa):
     BD.crear(almacen, registro)      → Create: agrega; falla si la clave ya existe
     BD.leer(almacen, clave)          → Read: un registro (o undefined)
     BD.leerTodos(almacen)            → Read: todos los registros
     BD.buscar(almacen, indice, valor)→ Read: los registros con ese valor en un índice
     BD.actualizar(almacen, registro) → Update: guarda los cambios (crea si no existe)
     BD.eliminar(almacen, clave)      → Delete: borra el registro
     BD.vaciar(almacen)               → Delete: borra todos los registros

   BD.disponible → false si el navegador no permite IndexedDB
   (por ejemplo, algunos modos privados). En ese caso js/sesion.js
   usa localStorage como respaldo.

   Para cambiar la estructura: súbele uno a VERSION y agrega el
   cambio en alActualizar(). Los datos que ya existían se conservan.
   Historial: v1 = usuarios · v2 = rol en usuarios + bitácora.
   ========================================================= */

const BD = (function () {

    const NOMBRE = 'oniria';
    const VERSION = 2;
    const disponible = typeof indexedDB !== 'undefined';
    let conexion = null;

    // Estructura de la base. Se ejecuta al crearla (oldVersion 0) o al subir VERSION,
    // dentro de una transacción especial que puede crear almacenes e índices.
    function alActualizar(evento) {
        const bd = evento.target.result;
        const transaccion = evento.target.transaction;
        const anterior = evento.oldVersion;

        // v1: cuentas
        let usuarios;
        if (!bd.objectStoreNames.contains('usuarios')) {
            usuarios = bd.createObjectStore('usuarios', { keyPath: 'correo' });
            usuarios.createIndex('nombre', 'nombre', { unique: false });
        } else {
            usuarios = transaccion.objectStore('usuarios');
        }

        // v2: rol de cada cuenta + bitácora del administrador
        if (!usuarios.indexNames.contains('rol')) usuarios.createIndex('rol', 'rol', { unique: false });
        if (!bd.objectStoreNames.contains('bitacora')) {
            const bitacora = bd.createObjectStore('bitacora', { keyPath: 'id', autoIncrement: true });
            bitacora.createIndex('fecha', 'fecha', { unique: false });
        }

        // Migración v1 → v2: las cuentas que ya existían reciben el rol de huésped
        if (anterior > 0 && anterior < 2) {
            usuarios.openCursor().onsuccess = function (e) {
                const cursor = e.target.result;
                if (!cursor) return;
                if (!cursor.value.rol) cursor.update(Object.assign({}, cursor.value, { rol: 'huesped' }));
                cursor.continue();
            };
        }
    }

    function abrir() {
        if (!disponible) return Promise.reject(new Error('IndexedDB no está disponible'));
        if (conexion) return conexion;
        conexion = new Promise(function (resolver, rechazar) {
            const peticion = indexedDB.open(NOMBRE, VERSION);
            peticion.onupgradeneeded = alActualizar;
            peticion.onsuccess = function () {
                const bd = peticion.result;
                // Si otra pestaña sube la versión, esta cierra su conexión para no bloquearla
                bd.onversionchange = function () { bd.close(); conexion = null; };
                resolver(bd);
            };
            peticion.onerror = function () { conexion = null; rechazar(peticion.error); };
            // "blocked": otra pestaña tiene abierta la versión anterior. No es un error:
            // esa pestaña cierra su conexión (onversionchange) y la apertura continúa sola.
            peticion.onblocked = function () { };
        });
        return conexion;
    }

    // Ejecuta una operación en un almacén y espera a que la transacción termine
    function operar(almacen, modo, accion) {
        return abrir().then(function (bd) {
            return new Promise(function (resolver, rechazar) {
                const transaccion = bd.transaction(almacen, modo);
                const peticion = accion(transaccion.objectStore(almacen));
                let resultado;
                peticion.onsuccess = function () { resultado = peticion.result; };
                transaccion.oncomplete = function () { resolver(resultado); };
                transaccion.onerror = function () { rechazar(transaccion.error || peticion.error); };
                transaccion.onabort = function () { rechazar(transaccion.error || peticion.error); };
            });
        });
    }

    return {
        disponible: disponible,
        VERSION: VERSION,
        crear: function (almacen, registro) { return operar(almacen, 'readwrite', function (a) { return a.add(registro); }); },
        leer: function (almacen, clave) { return operar(almacen, 'readonly', function (a) { return a.get(clave); }); },
        leerTodos: function (almacen) { return operar(almacen, 'readonly', function (a) { return a.getAll(); }); },
        buscar: function (almacen, indice, valor) { return operar(almacen, 'readonly', function (a) { return a.index(indice).getAll(valor); }); },
        actualizar: function (almacen, registro) { return operar(almacen, 'readwrite', function (a) { return a.put(registro); }); },
        eliminar: function (almacen, clave) { return operar(almacen, 'readwrite', function (a) { return a.delete(clave); }); },
        vaciar: function (almacen) { return operar(almacen, 'readwrite', function (a) { return a.clear(); }); }
    };

})();
