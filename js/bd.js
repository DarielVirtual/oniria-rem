/* =========================================================
   ONIRIA · BASE DE DATOS LOCAL (IndexedDB)
   ---------------------------------------------------------
   Base de datos del navegador para las cuentas de Oniria.
   Funciona sin servidor y sin internet (también en la PWA instalada).

   Base:    "oniria" (versión 1)
   Almacén: "usuarios"  · clave: correo
            { correo, nombre, creado, actualizado, terminos, aceptados }
            índice "nombre" para buscar por nombre.

   CRUD (todas devuelven una promesa):
     BD.crear(almacen, registro)      → Create: agrega; falla si la clave ya existe
     BD.leer(almacen, clave)          → Read: un registro (o undefined)
     BD.leerTodos(almacen)            → Read: todos los registros
     BD.actualizar(almacen, registro) → Update: guarda los cambios (crea si no existe)
     BD.eliminar(almacen, clave)      → Delete: borra el registro

   BD.disponible → false si el navegador no permite IndexedDB
   (por ejemplo, algunos modos privados). En ese caso js/sesion.js
   usa localStorage como respaldo.

   Para agregar un almacén nuevo: súbele uno a VERSION y créalo en
   alActualizar(). Los datos que ya existían se conservan.
   ========================================================= */

const BD = (function () {

    const NOMBRE = 'oniria';
    const VERSION = 1;
    const disponible = typeof indexedDB !== 'undefined';
    let conexion = null;

    // Estructura de la base (se ejecuta al crearla o al subir VERSION)
    function alActualizar(evento) {
        const bd = evento.target.result;
        if (!bd.objectStoreNames.contains('usuarios')) {
            const usuarios = bd.createObjectStore('usuarios', { keyPath: 'correo' });
            usuarios.createIndex('nombre', 'nombre', { unique: false });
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
                // Si otra pestaña actualiza la base, esta cierra su conexión
                bd.onversionchange = function () { bd.close(); conexion = null; };
                resolver(bd);
            };
            peticion.onerror = function () { conexion = null; rechazar(peticion.error); };
            peticion.onblocked = function () { rechazar(new Error('La base de datos está abierta en otra pestaña')); };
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
        crear: function (almacen, registro) { return operar(almacen, 'readwrite', function (a) { return a.add(registro); }); },
        leer: function (almacen, clave) { return operar(almacen, 'readonly', function (a) { return a.get(clave); }); },
        leerTodos: function (almacen) { return operar(almacen, 'readonly', function (a) { return a.getAll(); }); },
        actualizar: function (almacen, registro) { return operar(almacen, 'readwrite', function (a) { return a.put(registro); }); },
        eliminar: function (almacen, clave) { return operar(almacen, 'readwrite', function (a) { return a.delete(clave); }); }
    };

})();
