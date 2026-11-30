/* =========================================================
   ONIRIA · PARALLAX
   ---------------------------------------------------------
   NO NECESITAS EDITAR ESTE ARCHIVO.

   Cómo se usa (en el HTML):
   1. Pon las capas dentro de un contenedor con la clase "escena".
   2. A cada imagen que deba moverse agrégale  data-profundidad="0.3"
        0    = no se mueve (muy lejos, como el cielo)
        1    = se mueve mucho (muy cerca, primer plano)
   3. Listo. En computadora las capas siguen al mouse; en teléfonos Android
      siguen la inclinación del teléfono. En iPhone la escena usa solo el
      movimiento ambiental del CSS (iOS pide un permiso especial para el giroscopio).

   Si la persona activó "reducir movimiento" en su dispositivo, no se mueve nada.
   ========================================================= */

(function () {

    // Distancia máxima (en píxeles) que se desplaza una capa con profundidad 1
    const DESPLAZAMIENTO_MAXIMO = 45;

    // Suavidad del movimiento: más pequeño = más lento y suave (entre 0.02 y 0.2)
    const SUAVIDAD = 0.06;


    const reducirMovimiento = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const capas = document.querySelectorAll('.escena [data-profundidad]');

    if (reducirMovimiento || capas.length === 0) return;

    // Posición deseada (-1 a 1) y posición actual (se acerca poco a poco a la deseada)
    let objetivoX = 0, objetivoY = 0;
    let actualX = 0, actualY = 0;


    // El ciclo de animación solo corre mientras algo se mueve (ahorra batería)
    let corriendo = false;
    function despertar() {
        if (corriendo) return;
        corriendo = true;
        requestAnimationFrame(animar);
    }

    // ---- Mouse (computadoras) ----
    window.addEventListener('pointermove', function (evento) {
        if (evento.pointerType !== 'mouse') return;
        objetivoX = (evento.clientX / window.innerWidth) * 2 - 1;
        objetivoY = (evento.clientY / window.innerHeight) * 2 - 1;
        despertar();
    });

    // Al salir el mouse de la ventana, la escena regresa al centro
    document.addEventListener('mouseleave', function () {
        objetivoX = 0;
        objetivoY = 0;
        despertar();
    });


    // ---- Inclinación del teléfono (Android) ----
    const necesitaPermiso = typeof DeviceOrientationEvent !== 'undefined' &&
                            typeof DeviceOrientationEvent.requestPermission === 'function';

    if ('DeviceOrientationEvent' in window && !necesitaPermiso) {
        window.addEventListener('deviceorientation', function (evento) {
            if (evento.gamma === null) return;
            // gamma: inclinación izquierda/derecha · beta: adelante/atrás
            objetivoX = Math.max(-1, Math.min(1, evento.gamma / 25));
            objetivoY = Math.max(-1, Math.min(1, (evento.beta - 45) / 25));
            despertar();
        });
    }


    // ---- Animación: mueve cada capa según su profundidad ----
    function animar() {
        actualX += (objetivoX - actualX) * SUAVIDAD;
        actualY += (objetivoY - actualY) * SUAVIDAD;

        capas.forEach(function (capa) {
            const profundidad = parseFloat(capa.dataset.profundidad) || 0;
            const x = -actualX * profundidad * DESPLAZAMIENTO_MAXIMO;
            const y = -actualY * profundidad * DESPLAZAMIENTO_MAXIMO * 0.5;
            capa.style.transform = 'translate3d(' + x.toFixed(2) + 'px, ' + y.toFixed(2) + 'px, 0)';
        });

        // Si ya llegó a su lugar, el ciclo se duerme hasta el siguiente movimiento
        if (Math.abs(objetivoX - actualX) < 0.0005 && Math.abs(objetivoY - actualY) < 0.0005) {
            corriendo = false;
            return;
        }
        requestAnimationFrame(animar);
    }

    despertar();

})();
