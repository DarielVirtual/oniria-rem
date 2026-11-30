/* =========================================================
   ONIRIA · LABORATORIO (ruleta diaria y trivia)
   ---------------------------------------------------------
   LO QUE PUEDES EDITAR: la lista PREGUNTAS.
   - Cada día salen 5 preguntas distintas (las mismas para ese día).
   - "correcta" es la posición de la respuesta buena, empezando en 0.
   - "dato" se muestra después de responder.
   Para cambiar o agregar preguntas, edita la lista: entre más haya,
   más variada es la trivia de cada día.

   Los premios de la ruleta, los tokens por acierto y los topes
   diarios están en CONFIG_ECONOMIA (js/economia.js).
   ========================================================= */

const PREGUNTAS = [
    { pregunta: '¿En qué piso del edificio está la Biblioteca?', opciones: ['Planta baja', 'Piso 1', 'Piso 3', 'Piso 5'], correcta: 1, dato: 'La Biblioteca está en el Piso 1, justo arriba de la Recepción.' },
    { pregunta: '¿A qué hora sale el último tren a la luna?', opciones: ['12:00', '1:11', '3:33', '5:55'], correcta: 2, dato: 'Sale cada noche a las 3:33 desde el andén cero.' },
    { pregunta: '¿Con qué excava Lucía para salir del Internado en «Insiders»?', opciones: ['Con una pala', 'Con cucharas', 'Con sus uñas', 'Con una llave'], correcta: 1, dato: 'Cada noche se guardaba una cuchara del comedor: nadie las cuenta.' },
    { pregunta: '¿Qué echan las chimeneas de la Fábrica de nubes?', opciones: ['Humo negro', 'Estrellas', 'Nubes con forma de lo olvidado', 'Vapor de colores'], correcta: 2, dato: 'Las nubes toman la forma de las cosas que la gente olvidó.' },
    { pregunta: '¿Qué tiene el Umbrante en lugar de rostro?', opciones: ['Una nube', 'Una máscara', 'Una luna', 'Un reloj'], correcta: 0, dato: 'Su rostro es una nube de humo bajo una gorra de portero.' },
    { pregunta: '¿Qué lleva el Umbrante en la mano?', opciones: ['Una llave', 'Una manzana', 'Una linterna', 'Un libro'], correcta: 1, dato: 'Lleva una manzana roja… y una pipa encendida.' },
    { pregunta: '¿En qué estación se detiene el tren a la luna?', opciones: ['Creciente', 'Umbral', 'Menguante', 'Eclipse'], correcta: 2, dato: 'En la estación Menguante venden frascos con recuerdos ajenos.' },
    { pregunta: '¿Qué palabra de los cuentos de su abuelo recuerda Kenai en «Dentro del bosque»?', opciones: ['Nahual', 'Wendigo', 'Chaneque', 'Banshee'], correcta: 1, dato: 'En Snow Hill, Kenai recuerda una palabra de los cuentos de su abuelo: wendigo.' },
    { pregunta: '¿Cuántos años llevaba el pescador esperando en «El Umbrante»?', opciones: ['Doce', 'Veintiséis', 'Cuarenta', 'Cien'], correcta: 1, dato: 'Veintiséis años, con un pez dando coletazos dentro del zapato.' },
    { pregunta: '¿Quién es el demonio del rencor en «Bleeding Souls»?', opciones: ['Krocknos', 'Ghess', 'Varkhal', 'Nhoras'], correcta: 0, dato: 'Krocknos, antes llamado Wiltmit: un esqueleto con cuernos en llamas, representante del rencor.' },
    { pregunta: '¿Qué sala está en el Piso 5?', opciones: ['Fábrica de sueños', 'Laboratorio', 'Sala de comunicaciones', 'Proyecciones'], correcta: 2, dato: 'En la Sala de comunicaciones se puede contactar al estudio.' },
    { pregunta: '¿Qué hay detrás de cada capa del papel tapiz de la abuela?', opciones: ['Un verano distinto', 'Una carta', 'Otra casa', 'Nada'], correcta: 0, dato: 'Cada capa de papel guarda un verano distinto.' }
];


/* ---------- A partir de aquí no hace falta editar ---------- */

