/* =========================================================
   ONIRIA · LOS ONIRIS ESCONDIDOS
   ---------------------------------------------------------
   Por el edificio hay nubes falsas. Al tocarlas se deshacen y
   aparece un oniris. Cada oniris encontrado da tokens (una sola
   vez) y los logros "Ojos de soñador" y "Cazador de oniris".
   Los que ya encontraste se ven en tu Perfil (Hogar de los Oniris).

   LO QUE PUEDES EDITAR: la lista ONIRIS y PREMIO_ONIRIS.
     - imagen: el oniris en su escondite (mismo tamaño que la nube)
     - retrato: el oniris solo, para el Perfil
     - zona: [x, y, ancho, alto] en % de la imagen, dónde está el
       oniris (para poder tocarlo cuando ya salió)
     - pista: lo que se lee en el Perfil mientras no lo encuentras

   Cómo esconder un oniris en una página (el HTML):
     <div class="escondite escondite--laboratorio" data-oniris="hongo"></div>
   El ritual de "Dentro del bosque" está en biblioteca.html y usa
   data-oniris-tocar="del-bosque" / "curiosa".
   ========================================================= */

const PREMIO_ONIRIS = 5;   // tokens por cada oniris (una sola vez)

const ONIRIS = [
    {
        id: 'obrero', nombre: 'Oniris obrero', lugar: 'La Fábrica',
        pista: 'Entre el humo de La Fábrica alguien trabaja horas extra.',
        frase: '¡Shh! Estoy en mi descanso.',
        imagen: 'assets/img/oniris/obrero.webp', nube: 'assets/img/oniris/nube-humo.webp', tipoNube: 'humo',
        ancho: 640, alto: 387, zona: [32.5, 31, 29, 52.5],
        retrato: 'assets/img/oniris/retrato-obrero.webp'
    },
    {
        id: 'hongo', nombre: 'Oniris del hongo', lugar: 'Laboratorio',
        pista: 'En el Laboratorio hay una nube de cartón que no parece muy científica.',
        frase: 'Este hongo NO es un experimento. Creo.',
        imagen: 'assets/img/oniris/hongo.webp', nube: 'assets/img/oniris/nube-carton.webp', tipoNube: 'carton',
        ancho: 600, alto: 355, zona: [29, 17, 42.3, 72.7],
        retrato: 'assets/img/oniris/retrato-hongo.webp'
    },
    {
        id: 'despistado', nombre: 'Oniris despistado', lugar: 'Proyecciones',
        pista: 'En la sala de Proyecciones, junto a los canales, hay una nube de cartón que parece utilería… ¿o no?',
        frase: '¿Ya empezó la función? Me quedé dormido.',
        imagen: 'assets/img/oniris/despistado.webp', nube: 'assets/img/oniris/nube-carton.webp', tipoNube: 'carton',
        ancho: 600, alto: 355, zona: [29, 15, 42.3, 74.6],
        retrato: 'assets/img/oniris/retrato-despistado.webp'
    },
    {
        id: 'del-bosque', nombre: 'Oniris del bosque', lugar: 'Biblioteca',
        pista: 'Abre "Dentro del bosque" en la Biblioteca y baja un poco más… alguien encendió unas velas.',
        frase: 'No apagues las velas. Todavía no termina.',
        retrato: 'assets/img/oniris/retrato-del-bosque.webp'
    },
    {
        id: 'curiosa', nombre: 'Oniris curiosa', lugar: 'Biblioteca',
        pista: 'Cerca del ritual del bosque, alguien se esconde en la copa de un árbol de nube.',
        frase: '¡Me encontraste! Yo solo vine a mirar.',
        retrato: 'assets/img/oniris/retrato-curiosa.webp'
    }
];


/* ---------- A partir de aquí no hace falta editar ---------- */

