/* =========================================================
   ONIRIA · RECEPCIÓN
   - Saludo con tu nombre y fichas de progreso (tokens, logros, piezas).
   - Animación de entrada del vestíbulo (una sola vez al cargar).
   - Botón del día: te manda a lo que tengas pendiente en el Laboratorio.
   - Al pasar el mouse por el botón principal, el polvo de luz se
     arremolina hacia la puerta del fondo y el sonido se amortigua.
   - Insignias de progreso en las tarjetas de las salas.
   NO NECESITAS EDITAR ESTE ARCHIVO (los textos están en recepcion.html).
   ========================================================= */

(function () {

    const raiz = document.documentElement;
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const hayEconomia = typeof Economia !== 'undefined';
    const hayLogros = typeof Logros !== 'undefined';


    /* ---------- 1. Nombre y progreso ---------- */

    const usuario = Sesion.obtener();
    if (usuario) document.getElementById('nombreUsuario').textContent = usuario.nombre;

    function pintarProgreso() {
        if (hayEconomia) {
            document.getElementById('progresoSaldo').textContent = Economia.saldo();
            document.getElementById('progresoPiezas').textContent = Economia.cuantosDesbloqueados();
        }
        if (hayLogros) {
            document.getElementById('progresoLogros').textContent =
                Object.keys(Logros.obtenidos()).length + '/' + Logros.LISTA.length;
        }
        pintarDiario();
        pintarInsignias();
    }

    if (hayEconomia) {
        document.getElementById('progresoMoneda').innerHTML = Economia.moneda(22);
        Economia.alCambiar(pintarProgreso);
    }
    if (hayLogros) Logros.alCambiar(pintarProgreso);

    // "Ver mi billetera" (ficha de tokens y paso 3 de Cómo funciona)
    document.querySelectorAll('[data-abrir-billetera]').forEach(function (b) {
        if (!hayEconomia) { b.disabled = true; return; }
        b.addEventListener('click', function () { Economia.abrirBilletera(); });
    });


    /* ---------- 2. Botón del día ---------- */

    function pintarDiario() {
        const texto = document.getElementById('textoDiario');
        const boton = document.getElementById('botonDiario');
        if (!hayEconomia) return;
        const topes = CONFIG_ECONOMIA.topes;
        if (Economia.usosHoy('ruleta') < topes.ruleta) {
            texto.textContent = 'Girar la ruleta de hoy';
            boton.href = 'laboratorio.html';
        } else if (Economia.usosHoy('trivia') < topes.trivia) {
            texto.textContent = 'Responder la trivia';
            boton.href = 'laboratorio.html';
        } else if (Economia.usosHoy('juego') < (topes.juego || 0)) {
            texto.textContent = 'Jugar Cazasueños';
            boton.href = 'laboratorio.html#juego';
        } else {
            texto.textContent = 'Vestir a mi avatar';
            boton.href = 'perfil.html#avatarEditor';
        }
    }


    /* ---------- 3. Insignias de las salas ---------- */

    function pintarInsignias() {
        const datos = {};
        if (hayEconomia) {
            const piezas = Economia.cuantosDesbloqueados();
            datos.biblioteca = piezas ? piezas + (piezas === 1 ? ' pieza tuya' : ' piezas tuyas') : 'Primer capítulo gratis';
            const pendiente = Economia.usosHoy('ruleta') < CONFIG_ECONOMIA.topes.ruleta;
            datos.laboratorio = pendiente ? '¡Giro disponible!' : null;
        }
        if (typeof CANALES !== 'undefined') datos.proyecciones = CANALES.length + ' canales';

        document.querySelectorAll('[data-insignia]').forEach(function (el) {
            const valor = datos[el.dataset.insignia];
            el.hidden = !valor;
            if (valor) el.textContent = valor;
            el.classList.toggle('piso-tarjeta__insignia--aviso', el.dataset.insignia === 'laboratorio' && !!valor);
        });
    }

    pintarProgreso();


    /* ---------- 4. Entrada ---------- */

    function entrada() {
        if (!raiz.classList.contains('preparando')) return;
        const anim = function (el, cuadros, opciones) {
            el.animate(cuadros, Object.assign({ fill: 'backwards' }, opciones));
        };
        const resorte = 'cubic-bezier(.2, 1.25, .35, 1)';

        document.querySelectorAll('.vestibulo [data-entrada="desenfoque"]').forEach(function (el) {
            anim(el, [{ opacity: 0, filter: 'blur(12px)', transform: 'scale(1.08)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }],
                { duration: 1100, delay: 250, easing: 'cubic-bezier(.2, .8, .2, 1)' });
        });
        document.querySelectorAll('.vestibulo [data-entrada="linea"]').forEach(function (el, i) {
            anim(el, [{ opacity: 0, transform: 'translateY(0.55em) scale(0.96)', filter: 'blur(14px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
                { duration: 1150, delay: 450 + i * 160, easing: resorte });
        });
        // Tu nombre: las letras suben una por una
        document.querySelectorAll('.vestibulo [data-entrada="letras"]').forEach(function (el) {
            if (typeof Movimiento !== 'undefined') Movimiento.escalonar(el, 620);
        });
        document.querySelectorAll('.vestibulo [data-entrada="sube"]').forEach(function (el, i) {
            anim(el, [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }],
                { duration: 850, delay: 900 + i * 130, easing: resorte });
        });
        raiz.classList.remove('preparando');
    }
    entrada();

    // Las tarjetas de las salas suben una tras otra cuando aparecen en pantalla
    const tarjetas = document.querySelectorAll('.salas .piso-tarjeta');
    if (!reducir && 'IntersectionObserver' in window && Element.prototype.animate) {
        tarjetas.forEach(function (t) { t.style.opacity = '0'; });
        const obs = new IntersectionObserver(function (entradas) {
            if (!entradas.some(function (e) { return e.isIntersecting; })) return;
            tarjetas.forEach(function (t, i) {
                t.animate([{ opacity: 0, transform: 'translateY(40px) scale(0.96)' }, { opacity: 1, transform: 'none' }],
                    { duration: 800, delay: i * 90, easing: 'cubic-bezier(.2, 1.2, .35, 1)', fill: 'backwards' });
                t.style.opacity = '';
            });
            obs.disconnect();
        }, { threshold: 0.2 });
        obs.observe(document.querySelector('.salas__fila'));
    }


    /* ---------- 5. Video, mouse y "atracción" ---------- */

    const video = document.querySelector('.vestibulo__video');
    const vestibulo = document.querySelector('.vestibulo');

    // Con "reducir movimiento" el video se queda quieto (se ve la imagen)
    if (reducir) {
        video.removeAttribute('autoplay');
        video.pause();
    } else {
        // El video sigue un poco al mouse
        let vx = 0, vy = 0, ox = 0, oy = 0, corriendo = false;
        function mover() {
            ox += (vx - ox) * 0.06;
            oy += (vy - oy) * 0.06;
            vestibulo.style.setProperty('--vx', ox.toFixed(3));
            vestibulo.style.setProperty('--vy', oy.toFixed(3));
            if (Math.abs(vx - ox) > 0.001 || Math.abs(vy - oy) > 0.001) requestAnimationFrame(mover);
            else corriendo = false;
        }
        vestibulo.addEventListener('pointermove', function (e) {
            if (e.pointerType !== 'mouse') return;
            const r = vestibulo.getBoundingClientRect();
            vx = (e.clientX - r.left) / r.width * 2 - 1;
            vy = (e.clientY - r.top) / r.height * 2 - 1;
            if (!corriendo) { corriendo = true; requestAnimationFrame(mover); }
        });
        vestibulo.addEventListener('pointerleave', function () {
            vx = vy = 0;
            if (!corriendo) { corriendo = true; requestAnimationFrame(mover); }
        });

        // El video se pausa cuando ya no se ve (ahorra batería)
        if ('IntersectionObserver' in window) {
            new IntersectionObserver(function (e) {
                if (e[0].isIntersecting) video.play().catch(function () {});
                else video.pause();
            }).observe(vestibulo);
        }
    }

    function atraer(si) {
        document.body.classList.toggle('atrayendo', si);
        if (typeof Polvo !== 'undefined') Polvo.atraer(si);
        if (typeof Ambiente !== 'undefined') Ambiente.amortiguar(si);
    }
    const principal = document.getElementById('botonPrincipal');
    principal.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') atraer(true); });
    principal.addEventListener('pointerleave', function () { atraer(false); });
    principal.addEventListener('focus', function () { if (principal.matches(':focus-visible')) atraer(true); });
    principal.addEventListener('blur', function () { atraer(false); });
    window.addEventListener('pageshow', function () { atraer(false); });


    /* ---------- 6. Sonido ambiente ---------- */

    const botonSonido = document.getElementById('botonSonido');
    if (typeof Ambiente === 'undefined' || !Ambiente.disponible) {
        botonSonido.hidden = true;
        botonSonido.previousElementSibling.hidden = true;
    } else {
        botonSonido.addEventListener('click', function () {
            botonSonido.setAttribute('aria-pressed', String(Ambiente.alternar()));
        });
    }


    /* ---------- 7. Tarjetas: se inclinan hacia el mouse ---------- */

    if (!reducir) {
        tarjetas.forEach(function (t) {
            t.addEventListener('pointermove', function (e) {
                if (e.pointerType !== 'mouse') return;
                const r = t.getBoundingClientRect();
                const px = (e.clientX - r.left) / r.width;
                const py = (e.clientY - r.top) / r.height;
                t.style.setProperty('--mx', (px * 100).toFixed(1) + '%');
                t.style.setProperty('--my', (py * 100).toFixed(1) + '%');
                t.style.setProperty('--gy', ((px - 0.5) * 10).toFixed(2) + 'deg');
                t.style.setProperty('--gx', ((0.5 - py) * 8).toFixed(2) + 'deg');
            });
            t.addEventListener('pointerleave', function () {
                t.style.setProperty('--gx', '0deg');
                t.style.setProperty('--gy', '0deg');
            });
        });
    }


    /* ---------- 8. "Tomar el elevador" abre el menú del edificio ---------- */

    const elevador = document.getElementById('botonElevador');
    const abrirElevador = document.getElementById('abrirElevador');
    if (elevador) abrirElevador.addEventListener('click', function () { elevador.click(); });
    else abrirElevador.hidden = true;

})();
