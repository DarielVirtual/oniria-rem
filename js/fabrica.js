/* =========================================================
   ONIRIA · LA FÁBRICA
   1. "Fabricar algo": la fábrica tiembla y sale un lote al azar.
   2. Línea de producción: al bajar, la idea recorre 4 estaciones.
   LO QUE PUEDES EDITAR: la lista LOTES (lo que sale al fabricar).
   ========================================================= */

const LOTES = [
    'una nube que solo llueve los domingos',
    'un VHS con un final alternativo',
    'un matraz con olor a tormenta',
    'un libro que se lee mejor de noche',
    'un sueño recurrente (edición limitada)',
    'una pesadilla domesticada',
    'un pasillo que no estaba ahí ayer',
    'una canción que solo suena en los elevadores',
    'un personaje que se niega a terminar su historia'
];

(function () {

    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    /* ---------- 1. Fabricar algo ---------- */
    const boton = document.getElementById('botonFabricar');
    const lote = document.getElementById('loteFabricado');
    const fabrica = document.querySelector('.proceso__fabrica');
    let ultimo = -1;

    if (boton) {
        boton.addEventListener('click', function () {
            let n;
            do { n = Math.floor(Math.random() * LOTES.length); } while (n === ultimo && LOTES.length > 1);
            ultimo = n;
            const numero = String(Math.floor(Math.random() * 9000) + 1000);
            lote.textContent = 'Lote #' + numero + ': ' + LOTES[n] + '.';
            if (!reducir && fabrica && fabrica.animate) {
                // Anticipación: la fábrica se aplasta, luego se estira y se sacude al soltar el lote
                fabrica.animate([
                    { transform: 'none' },
                    { transform: 'scale(1.06, .9)', offset: 0.25 },
                    { transform: 'scale(.96, 1.08) translateY(-4px)', offset: 0.42 },
                    { transform: 'translateX(-4px) rotate(-1.5deg)', offset: 0.58 },
                    { transform: 'translateX(4px) rotate(1.5deg)', offset: 0.74 },
                    { transform: 'translateX(-2px) rotate(-.6deg)', offset: 0.88 },
                    { transform: 'none' }
                ], { duration: 760, easing: 'cubic-bezier(.65,0,.35,1)' });
                lote.animate([{ opacity: 0, transform: 'translateY(10px) scale(.96)' }, { opacity: 1, transform: 'none' }],
                    { duration: 500, delay: 300, easing: 'cubic-bezier(.2,1.3,.4,1)', fill: 'backwards' });
                // Chispitas desde la fábrica
                const r = fabrica.getBoundingClientRect();
                for (let i = 0; i < 10; i++) {
                    const e = document.createElement('span');
                    e.className = 'chispa-fabrica';
                    e.textContent = i % 3 ? '✦' : '★';
                    e.style.left = (r.left + r.width * 0.5) + 'px';
                    e.style.top = (r.top + r.height * 0.3) + 'px';
                    document.body.appendChild(e);
                    const a = -Math.PI / 2 + (Math.random() - 0.5) * 2.2, d = 60 + Math.random() * 90;
                    e.animate([{ transform: 'translate(-50%,-50%) scale(.5)', opacity: 1 },
                               { transform: 'translate(calc(-50% + ' + Math.cos(a) * d + 'px), calc(-50% + ' + Math.sin(a) * d + 'px)) scale(1.1)', opacity: 0 }],
                              { duration: 900 + Math.random() * 300, delay: 250, easing: 'cubic-bezier(.2,.7,.3,1)', fill: 'backwards' })
                        .onfinish = function () { e.remove(); };
                }
            }
        });
    }

    /* ---------- 2. Línea de producción ---------- */
    const linea = document.getElementById('linea');
    if (!linea || reducir) return;

    const pasos = linea.querySelectorAll('.linea__paso');
    const productos = linea.querySelectorAll('.linea__producto');
    const medidor = document.getElementById('lineaMedidor');
    const maquina = linea.querySelector('.linea__fabrica');
    let actual = 0, pendiente = false;

    function calcular() {
        pendiente = false;
        const r = linea.getBoundingClientRect();
        const recorrido = linea.offsetHeight - window.innerHeight;
        const p = Math.min(1, Math.max(0, -r.top / Math.max(1, recorrido)));
        medidor.style.height = (p * 100) + '%';
        const n = Math.min(pasos.length - 1, Math.floor(p * pasos.length * 0.999));
        if (n !== actual) {
            const adelante = n > actual;
            const viejo = productos[actual];
            pasos[actual].classList.remove('es-actual');
            viejo.classList.remove('es-actual');
            if (adelante) {
                // Ya pasó por la máquina: sale por la derecha y luego regresa (invisible) a la fila
                viejo.classList.add('sale-derecha');
                setTimeout(function () { viejo.classList.remove('sale-derecha'); }, 900);
            }
            actual = n;
            pasos[actual].classList.add('es-actual');
            productos[actual].classList.remove('sale-derecha');
            productos[actual].classList.add('es-actual');
            maquina.animate([{ transform: 'none' }, { transform: 'translateY(-6px) scale(1.04)' }, { transform: 'none' }],
                { duration: 450, easing: 'cubic-bezier(.2,1.3,.4,1)' });
        }
    }

    window.addEventListener('scroll', function () {
        if (!pendiente) { pendiente = true; requestAnimationFrame(calcular); }
    }, { passive: true });
    window.addEventListener('resize', calcular);
    linea.classList.add('es-recorrido');
    calcular();

})();
