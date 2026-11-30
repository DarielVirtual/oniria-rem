/* =========================================================
   ONIRIA · FORMULARIO DE CONTACTO
   ---------------------------------------------------------
   Por ahora el envío es SIMULADO: muestra un mensaje de confirmación.

   Para que llegue de verdad sin programar un servidor:
   escribe abajo el correo del estudio. Al enviar, se abrirá la app
   de correo de la persona con el mensaje ya escrito.
   ========================================================= */

const CORREO_ESTUDIO = 'oniriautm@gmail.com';   // vacío ('') = envío simulado


/* ---------- A partir de aquí no hace falta editar ---------- */

(function () {
    const formulario = document.getElementById('formContacto');
    const error = document.getElementById('errorContacto');
    const enviado = document.getElementById('mensajeEnviado');

    // Con correo del estudio: se muestra para escribir directo y el envío abre la app de correo
    if (CORREO_ESTUDIO) {
        const enlace = '<a href="mailto:' + CORREO_ESTUDIO + '">' + CORREO_ESTUDIO + '</a>';
        const directo = document.getElementById('contactoDirecto');
        directo.innerHTML = 'O escríbenos directo a ' + enlace;
        directo.hidden = false;
        document.getElementById('tituloEnviado').textContent = 'Tu mensaje está listo';
        document.getElementById('textoEnviado').innerHTML =
            'Se abrió tu app de correo con el mensaje ya escrito: solo falta que lo envíes. Si no se abrió, escríbenos a ' + enlace + '.';
        document.getElementById('avisoEnviado').textContent =
            'Esta página no guarda tus datos: el mensaje sale desde tu propio correo.';
    }

    // Si hay sesión, rellenamos nombre y correo
    const usuario = typeof Sesion !== 'undefined' ? Sesion.obtener() : null;
    if (usuario) {
        document.getElementById('contactoNombre').value = usuario.nombre || '';
        document.getElementById('contactoCorreo').value = usuario.correo || '';
    }

    formulario.addEventListener('submit', function (e) {
        e.preventDefault();

        // Revisamos que todo esté lleno y el correo sea válido
        const invalido = formulario.querySelector(':invalid');
        if (invalido) {
            const nombreCampo = invalido.type === 'radio'
                ? 'Sintoniza tu proyecto'
                : formulario.querySelector('label[for="' + invalido.id + '"]').textContent.replace('…', '');
            error.textContent = 'Revisa el campo «' + nombreCampo + '».';
            invalido.focus();
            return;
        }
        error.textContent = '';

        const datos = new FormData(formulario);

        // Transmisión: ondas desde la antena y la señal sube al cielo; luego se abre el correo
        transmitir(function () {
            enviar(datos);
        });
    });

    function enviar(datos) {
        if (CORREO_ESTUDIO) {
            const asunto = 'Proyecto: ' + datos.get('tipo') + ' — ' + datos.get('nombre');
            const cuerpo = datos.get('idea') + '\n\n' + datos.get('nombre') + ' · ' + datos.get('correo');
            window.location.href = 'mailto:' + CORREO_ESTUDIO +
                '?subject=' + encodeURIComponent(asunto) + '&body=' + encodeURIComponent(cuerpo);
        }

        document.getElementById('nombreEnviado').textContent = datos.get('nombre');
        formulario.hidden = true;
        enviado.hidden = false;
        enviado.focus();
    }

    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const boton = document.getElementById('botonTransmitir');

    function transmitir(listo) {
        if (reducir || !boton.animate) { listo(); return; }
        boton.disabled = true;
        const r = boton.getBoundingClientRect();
        const cx = r.left + r.width / 2, cy = r.top + r.height / 2;
        // Anticipación: el botón se agacha antes de lanzar la señal
        boton.animate([{ transform: 'none' }, { transform: 'translateY(3px) scale(.94, .9)', offset: 0.45 }, { transform: 'translateY(-2px) scale(1.03)', offset: 0.75 }, { transform: 'none' }],
            { duration: 420, easing: 'cubic-bezier(.65,0,.35,1)' });
        // Ondas concéntricas: tres anillos finos, igual de separados, que se aclaran al crecer
        const centro = document.createElement('span');
        centro.className = 'onda-centro';
        centro.style.left = cx + 'px';
        centro.style.top = cy + 'px';
        document.body.appendChild(centro);
        centro.animate([{ opacity: 0 }, { opacity: 1, offset: 0.1 }, { opacity: 1, offset: 0.85 }, { opacity: 0 }], { duration: 2000, delay: 200, fill: 'backwards' }).onfinish = function () { centro.remove(); };
        for (let i = 0; i < 3; i++) {
            const o = document.createElement('span');
            o.className = 'onda-radio';
            o.style.left = cx + 'px';
            o.style.top = cy + 'px';
            document.body.appendChild(o);
            o.animate([{ transform: 'translate(-50%,-50%) scale(.15)', opacity: 0.95 }, { transform: 'translate(-50%,-50%) scale(5)', opacity: 0 }],
                { duration: 1600, delay: 300 + i * 533, easing: 'cubic-bezier(.65,0,.35,1)', fill: 'backwards' }).onfinish = function () { o.remove(); };
        }
        // La señal (una luz) sube hasta el cielo
        const luz = document.createElement('span');
        luz.className = 'luz-radio';
        luz.style.left = cx + 'px';
        luz.style.top = cy + 'px';
        document.body.appendChild(luz);
        const dx = window.innerWidth * 0.15 - cx, dy = Math.max(60, window.innerHeight * 0.18) - cy;
        luz.animate([
            { transform: 'translate(-50%,-50%) scale(.4)', opacity: 0 },
            { transform: 'translate(calc(-50% + ' + dx * 0.4 + 'px), calc(-50% + ' + dy * 0.6 + 'px)) scale(1)', opacity: 1, offset: 0.4 },
            { transform: 'translate(calc(-50% + ' + dx + 'px), calc(-50% + ' + dy + 'px)) scale(.3)', opacity: 0 }
        ], { duration: 1300, delay: 450, easing: 'cubic-bezier(.4,0,.2,1)', fill: 'backwards' }).onfinish = function () {
            luz.remove();
            boton.disabled = false;
            listo();
        };
    }

    // Medidor de señal: cada campo completo sube la señal
    const barras = document.querySelectorAll('.senal__barras i');
    const textoSenal = document.getElementById('senalTexto');
    const senal = document.querySelector('.senal');
    function medir() {
        const correoCampo = document.getElementById('contactoCorreo');
        const campos = [
            document.getElementById('contactoNombre').value.trim().length > 1,
            correoCampo.value && correoCampo.validity.valid,
            !!formulario.querySelector('input[name="tipo"]:checked'),
            document.getElementById('contactoIdea').value.trim().length >= 10
        ];
        const n = campos.filter(Boolean).length;
        const encendidas = Math.round(n / campos.length * barras.length);
        barras.forEach(function (b, i) { b.classList.toggle('es-encendida', i < encendidas); });
        textoSenal.textContent = ['Sin señal', 'Señal débil', 'Señal media', 'Casi lista', '¡Lista para transmitir!'][n];
        senal.classList.toggle('es-lista', n === campos.length);
    }
    formulario.addEventListener('input', medir);
    formulario.addEventListener('change', medir);
    medir();

    document.getElementById('otroMensaje').addEventListener('click', function () {
        document.getElementById('contactoIdea').value = '';
        medir();
        enviado.hidden = true;
        formulario.hidden = false;
        document.getElementById('contactoIdea').focus();
    });
})();
