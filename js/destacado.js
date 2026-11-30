/* =========================================================
   ONIRIA · ESCENA DEL DESTACADO (El Umbrante)
   ---------------------------------------------------------
   NO NECESITAS EDITAR ESTE ARCHIVO (los movimientos se ajustan en recepcion.css).

   Qué hace:
   1. Mientras bajas por la página calcula el "avance" de la escena
      (--p: de 0 a 1). Con eso se abre la puerta y el Umbrante avanza.
   2. Cuando la puerta ya está abierta (--p mayor a 0.55) el Umbrante
      entra al edificio y pasa por delante de la puerta (clase "adentro").
   3. Con el mouse (o la inclinación del teléfono Android) las capas
      se mueven en parallax (--mx y --my: de -1 a 1).
   ========================================================= */

(function () {
    const seccion = document.getElementById('destacado');
    if (!seccion) return;

    const escena = seccion.querySelector('.destacado__escena');
    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    // Sin animaciones: la puerta ya está abierta y el Umbrante adentro
    if (reducirMovimiento) {
        escena.style.setProperty('--p', 1);
        escena.classList.add('adentro');
        return;
    }

    let objetivoX = 0, objetivoY = 0, actualX = 0, actualY = 0;
    let avance = 0, avanceSuave = 0;

    function calcularAvance() {
        const caja = escena.getBoundingClientRect();
        const alto = window.innerHeight;
        // 0 cuando la escena asoma por abajo · 1 cuando su borde superior llega al 40% de la pantalla
        avance = Math.min(1, Math.max(0, (alto - caja.top) / (alto * 0.6)));
    }

    escena.addEventListener('pointermove', function (e) {
        if (e.pointerType !== 'mouse') return;
        const caja = escena.getBoundingClientRect();
        objetivoX = ((e.clientX - caja.left) / caja.width) * 2 - 1;
        objetivoY = ((e.clientY - caja.top) / caja.height) * 2 - 1;
    });
    escena.addEventListener('pointerleave', function () { objetivoX = 0; objetivoY = 0; });

    const necesitaPermiso = typeof DeviceOrientationEvent !== 'undefined' &&
                            typeof DeviceOrientationEvent.requestPermission === 'function';
    if ('DeviceOrientationEvent' in window && !necesitaPermiso) {
        window.addEventListener('deviceorientation', function (e) {
            if (e.gamma === null) return;
            objetivoX = Math.max(-1, Math.min(1, e.gamma / 25));
            objetivoY = Math.max(-1, Math.min(1, (e.beta - 45) / 25));
        });
    }

    // El ciclo solo corre si la escena se ve y algo se mueve (ahorra batería)
    let visible = false, corriendo = false;
    function despertar() {
        if (corriendo || !visible) return;
        corriendo = true;
        requestAnimationFrame(animar);
    }
    if ('IntersectionObserver' in window) {
        new IntersectionObserver(function (e) {
            visible = e[0].isIntersecting;
            if (visible) { calcularAvance(); despertar(); }
        }).observe(escena);
    } else {
        visible = true;
    }

    escena.addEventListener('pointermove', despertar);
    escena.addEventListener('pointerleave', despertar);
    window.addEventListener('deviceorientation', despertar);
    window.addEventListener('scroll', function () { calcularAvance(); despertar(); }, { passive: true });
    window.addEventListener('resize', function () { calcularAvance(); despertar(); });
    calcularAvance();

    function animar() {
        actualX += (objetivoX - actualX) * 0.07;
        actualY += (objetivoY - actualY) * 0.07;
        avanceSuave += (avance - avanceSuave) * 0.08;

        escena.style.setProperty('--mx', actualX.toFixed(3));
        escena.style.setProperty('--my', actualY.toFixed(3));
        escena.style.setProperty('--p', avanceSuave.toFixed(3));
        escena.classList.toggle('adentro', avanceSuave > 0.55);

        const quieto = Math.abs(objetivoX - actualX) < 0.001 && Math.abs(objetivoY - actualY) < 0.001 && Math.abs(avance - avanceSuave) < 0.001;
        if (quieto || !visible) { corriendo = false; return; }
        requestAnimationFrame(animar);
    }
    despertar();
})();