const Oniris = (function () {

    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const oyentes = [];

    function clave() {
        const u = typeof Sesion !== 'undefined' ? Sesion.obtener() : null;
        return 'oniria-oniris:' + ((u && u.correo) || 'invitado');
    }

    function leer() {
        try { return JSON.parse(localStorage.getItem(clave())) || {}; } catch (e) { return {}; }
    }

    let encontrados = leer();

    function guardar() {
        try { localStorage.setItem(clave(), JSON.stringify(encontrados)); } catch (e) { /* sin almacenamiento */ }
    }

    function datos(id) { return ONIRIS.find(function (o) { return o.id === id; }); }
    function encontrado(id) { return !!encontrados[id]; }
    function cuantos() { return ONIRIS.filter(function (o) { return encontrados[o.id]; }).length; }


    /* ---------- Globo de diálogo junto al oniris ---------- */

    let region = null;
    function anunciar(texto) {
        if (!region) {
            region = document.createElement('div');
            region.className = 'solo-lectores';
            region.setAttribute('role', 'status');
            region.setAttribute('aria-live', 'polite');
            document.body.appendChild(region);
        }
        region.textContent = texto;
    }

    function globo(ancla, titulo, texto) {
        const viejo = ancla.querySelector('.oniris-globo');
        if (viejo) viejo.remove();
        const g = document.createElement('span');
        g.className = 'oniris-globo';
        g.setAttribute('aria-hidden', 'true');
        g.innerHTML = (titulo ? '<strong>' + titulo + '</strong>' : '') + '<span>' + texto + '</span>';
        ancla.appendChild(g);
        setTimeout(function () { g.classList.add('sale'); }, 3400);
        setTimeout(function () { g.remove(); }, 3900);
    }


    /* ---------- Encontrar un oniris ---------- */

    function encontrar(id, ancla) {
        const o = datos(id);
        if (!o) return false;
        if (encontrados[id]) {
            if (ancla) globo(ancla, '', o.frase);
            return false;
        }
        encontrados[id] = new Date().toISOString();
        guardar();

        let gano = false;
        if (typeof Economia !== 'undefined') {
            gano = Economia.ganar('logro:oniris-' + id, PREMIO_ONIRIS, 'Oniris encontrado: ' + o.nombre).ok;
        }
        const n = cuantos();
        const premio = gano ? ' +' + PREMIO_ONIRIS + ' tokens' : '';
        if (ancla) globo(ancla, '¡' + o.nombre + '!', 'Oniris ' + n + ' de ' + ONIRIS.length + premio);
        anunciar('Encontraste al ' + o.nombre + '. Llevas ' + n + ' de ' + ONIRIS.length + ' oniris.' + (gano ? ' Ganaste ' + PREMIO_ONIRIS + ' tokens.' : ''));

        if (typeof Logros !== 'undefined') {
            setTimeout(function () {
                Logros.desbloquear('primer-oniris');
                if (n >= ONIRIS.length) Logros.desbloquear('cazador-oniris');
            }, 1400);
        }
        oyentes.forEach(function (f) { try { f(id); } catch (e) { } });
        return true;
    }


    /* ---------- Escondites con nube falsa ---------- */

    function soplo(caja, tipo) {
        if (reducir) return;
        const n = 14;
        for (let k = 0; k < n; k++) {
            const p = document.createElement('span');
            p.className = 'soplo soplo--' + tipo;
            const ang = (k / n) * Math.PI * 2 + Math.random() * 0.5;
            const dist = 60 + Math.random() * 90;
            const tam = 30 + Math.random() * 46;
            p.style.width = p.style.height = tam + 'px';
            caja.appendChild(p);
            p.animate([
                { transform: 'translate(-50%, -50%) scale(.4)', opacity: 0.95 },
                { transform: 'translate(calc(-50% + ' + (Math.cos(ang) * dist).toFixed(0) + 'px), calc(-50% + ' + (Math.sin(ang) * dist * 0.7).toFixed(0) + 'px)) scale(1.4)', opacity: 0 }
            ], { duration: 700 + Math.random() * 500, easing: 'cubic-bezier(.2,.8,.2,1)', fill: 'forwards' })
                .finished.then(function () { p.remove(); });
        }
    }

    function zonaOniris(o, caja) {
        const z = document.createElement('button');
        z.type = 'button';
        z.className = 'escondite__zona';
        z.setAttribute('aria-label', o.nombre);
        z.style.left = o.zona[0] + '%';
        z.style.top = o.zona[1] + '%';
        z.style.width = o.zona[2] + '%';
        z.style.height = o.zona[3] + '%';
        z.addEventListener('click', function () {
            encontrar(o.id, caja);
            if (!reducir) caja.querySelector('.escondite__oniris').animate(
                [{ transform: 'none' }, { transform: 'translateY(-6%) rotate(-3deg)' }, { transform: 'none' }],
                { duration: 520, easing: 'cubic-bezier(.3,1.6,.5,1)' });
        });
        caja.appendChild(z);
        return z;
    }

    function montar(caja) {
        const o = datos(caja.dataset.oniris);
        if (!o || !o.nube) return;
        caja.style.setProperty('--proporcion', o.ancho + ' / ' + o.alto);
        caja.innerHTML = '<img class="escondite__oniris" src="' + o.imagen + '" alt="" width="' + o.ancho + '" height="' + o.alto + '" loading="lazy" decoding="async">';

        if (encontrado(o.id)) {
            caja.classList.add('es-libre');
            zonaOniris(o, caja);
            return;
        }

        const nube = document.createElement('button');
        nube.type = 'button';
        nube.className = 'escondite__nube escondite__nube--' + o.tipoNube;
        nube.setAttribute('aria-label', o.tipoNube === 'humo' ? 'Una nube de humo sospechosa. Tócala.' : 'Una nube de cartón sospechosa. Tócala.');
        nube.innerHTML = '<img src="' + o.nube + '" alt="" width="' + o.ancho + '" height="' + o.alto + '" loading="lazy" decoding="async">';
        caja.appendChild(nube);

        nube.addEventListener('click', function () {
            nube.disabled = true;
            caja.classList.add('es-libre');
            const img = nube.querySelector('img');
            const fin = function () {
                nube.remove();
                const z = zonaOniris(o, caja);
                encontrar(o.id, caja);
                z.focus({ preventScroll: true });
            };
            if (reducir) { fin(); return; }
            // 1. Tiembla  2. Se deshace en bocanadas  3. El oniris da un saltito
            img.animate([
                { transform: 'rotate(0)' }, { transform: 'rotate(-3deg)' }, { transform: 'rotate(3deg)' },
                { transform: 'rotate(-2deg)' }, { transform: 'rotate(0)' }
            ], { duration: 360 }).finished.then(function () {
                soplo(caja, o.tipoNube);
                return img.animate([
                    { transform: 'scale(1)', opacity: 1, filter: 'blur(0)' },
                    { transform: 'scale(1.18)', opacity: 0, filter: 'blur(8px)' }
                ], { duration: 520, easing: 'ease-out', fill: 'forwards' }).finished;
            }).then(function () {
                caja.querySelector('.escondite__oniris').animate([
                    { transform: 'translateY(4%) scale(.96)' }, { transform: 'translateY(-7%) scale(1.03)' }, { transform: 'none' }
                ], { duration: 640, easing: 'cubic-bezier(.3,1.5,.5,1)' });
                fin();
            });
        });
    }

    /* ---------- Ritual del bosque (biblioteca.html) ---------- */

    function iniciarRitual() {
        const ritual = document.getElementById('ritual');
        if (!ritual) return;
        function pintar() {
            ritual.classList.toggle('ve-del-bosque', encontrado('del-bosque'));
            ritual.classList.toggle('ve-curiosa', encontrado('curiosa'));
        }
        pintar();
        oyentes.push(pintar);
        // Se "despierta" (velas encendidas) cuando el claro entra a la vista
        if ('IntersectionObserver' in window) {
            const obs = new IntersectionObserver(function (e) {
                if (e[0].isIntersecting) ritual.classList.add('despierta');
            }, { root: ritual.closest('.ficha'), threshold: 0.35 });
            obs.observe(ritual.querySelector('.ritual__escena'));
        } else {
            ritual.classList.add('despierta');
        }
    }

    /* ---------- Hogar de los Oniris (perfil.html) ---------- */

    function iniciarHogar() {
        const lista = document.getElementById('listaOniris');
        if (!lista) return;
        function escapar(t) { return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;'); }
        function pintar() {
            const n = cuantos();
            document.getElementById('cuentaOniris').textContent = n + ' de ' + ONIRIS.length;
            document.getElementById('notaOniris').textContent = n === ONIRIS.length
                ? '¡Encontraste a todos! Ya están en casa.'
                : 'Hay oniris escondidos detrás de nubes falsas por todo el edificio. Cada uno que encuentres te da ' + PREMIO_ONIRIS + ' tokens.';
            document.getElementById('vecinosOniris').innerHTML = ONIRIS.filter(function (o) { return encontrado(o.id); }).map(function (o, k) {
                return '<img src="' + o.retrato + '" alt="" width="240" height="240" style="--k:' + k + '">';
            }).join('');
            lista.innerHTML = ONIRIS.map(function (o) {
                const ok = encontrado(o.id);
                return '<li class="hogar__oniris' + (ok ? ' es-encontrado' : '') + '">' +
                    '<img src="' + o.retrato + '" alt="" width="240" height="240" loading="lazy">' +
                    '<span class="hogar__datos"><strong>' + (ok ? escapar(o.nombre) : '¿Quién será?') + '</strong>' +
                    '<span>' + (ok ? 'Lo encontraste en ' + escapar(o.lugar) : 'Pista: ' + escapar(o.pista)) + '</span></span>' +
                '</li>';
            }).join('');
        }
        pintar();
        oyentes.push(pintar);
    }

    function iniciar() {
        iniciarRitual();
        iniciarHogar();
        document.querySelectorAll('[data-oniris]').forEach(montar);
        document.querySelectorAll('[data-oniris-tocar]').forEach(function (b) {
            b.addEventListener('click', function () {
                encontrar(b.dataset.onirisTocar, b.closest('[data-globo]') || b.parentElement);
            });
        });
    }

    if (document.readyState === 'loading') document.addEventListener('DOMContentLoaded', iniciar);
    else iniciar();

    return {
        LISTA: ONIRIS,
        PREMIO: PREMIO_ONIRIS,
        encontrado: encontrado,
        encontrar: encontrar,
        cuantos: cuantos,
        alCambiar: function (f) { oyentes.push(f); }
    };

})();
