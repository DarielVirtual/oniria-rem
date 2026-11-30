/* =========================================================
   ONIRIA · LANDING
   - Pantalla de carga y animación de entrada de la portada.
   - Ventana de acceso (iniciar sesión / registrarse).
   - Avance en video, sonido ambiente y "polvo" que se arremolina
     hacia el edificio al pasar el mouse por "Entrar a Oniria".
   - Tarjetas de pisos que se inclinan hacia el mouse.
   - Transición de "entrar al edificio" hacia la sala elegida.
   ========================================================= */

(function () {

    // Página a la que se "entra" después de iniciar sesión (si no se eligió un piso)
    const PAGINA_RECEPCION = 'recepcion.html';

    // Video del avance
    const VIDEO_AVANCE = 'assets/img/recepcion/recepcion_portada_web.mp4';
    const PORTADA_AVANCE = 'assets/img/recepcion/recepcion_portada.webp';

    // Duración de la animación de entrada (debe coincidir con landing.css)
    const DURACION_ENTRADA = 1400;

    const raiz = document.documentElement;
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const ventana = document.getElementById('ventanaAcceso');
    const pestanaEntrar = document.getElementById('pestanaEntrar');
    const pestanaRegistro = document.getElementById('pestanaRegistro');
    const formEntrar = document.getElementById('formEntrar');
    const formRegistro = document.getElementById('formRegistro');
    const botonEntrar = document.getElementById('botonEntrar');
    const botonAcceso = document.getElementById('botonAcceso');
    const ventanaAvance = document.getElementById('ventanaAvance');
    const botonSonido = document.getElementById('botonSonido');

    let elementoAnterior = null;   // para devolver el foco al cerrar
    let destino = null;            // sala elegida antes de iniciar sesión


    /* =====================================================
       1. CARGA Y ENTRADA
       ===================================================== */

    function entrada() {
        if (!raiz.classList.contains('preparando')) return;
        const anim = function (el, cuadros, opciones) {
            el.animate(cuadros, Object.assign({ fill: 'backwards' }, opciones));
        };
        const resorte = 'cubic-bezier(.2, 1.25, .35, 1)';

        document.querySelectorAll('[data-entrada="barra"]').forEach(function (el, i) {
            anim(el, [{ opacity: 0, transform: 'translateY(-26px)' }, { opacity: 1, transform: 'none' }],
                { duration: 850, delay: i * 90, easing: resorte });
        });
        document.querySelectorAll('[data-entrada="desenfoque"]').forEach(function (el) {
            anim(el, [{ opacity: 0, filter: 'blur(12px)', transform: 'scale(1.08)' }, { opacity: 1, filter: 'blur(0)', transform: 'none' }],
                { duration: 1100, delay: 220, easing: 'cubic-bezier(.2, .8, .2, 1)' });
        });
        document.querySelectorAll('[data-entrada="linea"]').forEach(function (el, i) {
            anim(el, [{ opacity: 0, transform: 'translateY(0.55em) scale(0.96)', filter: 'blur(14px)' }, { opacity: 1, transform: 'none', filter: 'blur(0)' }],
                { duration: 1150, delay: 420 + i * 160, easing: resorte });
        });
        document.querySelectorAll('[data-entrada="sube"]').forEach(function (el, i) {
            anim(el, [{ opacity: 0, transform: 'translateY(26px)' }, { opacity: 1, transform: 'none' }],
                { duration: 850, delay: 1000 + i * 130, easing: resorte });
        });

        raiz.classList.remove('preparando');
    }

    function terminarCarga() {
        if (raiz.classList.contains('cargado')) return;
        raiz.classList.add('cargado');
        setTimeout(entrada, reducir ? 0 : 280);
    }

    // Esperamos solo a las capas principales (cielo, ciudad y edificio), máximo 1.2 s:
    // las nieblas pueden terminar de llegar con la escena ya visible
    const capas = Array.prototype.slice.call(document.querySelectorAll('.escena img[fetchpriority="high"]'));
    Promise.all(capas.map(function (img) {
        if (img.complete) return Promise.resolve();
        return new Promise(function (listo) {
            img.addEventListener('load', listo, { once: true });
            img.addEventListener('error', listo, { once: true });
        });
    })).then(terminarCarga);
    setTimeout(terminarCarga, 1200);


    /* =====================================================
       2. SESIÓN: si ya entraste antes, los botones entran directo
       ===================================================== */

    const usuario = Sesion.obtener();
    if (usuario) {
        document.getElementById('textoEntrar').textContent = 'Continuar como ' + usuario.nombre;
        document.getElementById('textoAcceso').textContent = usuario.nombre;
        botonAcceso.setAttribute('aria-label', 'Entrar como ' + usuario.nombre);
        [botonEntrar, botonAcceso].forEach(function (b) {
            b.removeAttribute('data-abrir-acceso');
            b.addEventListener('click', function () { entrarAlEdificio(); });
        });
    }


    /* =====================================================
       3. VENTANA DE ACCESO
       ===================================================== */

    function abrir() {
        elementoAnterior = document.activeElement;
        ventana.classList.add('abierta');
        setTimeout(function () {
            const visible = formEntrar.hidden ? formRegistro : formEntrar;
            visible.querySelector('input').focus();
        }, 50);
    }

    function cerrar() {
        ventana.classList.remove('abierta');
        destino = null;
        if (elementoAnterior) elementoAnterior.focus();
    }

    document.querySelectorAll('[data-abrir-acceso]').forEach(function (boton) {
        boton.addEventListener('click', function () { destino = null; abrir(); });
    });

    document.querySelectorAll('[data-cerrar-acceso]').forEach(function (boton) {
        boton.addEventListener('click', cerrar);
    });

    ventana.addEventListener('click', function (evento) {
        if (evento.target === ventana) cerrar();
    });

    function mostrarPestana(registro) {
        pestanaEntrar.setAttribute('aria-selected', String(!registro));
        pestanaRegistro.setAttribute('aria-selected', String(registro));
        formEntrar.hidden = registro;
        formRegistro.hidden = !registro;
        (registro ? formRegistro : formEntrar).querySelector('input').focus();
    }

    pestanaEntrar.addEventListener('click', function () { mostrarPestana(false); });
    pestanaRegistro.addEventListener('click', function () { mostrarPestana(true); });

    // Mensaje bajo el formulario (por ejemplo, "no encontramos tu cuenta")
    function avisar(id, html) {
        const caja = document.getElementById(id);
        if (caja) caja.innerHTML = html || '';
    }

    // Iniciar sesión: LEE la cuenta en la base de datos (js/sesion.js → js/bd.js)
    formEntrar.addEventListener('submit', function (evento) {
        evento.preventDefault();
        avisar('errorEntrar', '');
        const boton = formEntrar.querySelector('[type="submit"]');
        boton.disabled = true;
        Sesion.iniciar(document.getElementById('entrarCorreo').value).then(function () {
            formEntrar.reset(); // borra la contraseña del formulario
            entrarAlEdificio(destino);
        }).catch(function (error) {
            avisar('errorEntrar', error && error.codigo === 'no-existe'
                ? 'No encontramos una cuenta con ese correo. <button type="button" class="acepto__enlace" data-ir-registro>Regístrate aquí</button>.'
                : 'No pudimos abrir tu cuenta. Intenta de nuevo.');
        }).then(function () { boton.disabled = false; });
    });

    document.addEventListener('click', function (e) {
        if (!e.target.closest('[data-ir-registro]')) return;
        const correo = document.getElementById('entrarCorreo').value;
        mostrarPestana(true);
        document.getElementById('registroCorreo').value = correo;
        avisar('errorEntrar', '');
    });

    /* ---------- Términos y condiciones (antes de registrarse) ---------- */
    const ventanaTerminos = document.getElementById('ventanaTerminos');
    const casillaTerminos = document.getElementById('registroTerminos');
    if (ventanaTerminos && typeof Terminos !== 'undefined') {
        document.getElementById('textoTerminos').innerHTML = Terminos.html(3);
        document.getElementById('fechaTerminos').textContent = 'Última actualización: ' + Terminos.FECHA;
        const abrirTerminos = function () {
            ventanaTerminos.classList.add('abierta');
            document.getElementById('textoTerminos').scrollTop = 0;
            setTimeout(function () { document.getElementById('textoTerminos').focus(); }, 50);
        };
        const cerrarTerminos = function () {
            ventanaTerminos.classList.remove('abierta');
            casillaTerminos.focus();
        };
        document.querySelectorAll('[data-abrir-terminos]').forEach(function (b) {
            b.addEventListener('click', function (e) { e.preventDefault(); abrirTerminos(); });
        });
        document.querySelectorAll('[data-cerrar-terminos]').forEach(function (b) { b.addEventListener('click', cerrarTerminos); });
        document.getElementById('aceptarTerminos').addEventListener('click', function () {
            casillaTerminos.checked = true;
            cerrarTerminos();
        });
        ventanaTerminos.addEventListener('click', function (e) { if (e.target === ventanaTerminos) cerrarTerminos(); });
        document.addEventListener('keydown', function (e) {
            if (e.key === 'Escape' && ventanaTerminos.classList.contains('abierta')) { e.stopImmediatePropagation(); cerrarTerminos(); }
        }, true);
    }

    formRegistro.addEventListener('submit', function (evento) {
        evento.preventDefault();
        if (casillaTerminos && !casillaTerminos.checked) { casillaTerminos.focus(); return; }
        avisar('errorRegistro', '');
        const boton = formRegistro.querySelector('[type="submit"]');
        boton.disabled = true;
        // Registrarse: CREA la cuenta en la base de datos (js/sesion.js → js/bd.js)
        Sesion.registrar(
            document.getElementById('registroNombre').value,
            document.getElementById('registroCorreo').value,
            { terminos: typeof Terminos !== 'undefined' ? Terminos.VERSION : '', aceptados: new Date().toISOString() }
        ).then(function () {
            formRegistro.reset();
            entrarAlEdificio(destino);
        }).catch(function (error) {
            avisar('errorRegistro', error && error.codigo === 'existe'
                ? 'Ya existe una cuenta con ese correo. Usa "Iniciar sesión".'
                : 'No pudimos crear tu cuenta. Intenta de nuevo.');
        }).then(function () { boton.disabled = false; });
    });

    // Tarjetas de pisos y "Ir a la recepción": con sesión entran; sin sesión, primero acceso
    document.querySelectorAll('[data-destino]').forEach(function (enlace) {
        enlace.addEventListener('click', function (evento) {
            if (evento.ctrlKey || evento.metaKey || evento.shiftKey) return;   // abrir en otra pestaña
            evento.preventDefault();
            const url = enlace.getAttribute('href');
            if (Sesion.obtener()) {
                entrarAlEdificio(url);
            } else {
                abrir();
                destino = url;
            }
        });
    });


    /* =====================================================
       4. AVANCE EN VIDEO
       ===================================================== */

    let anteriorAvance = null;

    function abrirAvance() {
        anteriorAvance = document.activeElement;
        const marco = ventanaAvance.querySelector('.avance__marco');
        if (navigator.onLine === false) {
            marco.innerHTML = '<p class="reproductor__aviso" style="display:grid;place-items:center;height:100%;padding:20px;text-align:center">Necesitas conexión a internet para ver el avance.</p>';
        } else {
            marco.innerHTML = '<video src="' + VIDEO_AVANCE + '" poster="' + PORTADA_AVANCE + '" controls playsinline autoplay loop></video>';
        }
        ventanaAvance.classList.add('abierta');
        ventanaAvance.querySelector('.ventana__cerrar').focus();
        if (window.Ambiente && botonSonido.getAttribute('aria-pressed') === 'true') Ambiente.amortiguar(true);
    }

    function cerrarAvance() {
        ventanaAvance.classList.remove('abierta');
        ventanaAvance.querySelector('.avance__marco').innerHTML = '';
        if (window.Ambiente) Ambiente.amortiguar(false);
        if (anteriorAvance) anteriorAvance.focus();
    }

    document.querySelectorAll('[data-abrir-avance]').forEach(function (b) { b.addEventListener('click', abrirAvance); });
    ventanaAvance.addEventListener('click', function (e) {
        if (e.target === ventanaAvance || e.target.closest('[data-cerrar-avance]')) cerrarAvance();
    });

    document.addEventListener('keydown', function (evento) {
        if (evento.key !== 'Escape') return;
        if (ventanaAvance.classList.contains('abierta')) cerrarAvance();
        else if (ventana.classList.contains('abierta')) cerrar();
    });


    /* =====================================================
       5. SONIDO AMBIENTE
       ===================================================== */

    if (typeof Ambiente === 'undefined' || !Ambiente.disponible) {
        botonSonido.hidden = true;
        botonSonido.previousElementSibling.hidden = true;   // la rayita divisoria
    } else {
        botonSonido.addEventListener('click', function () {
            const suena = Ambiente.alternar();
            botonSonido.setAttribute('aria-pressed', String(suena));
        });
    }


    /* =====================================================
       6. "ENTRAR": el polvo se arremolina hacia el edificio
       ===================================================== */

    function atraer(si) {
        document.body.classList.toggle('atrayendo', si);
        if (typeof Polvo !== 'undefined') Polvo.atraer(si);
        if (typeof Ambiente !== 'undefined') Ambiente.amortiguar(si);
    }

    botonEntrar.addEventListener('pointerenter', function (e) { if (e.pointerType === 'mouse') atraer(true); });
    botonEntrar.addEventListener('pointerleave', function () { atraer(false); });
    botonEntrar.addEventListener('focus', function () { if (botonEntrar.matches(':focus-visible')) atraer(true); });
    botonEntrar.addEventListener('blur', function () { atraer(false); });


    /* =====================================================
       7. AL BAJAR: la escena se acerca y se oscurece
       ===================================================== */

    let pendiente = false;
    let yAnterior = window.scrollY;
    function avance() {
        pendiente = false;
        const y = window.scrollY;
        raiz.style.setProperty('--avance', Math.min(1.2, y / window.innerHeight).toFixed(3));
        // La barra se esconde al bajar (después de media portada) y regresa al subir
        if (Math.abs(y - yAnterior) > 6) {
            raiz.classList.toggle('barra-oculta', y > yAnterior && y > window.innerHeight * 0.5);
            yAnterior = y;
        }
    }
    window.addEventListener('scroll', function () {
        if (!pendiente) { pendiente = true; requestAnimationFrame(avance); }
    }, { passive: true });
    document.querySelector('.portada-barra').addEventListener('focusin', function () {
        raiz.classList.remove('barra-oculta');
    });
    avance();


    /* =====================================================
       8. TARJETAS DE PISOS: se inclinan hacia el mouse
       ===================================================== */

    if (!reducir) {
        document.querySelectorAll('.piso-tarjeta').forEach(function (t) {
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


    /* =====================================================
       9. TRANSICIÓN: la cámara se acerca al edificio y se oscurece
       ===================================================== */

    function entrarAlEdificio(url) {
        ventana.classList.remove('abierta');
        raiz.classList.remove('barra-oculta');
        window.scrollTo({ top: 0, behavior: 'instant' });
        atraer(true);
        document.body.classList.add('entrando');
        setTimeout(function () {
            window.location.href = url || PAGINA_RECEPCION;
        }, reducir ? 0 : DURACION_ENTRADA);
    }

    // Si la persona regresa con el botón "atrás", quitamos la cortina
    window.addEventListener('pageshow', function () {
        document.body.classList.remove('entrando');
        atraer(false);
    });

})();
