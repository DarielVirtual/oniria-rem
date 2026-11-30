/* =========================================================
   ONIRIA · MI PERFIL
   Tarjeta con tu avatar y cifras, logros y últimos movimientos
   de tokens. El editor del avatar lo maneja js/avatar.js.
   NO NECESITAS EDITAR ESTE ARCHIVO.
   ========================================================= */

(function () {

    const usuario = Sesion.obtener() || { nombre: 'Visitante' };
    const hayEconomia = typeof Economia !== 'undefined';
    const hayLogros = typeof Logros !== 'undefined';

    function escapar(t) { const d = document.createElement('div'); d.textContent = t == null ? '' : String(t); return d.innerHTML; }

    document.getElementById('perfilNombre').textContent = usuario.nombre;
    if (hayEconomia) document.getElementById('perfilMoneda').innerHTML = Economia.moneda(20);

    function pintarTarjeta() {
        if (typeof Avatar !== 'undefined') document.getElementById('perfilAvatar').innerHTML = Avatar.svg(160);
        const titulo = document.getElementById('avatarTitulo');
        document.getElementById('perfilTitulo').textContent = titulo && titulo.textContent ? titulo.textContent : 'Visitante del edificio';
        if (hayEconomia) {
            document.getElementById('perfilSaldo').textContent = Economia.saldo();
            document.getElementById('perfilPiezas').textContent = Economia.cuantosDesbloqueados();
        }
        if (hayLogros) {
            document.getElementById('perfilLogros').textContent = Object.keys(Logros.obtenidos()).length + '/' + Logros.LISTA.length;
        }
    }

    function pintarLogros() {
        if (!hayLogros) return;
        const obtenidos = Logros.obtenidos();
        const n = Logros.LISTA.filter(function (l) { return obtenidos[l.id]; }).length;
        document.getElementById('cuentaLogros').textContent = n + ' de ' + Logros.LISTA.length;
        document.getElementById('notaLogros').textContent = 'Cada logro da ' + Logros.PREMIO + ' tokens, una sola vez.';
        document.getElementById('listaLogros').innerHTML = Logros.LISTA.map(function (l) {
            const f = obtenidos[l.id];
            return '<li class="logro' + (f ? ' es-obtenido' : '') + '">' +
                '<span class="logro__icono">' + Logros.icono(l.icono, 24) + '</span>' +
                '<span class="logro__texto"><span class="logro__nombre">' + escapar(l.nombre) + '</span>' +
                '<span class="logro__descripcion">' + escapar(l.descripcion) + '</span></span>' +
                '<span class="logro__estado">' + (f ? '+' + Logros.PREMIO : 'Pendiente') + '</span>' +
                '</li>';
        }).join('');
    }

    function pintarHistorial() {
        const lista = document.getElementById('perfilHistorial');
        if (!hayEconomia) { lista.innerHTML = ''; return; }
        const movs = Economia.historial().slice(0, 8);
        if (!movs.length) { lista.innerHTML = '<li class="historial__vacio">Todavía no tienes movimientos.</li>'; return; }
        lista.innerHTML = movs.map(function (m) {
            const fecha = new Date(m.fecha).toLocaleDateString('es-MX', { day: 'numeric', month: 'short' });
            const signo = m.cantidad > 0 ? '+' : '';
            return '<li class="historial__fila"><span class="historial__concepto">' + escapar(m.concepto || m.tipo) + '</span>' +
                '<span class="historial__fecha">' + fecha + '</span>' +
                '<strong class="historial__cantidad ' + (m.cantidad > 0 ? 'es-ganancia' : 'es-gasto') + '">' + signo + m.cantidad + '</strong></li>';
        }).join('');
    }

    function todo() { pintarTarjeta(); pintarLogros(); pintarHistorial(); }

    if (hayEconomia) Economia.alCambiar(todo);
    if (hayLogros) Logros.alCambiar(todo);
    if (typeof Avatar !== 'undefined') Avatar.alCambiar(function () { setTimeout(pintarTarjeta, 0); });

    document.querySelectorAll('[data-abrir-billetera]').forEach(function (b) {
        if (!hayEconomia) { b.hidden = true; return; }
        b.addEventListener('click', function () { Economia.abrirBilletera(); });
    });

    // Espera a que avatar.js llene el editor (nombre y título)
    setTimeout(todo, 0);
    todo();

})();