(function () {

    const C = CONFIG_ECONOMIA;
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const COLORES_SEG = ['#e5b84b', '#7564b8', '#b8a7e8', '#302a59', '#f4d77b'];
    const TINTA_SEG   = ['#11162b', '#ffffff', '#11162b', '#f4d77b', '#11162b'];

    function hoy() {
        const d = new Date();
        return d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
    }

    function correo() {
        const u = Sesion.obtener();
        return (u && u.correo) || 'invitado';
    }

    // Número aleatorio entre 0 y 1 (con crypto si existe)
    function azar() {
        if (window.crypto && crypto.getRandomValues) {
            const a = new Uint32Array(1);
            crypto.getRandomValues(a);
            return a[0] / 4294967296;
        }
        return Math.random();
    }


    /* =====================================================
       SIN CONEXIÓN: la ruleta y la trivia la necesitan 
       ===================================================== */

    const avisoSinRed = document.getElementById('sinRed');
    function hayRed() { return navigator.onLine !== false; }
    function revisarRed() {
        avisoSinRed.hidden = hayRed();
        pintarRuleta();
        pintarTrivia();
    }
    window.addEventListener('online', revisarRed);
    window.addEventListener('offline', revisarRed);


    /* =====================================================
       1. RULETA
       ===================================================== */

    const rueda = document.getElementById('rueda');
    const botonGirar = document.getElementById('girar');
    const resultado = document.getElementById('resultadoRuleta');
    let girando = false;
    let rotacion = 0;

    // Cada premio ocupa un trozo proporcional a su probabilidad (lo que ves es lo que hay)
    const segmentos = [];
    let acumulado = 0;
    C.ruleta.forEach(function (p, k) {
        const inicio = acumulado * 360;
        acumulado += p.probabilidad;
        segmentos.push({ tokens: p.tokens, probabilidad: p.probabilidad, inicio: inicio, fin: acumulado * 360, k: k });
    });

    function punto(angulo, r) {
        const rad = (angulo - 90) * Math.PI / 180;
        return [(Math.cos(rad) * r).toFixed(2), (Math.sin(rad) * r).toFixed(2)];
    }

    function dibujarRueda() {
        let svg = '';
        segmentos.forEach(function (s) {
            const a = punto(s.inicio, 100), b = punto(s.fin, 100);
            const grande = s.fin - s.inicio > 180 ? 1 : 0;
            svg += '<path d="M0 0 L' + a[0] + ' ' + a[1] + ' A100 100 0 ' + grande + ' 1 ' + b[0] + ' ' + b[1] + ' Z" fill="' + COLORES_SEG[s.k % 5] + '" stroke="#11162b" stroke-width="1.5"/>';
            const medio = (s.inicio + s.fin) / 2;
            const angosto = s.fin - s.inicio < 20;
            const t = punto(medio, angosto ? 76 : 64);
            const tam = angosto ? 11 : 15;
            // Trozos anchos: texto atravesado (y nunca de cabeza). Trozos angostos: texto a lo largo del radio.
            let giro = angosto ? medio - 90 : medio;
            if (!angosto && medio > 90 && medio < 270) giro += 180;
            if (angosto && medio > 180) giro += 180;
            svg += '<text x="' + t[0] + '" y="' + t[1] + '" text-anchor="middle" dominant-baseline="central" transform="rotate(' + giro.toFixed(1) + ' ' + t[0] + ' ' + t[1] + ')" ' +
                   'font-family="Unbounded, sans-serif" font-weight="700" font-size="' + tam + '" fill="' + TINTA_SEG[s.k % 5] + '">' + s.tokens + '</text>';
        });
        svg += '<circle r="100" fill="none" stroke="#e5b84b" stroke-width="3"/>' +
               '<circle r="20" fill="#11162b" stroke="#e5b84b" stroke-width="2.5"/>' +
               '<path d="M4.4 -7.4a8.6 8.6 0 1 0 0 14.8 9.6 9.6 0 0 1 0-14.8z" fill="#f4d77b"/>';
        rueda.innerHTML = svg;
    }

    function pintarTabla() {
        document.getElementById('tablaPremios').innerHTML = segmentos.map(function (s) {
            return '<tr><td><i class="premios__color" style="background:' + COLORES_SEG[s.k % 5] + '"></i>' + s.tokens + ' tokens</td><td>' + Math.round(s.probabilidad * 100) + '%</td></tr>';
        }).join('');
        const promedio = segmentos.reduce(function (t, s) { return t + s.tokens * s.probabilidad; }, 0);
        document.getElementById('promedioRuleta').textContent =
            'En promedio da ' + Math.round(promedio) + ' tokens por giro. Comprar tokens no da giros extra.';
    }

    function premioDeHoy() {
        const h = Economia.historial().find(function (m) {
            const d = new Date(m.fecha);
            const dia = d.getFullYear() + '-' + String(d.getMonth() + 1).padStart(2, '0') + '-' + String(d.getDate()).padStart(2, '0');
            return m.concepto === 'Ruleta diaria' && dia === hoy();
        });
        return h ? h.cantidad : null;
    }

    function pintarRuleta() {
        if (girando) return;
        const usado = Economia.usosHoy('ruleta') >= C.topes.ruleta;
        botonGirar.disabled = usado || !hayRed();
        if (usado) {
            botonGirar.textContent = 'Ya giraste hoy';
            const p = premioDeHoy();
            resultado.textContent = (p ? 'Hoy ganaste ' + p + ' tokens. ' : '') + 'Vuelve mañana por otro giro.';
        } else {
            botonGirar.textContent = 'Girar la ruleta';
        }
    }

    botonGirar.addEventListener('click', function () {
        if (girando || Economia.usosHoy('ruleta') >= C.topes.ruleta || !hayRed()) return;

        // Elegimos el premio con las probabilidades publicadas
        const r = azar();
        let elegido = segmentos[segmentos.length - 1];
        for (const s of segmentos) { if (r * 360 < s.fin) { elegido = s; break; } }

        // Ángulo dentro del trozo (sin caer justo en la orilla)
        const margen = Math.min(4, (elegido.fin - elegido.inicio) / 4);
        const dentro = elegido.inicio + margen + azar() * (elegido.fin - elegido.inicio - 2 * margen);
        const vueltas = 5;
        const destino = rotacion - (rotacion % 360) + vueltas * 360 + (360 - dentro);

        girando = true;
        botonGirar.disabled = true;
        botonGirar.textContent = 'Girando…';
        resultado.textContent = '';

        function terminar() {
            rotacion = destino;
            rueda.style.transform = 'rotate(' + (destino % 360) + 'deg)';
            if (typeof Movimiento !== 'undefined') Movimiento.desde(rueda);
            const g = Economia.ganar('ruleta', elegido.tokens, 'Ruleta diaria');
            if (typeof Logros !== 'undefined') Logros.desbloquear('ruleta');
            girando = false;
            resultado.textContent = g.ok ? '¡Ganaste ' + elegido.tokens + ' tokens!' : 'Ya usaste el giro de hoy.';
            resultado.classList.remove('destello');
            void resultado.offsetWidth;
            resultado.classList.add('destello');
            botonGirar.textContent = 'Ya giraste hoy';
        }

        if (reducir || !rueda.animate) { terminar(); return; }
        // Anticipación: la rueda se echa un poco hacia atrás y luego sale disparada
        rueda.animate(
            [{ transform: 'rotate(' + rotacion + 'deg)', easing: 'cubic-bezier(.4,0,.6,1)' },
             { transform: 'rotate(' + (rotacion - 16) + 'deg)', offset: 0.08, easing: 'cubic-bezier(.12,.7,.1,1)' },
             { transform: 'rotate(' + destino + 'deg)' }],
            { duration: 4600, fill: 'forwards' }
        ).finished.then(terminar);
    });


    /* =====================================================
       2. TRIVIA (5 preguntas al día, las mismas para todo el día)
       ===================================================== */

    const contTrivia = document.getElementById('trivia');
    const N_DIA = Math.min(C.trivia.preguntasPorDia, PREGUNTAS.length);
    const POR_ACIERTO = C.trivia.tokensPorAcierto;
    document.getElementById('notaTrivia').textContent =
        N_DIA + ' preguntas al día · ' + POR_ACIERTO + ' tokens por respuesta correcta.';

    // Mezcla con semilla: el mismo día da las mismas preguntas
    function preguntasDeHoy() {
        let semilla = 0;
        const t = hoy();
        for (let i = 0; i < t.length; i++) semilla = (semilla * 31 + t.charCodeAt(i)) >>> 0;
        function rnd() { semilla = (semilla * 1664525 + 1013904223) >>> 0; return semilla / 4294967296; }
        const indices = PREGUNTAS.map(function (_, i) { return i; });
        for (let i = indices.length - 1; i > 0; i--) {
            const j = Math.floor(rnd() * (i + 1));
            const x = indices[i]; indices[i] = indices[j]; indices[j] = x;
        }
        return indices.slice(0, N_DIA);
    }

    const CLAVE_TRIVIA = 'oniria-trivia:' + correo();
    function leerProgreso() {
        let p = null;
        try { p = JSON.parse(localStorage.getItem(CLAVE_TRIVIA)); } catch (e) { }
        if (!p || p.fecha !== hoy()) p = { fecha: hoy(), respuestas: [] };
        return p;
    }
    function guardarProgreso(p) {
        try { localStorage.setItem(CLAVE_TRIVIA, JSON.stringify(p)); } catch (e) { }
    }

    let progreso = leerProgreso();
    let mostrandoRespuesta = false;
    const delDia = preguntasDeHoy();

    function escapar(t) {
        const d = document.createElement('div');
        d.textContent = t;
        return d.innerHTML;
    }

    function pintarTrivia() {
        progreso = leerProgreso();
        const hechas = progreso.respuestas.length;

        if (hechas >= N_DIA && !mostrandoRespuesta) {
            const buenas = progreso.respuestas.filter(function (r) { return r.ok; }).length;
            if (buenas === N_DIA && typeof Logros !== 'undefined') Logros.desbloquear('mente-lucida');
            contTrivia.innerHTML =
                '<div class="trivia__fin">' +
                    '<p class="trivia__marcador">' + buenas + ' de ' + N_DIA + '</p>' +
                    '<p>Terminaste la trivia de hoy y ganaste <strong>' + (buenas * POR_ACIERTO) + ' tokens</strong>. Mañana hay preguntas nuevas.</p>' +
                '</div>';
            return;
        }
        if (mostrandoRespuesta) return;

        const q = PREGUNTAS[delDia[hechas]];
        const sinRed = !hayRed();
        contTrivia.innerHTML =
            '<p class="trivia__progreso">Pregunta ' + (hechas + 1) + ' de ' + N_DIA + '</p>' +
            '<div class="trivia__barra" aria-hidden="true"><span style="width:' + (hechas / N_DIA * 100) + '%"></span></div>' +
            '<p class="trivia__pregunta" id="preguntaActual">' + escapar(q.pregunta) + '</p>' +
            '<div class="trivia__opciones" role="group" aria-labelledby="preguntaActual">' +
                q.opciones.map(function (o, i) {
                    return '<button class="opcion" type="button" data-opcion="' + i + '"' + (sinRed ? ' disabled' : '') + '>' + escapar(o) + '</button>';
                }).join('') +
            '</div>';
    }

    contTrivia.addEventListener('click', function (e) {
        const b = e.target.closest('[data-opcion]');
        const sig = e.target.closest('[data-siguiente]');

        if (sig) {
            mostrandoRespuesta = false;
            pintarTrivia();
            const primera = contTrivia.querySelector('button');
            if (primera) primera.focus();
            return;
        }
        if (!b || mostrandoRespuesta || !hayRed()) return;

        progreso = leerProgreso();
        const n = progreso.respuestas.length;
        if (n >= N_DIA) { pintarTrivia(); return; }

        const qi = delDia[n];
        const q = PREGUNTAS[qi];
        const elegida = Number(b.dataset.opcion);
        const ok = elegida === q.correcta;

        progreso.respuestas.push({ pregunta: qi, elegida: elegida, ok: ok });
        guardarProgreso(progreso);
        if (ok) Economia.ganar('trivia', POR_ACIERTO, 'Trivia: respuesta correcta');

        mostrandoRespuesta = true;
        contTrivia.querySelectorAll('[data-opcion]').forEach(function (x) {
            const i = Number(x.dataset.opcion);
            x.disabled = true;
            if (i === q.correcta) x.classList.add('es-correcta');
            else if (i === elegida) x.classList.add('es-incorrecta');
        });

        const fin = n + 1 >= N_DIA;
        const retro = document.createElement('div');
        retro.className = 'trivia__retro ' + (ok ? 'es-bien' : 'es-mal');
        retro.innerHTML =
            '<p><strong>' + (ok ? '¡Correcto! +' + POR_ACIERTO + ' tokens' : 'Era: ' + escapar(q.opciones[q.correcta])) + '</strong></p>' +
            '<p>' + escapar(q.dato) + '</p>' +
            '<button class="boton-chico" type="button" data-siguiente>' + (fin ? 'Ver resultado' : 'Siguiente pregunta →') + '</button>';
        contTrivia.appendChild(retro);
        retro.querySelector('button').focus();
    });


    /* =====================================================
       3. LOGROS (la lista está en js/logros.js)
       ===================================================== */

    function pintarLogros() {
        if (typeof Logros === 'undefined' || !document.getElementById('listaLogros')) return;
        const obtenidos = Logros.obtenidos();
        const total = Logros.LISTA.length;
        const n = Logros.LISTA.filter(function (l) { return obtenidos[l.id]; }).length;
        document.getElementById('cuentaLogros').textContent = n + ' de ' + total;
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
    if (typeof Logros !== 'undefined') Logros.alCambiar(pintarLogros);


    /* ---------- Arranque ---------- */
    dibujarRueda();
    pintarTabla();
    revisarRed();
    pintarLogros();

    // Si la persona vuelve a la pestaña otro día, se actualiza
    document.addEventListener('visibilitychange', function () {
        if (!document.hidden && !girando && !mostrandoRespuesta) { pintarRuleta(); pintarTrivia(); }
    });

})();
