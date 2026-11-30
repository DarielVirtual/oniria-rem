/* =========================================================
   ONIRIA · APARECER AL BAJAR
   NO NECESITAS EDITAR ESTE ARCHIVO.
   Agrega  data-aparecer  a cualquier elemento del HTML y aparecerá
   con una animación suave cuando entre en la pantalla.
   Opcional: data-retraso="200" (milisegundos) para que espere un poco.
   ========================================================= */

(function () {
    const elementos = document.querySelectorAll('[data-aparecer]');

    if (!('IntersectionObserver' in window)) {
        elementos.forEach(function (el) { el.classList.add('visible'); });
        return;
    }

    const observador = new IntersectionObserver(function (entradas) {
        entradas.forEach(function (entrada) {
            if (!entrada.isIntersecting) return;
            const el = entrada.target;
            setTimeout(function () { el.classList.add('visible'); }, parseInt(el.dataset.retraso || 0, 10));
            observador.unobserve(el);
        });
    }, { threshold: 0.15 });

    elementos.forEach(function (el, i) {
        // En filas de tarjetas, cada una aparece un poquito después de la anterior
        if (!el.dataset.retraso && el.parentElement.querySelectorAll(':scope > [data-aparecer]').length > 1) {
            el.dataset.retraso = Array.prototype.indexOf.call(el.parentElement.children, el) * 90;
        }
        observador.observe(el);
    });
})();
