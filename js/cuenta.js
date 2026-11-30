/* =========================================================
   ONIRIA · TU CUENTA (perfil.html)
   ---------------------------------------------------------
   Muestra y modifica la cuenta guardada en IndexedDB:
     Leer       → datos de la cuenta (Sesion.leerCuenta)
     Actualizar → cambiar el nombre (Sesion.actualizar)
     Eliminar   → borrar la cuenta y su progreso (Sesion.eliminarCuenta)
   La cuenta se crea al registrarse (index.html).
   NO NECESITAS EDITAR ESTE ARCHIVO.
   ========================================================= */

(function () {

    const form = document.getElementById('formCuenta');
    if (!form || typeof Sesion === 'undefined') return;

    const campoNombre = document.getElementById('cuentaNombre');
    const mensaje = document.getElementById('cuentaMensaje');
    const confirmar = document.getElementById('confirmarEliminar');
    const botonEliminar = document.getElementById('eliminarCuenta');

    function fecha(iso) {
        if (!iso) return '—';
        try { return new Date(iso).toLocaleDateString('es-MX', { day: 'numeric', month: 'long', year: 'numeric' }); }
        catch (e) { return iso.slice(0, 10); }
    }

    // LEER
    function pintar() {
        Sesion.leerCuenta().then(function (cuenta) {
            const s = Sesion.obtener() || {};
            cuenta = cuenta || s;
            document.getElementById('cuentaCorreo').textContent = cuenta.correo || '—';
            document.getElementById('cuentaCreado').textContent = fecha(cuenta.creado);
            document.getElementById('cuentaTerminos').textContent = cuenta.aceptados ? fecha(cuenta.aceptados) : 'Pendiente';
            campoNombre.value = cuenta.nombre || '';
        }).catch(function () {
            mensaje.textContent = 'No pudimos leer tu cuenta en este navegador.';
        });
    }

    // ACTUALIZAR
    form.addEventListener('submit', function (e) {
        e.preventDefault();
        const nombre = campoNombre.value.trim();
        if (!nombre) { campoNombre.focus(); return; }
        mensaje.textContent = 'Guardando…';
        Sesion.actualizar({ nombre: nombre }).then(function (u) {
            mensaje.textContent = 'Listo: ahora te llamamos ' + u.nombre + '.';
            // El nombre aparece en la barra, la tarjeta y el avatar: se recarga para verlo en todos lados
            setTimeout(function () { location.reload(); }, 900);
        }).catch(function () {
            mensaje.textContent = 'No se pudo guardar. Intenta de nuevo.';
        });
    });

    // ELIMINAR (con confirmación)
    botonEliminar.addEventListener('click', function () {
        confirmar.hidden = false;
        botonEliminar.hidden = true;
        document.getElementById('noEliminar').focus();
    });
    document.getElementById('noEliminar').addEventListener('click', function () {
        confirmar.hidden = true;
        botonEliminar.hidden = false;
        botonEliminar.focus();
    });
    document.getElementById('siEliminar').addEventListener('click', function () {
        this.disabled = true;
        Sesion.eliminarCuenta().then(function () {
            window.location.href = 'index.html';
        }).catch(function () {
            confirmar.querySelector('p').textContent = 'No se pudo eliminar la cuenta. Intenta de nuevo.';
        });
    });

    pintar();

})();
