/* =========================================================
   ONIRIA · CAZASUEÑOS (videojuego del Laboratorio)
   ---------------------------------------------------------
   Mueve el atrapasueños con el mouse, el dedo o las flechas.
   - Estrella dorada: +5 · Luna: +15 · Pesadilla: pierdes una vida.
   - 45 segundos y 3 vidas. Cada vez caen más rápido.
   - Premio: 1 token por cada 10 puntos (máximo 12), 3 partidas con
     premio al día (valores en CONFIG_ECONOMIA.juego y .topes.juego).
   Puedes seguir jugando aunque ya no des premio.

   LO QUE PUEDES EDITAR: los valores de JUEGO.
   ========================================================= */

const JUEGO = {
    duracion: 45,       // segundos
    vidas: 3,
    estrella: 5,        // puntos
    luna: 15,
    velocidad: 170,     // px por segundo al inicio (en un lienzo de 960 de ancho)
    aceleracion: 4      // px/s que aumenta cada segundo
};

(function () {

    const lienzo = document.getElementById('juegoLienzo');
    if (!lienzo) return;

    const ctx = lienzo.getContext('2d');
    const pantalla = document.getElementById('juegoPantalla');
    const titulo = document.getElementById('juegoTitulo');
    const texto = document.getElementById('juegoTexto');
    const botonEmpezar = document.getElementById('juegoEmpezar');
    const elPuntos = document.getElementById('juegoPuntos');
    const elVidas = document.getElementById('juegoVidas');
    const elTiempo = document.getElementById('juegoTiempo');
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;

    const W = lienzo.width, H = lienzo.height;
    const CFG = typeof CONFIG_ECONOMIA !== 'undefined' ? CONFIG_ECONOMIA : null;

    let jugando = false, ultimo = 0, reloj = 0;
    let puntos = 0, vidas = JUEGO.vidas, restante = JUEGO.duracion;
    let jugador = { x: W / 2, objetivo: W / 2, ancho: 120 };
    let cosas = [], chispas = [], estrellasFondo = [];
    let siguiente = 0, temblor = 0, teclas = { izq: false, der: false };

    for (let i = 0; i < 70; i++) estrellasFondo.push({ x: Math.random() * W, y: Math.random() * H, r: Math.random() * 1.4 + 0.3, f: Math.random() * 6 });

    function premiosRestantes() {
        if (!CFG || typeof Economia === 'undefined') return 0;
        return Math.max(0, CFG.topes.juego - Economia.usosHoy('juego'));
    }

    function pintarInicio() {
        const quedan = premiosRestantes();
        texto.textContent = quedan
            ? 'Te quedan ' + quedan + ' partida' + (quedan === 1 ? '' : 's') + ' con premio hoy (1 token por cada ' + CFG.juego.puntosPorToken + ' puntos, máximo ' + CFG.juego.maximo + ').'
            : 'Ya usaste tus partidas con premio de hoy. Puedes seguir jugando por diversión.';
    }

    /* ---------- Dibujo ---------- */

    function fondo(t) {
        const g = ctx.createLinearGradient(0, 0, 0, H);
        g.addColorStop(0, '#0d1026');
        g.addColorStop(0.6, '#241d4d');
        g.addColorStop(1, '#3b2a63');
        ctx.fillStyle = g;
        ctx.fillRect(0, 0, W, H);
        estrellasFondo.forEach(function (e) {
            ctx.globalAlpha = 0.35 + 0.35 * Math.sin(t * 1.5 + e.f);
            ctx.fillStyle = '#fff';
            ctx.beginPath(); ctx.arc(e.x, e.y, e.r, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1;
        // Luna grande al fondo
        const halo = ctx.createRadialGradient(W * 0.84, H * 0.2, 10, W * 0.84, H * 0.2, 120);
        halo.addColorStop(0, 'rgba(255, 246, 214, 0.95)');
        halo.addColorStop(0.32, 'rgba(244, 215, 123, 0.55)');
        halo.addColorStop(0.36, 'rgba(244, 215, 123, 0.18)');
        halo.addColorStop(1, 'rgba(244, 215, 123, 0)');
        ctx.fillStyle = halo;
        ctx.beginPath(); ctx.arc(W * 0.84, H * 0.2, 120, 0, Math.PI * 2); ctx.fill();
        // Ciudad
        ctx.fillStyle = '#17142f';
        for (let x = 0, i = 0; x < W; x += 48, i++) {
            const h = 40 + ((i * 37) % 70);
            ctx.fillRect(x, H - h, 44, h);
        }
    }

    function estrella(x, y, r, giro) {
        ctx.save();
        ctx.translate(x, y); ctx.rotate(giro);
        ctx.shadowColor = 'rgba(244, 215, 123, 0.9)'; ctx.shadowBlur = 18;
        ctx.fillStyle = '#f4d77b';
        ctx.beginPath();
        for (let i = 0; i < 10; i++) {
            const rr = i % 2 ? r * 0.45 : r;
            const a = i * Math.PI / 5 - Math.PI / 2;
            ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath(); ctx.fill();
        ctx.restore();
    }

    // La luna creciente se dibuja una vez en su propio lienzo (así no borra el fondo)
    const lunaSprite = (function () {
        const c = document.createElement('canvas');
        c.width = c.height = 80;
        const g = c.getContext('2d');
        g.shadowColor = 'rgba(184, 167, 232, 0.9)'; g.shadowBlur = 16;
        g.fillStyle = '#e8e2ff';
        g.beginPath(); g.arc(40, 40, 20, 0, Math.PI * 2); g.fill();
        g.shadowBlur = 0;
        g.globalCompositeOperation = 'destination-out';
        g.beginPath(); g.arc(49, 36, 17, 0, Math.PI * 2); g.fill();
        return c;
    })();

    function luna(x, y, r) {
        const t = r * 4;
        ctx.drawImage(lunaSprite, x - t / 2, y - t / 2, t, t);
    }

    function pesadilla(x, y, r, t) {
        ctx.save();
        ctx.translate(x, y);
        ctx.shadowColor = 'rgba(255, 63, 120, 0.7)'; ctx.shadowBlur = 16;
        ctx.fillStyle = '#2a0f2e';
        ctx.strokeStyle = '#ff4f86';
        ctx.lineWidth = 2;
        ctx.beginPath();
        for (let i = 0; i < 14; i++) {
            const rr = i % 2 ? r * 0.7 : r * (1 + 0.12 * Math.sin(t * 8 + i));
            const a = i * Math.PI / 7;
            ctx.lineTo(Math.cos(a) * rr, Math.sin(a) * rr);
        }
        ctx.closePath(); ctx.fill(); ctx.stroke();
        ctx.shadowBlur = 0;
        ctx.fillStyle = '#ff4f86';
        ctx.beginPath(); ctx.arc(-r * 0.3, -r * 0.1, r * 0.14, 0, Math.PI * 2); ctx.arc(r * 0.3, -r * 0.1, r * 0.14, 0, Math.PI * 2); ctx.fill();
        ctx.restore();
    }

    function atrapasuenos(x, t) {
        const y = H - 70;
        ctx.save();
        ctx.translate(x, y);
        // Aro
        ctx.shadowColor = 'rgba(244, 215, 123, 0.8)'; ctx.shadowBlur = 18;
        ctx.strokeStyle = '#e5b84b'; ctx.lineWidth = 5;
        ctx.beginPath(); ctx.ellipse(0, 0, jugador.ancho / 2, 26, 0, 0, Math.PI * 2); ctx.stroke();
        ctx.shadowBlur = 0;
        // Red
        ctx.strokeStyle = 'rgba(244, 215, 123, 0.45)'; ctx.lineWidth = 1.2;
        for (let i = 0; i < 6; i++) {
            const a = i * Math.PI / 3 + t * 0.6;
            ctx.beginPath(); ctx.moveTo(0, 0); ctx.lineTo(Math.cos(a) * jugador.ancho / 2, Math.sin(a) * 26); ctx.stroke();
        }
        ctx.beginPath(); ctx.ellipse(0, 0, jugador.ancho / 4, 13, 0, 0, Math.PI * 2); ctx.stroke();
        // Plumas
        ctx.fillStyle = '#b8a7e8';
        [-0.32, 0, 0.32].forEach(function (k, i) {
            const px = k * jugador.ancho, sway = Math.sin(t * 3 + i) * 4;
            ctx.beginPath(); ctx.ellipse(px + sway, 44, 6, 14, 0, 0, Math.PI * 2); ctx.fill();
            ctx.strokeStyle = 'rgba(184, 167, 232, 0.6)';
            ctx.beginPath(); ctx.moveTo(px, 24); ctx.lineTo(px + sway, 32); ctx.stroke();
        });
        ctx.restore();
    }

    /* ---------- Lógica ---------- */

    function soltar() {
        const r = Math.random();
        const tipo = r < 0.62 ? 'estrella' : r < 0.78 ? 'luna' : 'pesadilla';
        cosas.push({
            tipo: tipo,
            x: 40 + Math.random() * (W - 80),
            y: -30,
            r: tipo === 'luna' ? 18 : tipo === 'pesadilla' ? 22 : 16,
            v: (JUEGO.velocidad + reloj * JUEGO.aceleracion) * (0.8 + Math.random() * 0.45),
            giro: Math.random() * 6,
            onda: Math.random() * 6
        });
    }

    function chispazo(x, y, color, n) {
        for (let i = 0; i < n; i++) {
            const a = Math.random() * Math.PI * 2, v = 60 + Math.random() * 180;
            chispas.push({ x: x, y: y, vx: Math.cos(a) * v, vy: Math.sin(a) * v - 60, vida: 0.6, color: color });
        }
    }

    function marcador() {
        elPuntos.textContent = puntos;
        elVidas.textContent = '♥'.repeat(Math.max(0, vidas)) + '♡'.repeat(Math.max(0, JUEGO.vidas - vidas));
        elTiempo.textContent = Math.ceil(restante);
    }

    function cuadro(ahora) {
        if (!jugando) return;
        const dt = Math.min(0.05, (ahora - (ultimo || ahora)) / 1000);
        ultimo = ahora;
        reloj += dt;
        restante -= dt;

        // Movimiento del jugador
        if (teclas.izq) jugador.objetivo -= 620 * dt;
        if (teclas.der) jugador.objetivo += 620 * dt;
        jugador.objetivo = Math.max(jugador.ancho / 2, Math.min(W - jugador.ancho / 2, jugador.objetivo));
        jugador.x += (jugador.objetivo - jugador.x) * Math.min(1, dt * 14);

        // Lluvia de cosas
        siguiente -= dt;
        if (siguiente <= 0) { soltar(); siguiente = Math.max(0.28, 0.75 - reloj * 0.01); }

        const yJ = H - 70;
        cosas = cosas.filter(function (c) {
            c.y += c.v * dt;
            c.x += Math.sin(reloj * 2 + c.onda) * 18 * dt;
            c.giro += dt * 2;
            if (Math.abs(c.y - yJ) < 26 + c.r * 0.5 && Math.abs(c.x - jugador.x) < jugador.ancho / 2 + c.r * 0.4) {
                if (c.tipo === 'pesadilla') {
                    vidas--; temblor = 0.35;
                    chispazo(c.x, c.y, '#ff4f86', 18);
                } else {
                    puntos += c.tipo === 'luna' ? JUEGO.luna : JUEGO.estrella;
                    chispazo(c.x, c.y, c.tipo === 'luna' ? '#e8e2ff' : '#f4d77b', 12);
                }
                marcador();
                return false;
            }
            return c.y < H + 40;
        });

        chispas = chispas.filter(function (p) {
            p.vida -= dt; p.x += p.vx * dt; p.y += p.vy * dt; p.vy += 420 * dt;
            return p.vida > 0;
        });

        // Dibujo
        ctx.save();
        if (temblor > 0 && !reducir) {
            temblor -= dt;
            ctx.translate((Math.random() - 0.5) * 14 * temblor, (Math.random() - 0.5) * 14 * temblor);
        }
        fondo(reloj);
        cosas.forEach(function (c) {
            if (c.tipo === 'estrella') estrella(c.x, c.y, c.r, c.giro);
            else if (c.tipo === 'luna') luna(c.x, c.y, c.r);
            else pesadilla(c.x, c.y, c.r, reloj);
        });
        chispas.forEach(function (p) {
            ctx.globalAlpha = Math.max(0, p.vida / 0.6);
            ctx.fillStyle = p.color;
            ctx.beginPath(); ctx.arc(p.x, p.y, 3, 0, Math.PI * 2); ctx.fill();
        });
        ctx.globalAlpha = 1;
        atrapasuenos(jugador.x, reloj);
        ctx.restore();

        if (Math.floor(restante) !== Math.floor(restante + dt)) marcador();

        if (vidas <= 0 || restante <= 0) { terminar(); return; }
        requestAnimationFrame(cuadro);
    }

    function empezar() {
        puntos = 0; vidas = JUEGO.vidas; restante = JUEGO.duracion; reloj = 0;
        cosas = []; chispas = []; siguiente = 0.3; ultimo = 0;
        jugador.x = jugador.objetivo = W / 2;
        marcador();
        pantalla.hidden = true;
        jugando = true;
        lienzo.focus({ preventScroll: true });
        requestAnimationFrame(cuadro);
    }

    function terminar() {
        jugando = false;
        let premio = 0, nota = '';
        if (premiosRestantes() > 0 && puntos > 0) {
            premio = Math.min(CFG.juego.maximo, Math.floor(puntos / CFG.juego.puntosPorToken));
            if (premio > 0) {
                if (typeof Movimiento !== 'undefined') Movimiento.desde(lienzo);
                const r = Economia.ganar('juego', premio, 'Cazasueños: ' + puntos + ' puntos');
                if (!r.ok) premio = 0;
            } else {
                nota = ' Necesitas al menos ' + CFG.juego.puntosPorToken + ' puntos para ganar tokens.';
            }
        }
        if (puntos >= 100 && typeof Logros !== 'undefined') Logros.desbloquear('cazasuenos');
        titulo.textContent = (vidas <= 0 ? '¡Te alcanzó una pesadilla!' : '¡Se acabó el sueño!') + ' ' + puntos + ' puntos';
        texto.textContent = premio ? 'Ganaste ' + premio + ' token' + (premio === 1 ? '' : 's') + '.' + nota : (nota || '') ;
        if (!premio) { const extra = premiosRestantes() ? '' : ' Ya no quedan partidas con premio hoy, pero puedes seguir jugando.'; texto.textContent = (texto.textContent + extra).trim() || 'Sigue practicando.'; }
        botonEmpezar.textContent = 'Jugar otra vez';
        pantalla.hidden = false;
        botonEmpezar.focus({ preventScroll: true });
    }

    /* ---------- Controles ---------- */

    function aLienzo(clientX) {
        const r = lienzo.getBoundingClientRect();
        return (clientX - r.left) / r.width * W;
    }
    lienzo.addEventListener('pointermove', function (e) { if (jugando) jugador.objetivo = aLienzo(e.clientX); });
    lienzo.addEventListener('pointerdown', function (e) { if (jugando) { jugador.objetivo = aLienzo(e.clientX); lienzo.setPointerCapture(e.pointerId); } });
    lienzo.setAttribute('tabindex', '0');
    window.addEventListener('keydown', function (e) {
        if (!jugando) return;
        if (e.key === 'ArrowLeft' || e.key === 'a') { teclas.izq = true; e.preventDefault(); }
        if (e.key === 'ArrowRight' || e.key === 'd') { teclas.der = true; e.preventDefault(); }
    });
    window.addEventListener('keyup', function (e) {
        if (e.key === 'ArrowLeft' || e.key === 'a') teclas.izq = false;
        if (e.key === 'ArrowRight' || e.key === 'd') teclas.der = false;
    });
    // Si cambias de pestaña a media partida, se pausa el reloj
    document.addEventListener('visibilitychange', function () { ultimo = 0; });

    botonEmpezar.addEventListener('click', empezar);

    // Pantalla inicial dibujada
    fondo(0);
    estrella(W * 0.3, H * 0.35, 20, 0.3);
    luna(W * 0.5, H * 0.25, 22);
    pesadilla(W * 0.7, H * 0.4, 24, 0);
    atrapasuenos(W / 2, 0);
    pintarInicio();
    marcador();
    if (typeof Economia !== 'undefined') Economia.alCambiar(function () { if (!jugando && pantalla.hidden === false && botonEmpezar.textContent === 'Jugar') pintarInicio(); });

})();
