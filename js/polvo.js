/* =========================================================
   ONIRIA · POLVO DE SUEÑOS (portada)
   ---------------------------------------------------------
   Partículas de luz que flotan sobre la ciudad:
   - suben despacio y titilan;
   - se apartan del puntero y brillan más cerca de él;
   - de vez en cuando cruza una estrella fugaz;
   - Polvo.atraer(true) las arremolina hacia la "puerta" de la escena
     (lo usan los botones principales al pasar el mouse).

   Se usa con un <canvas id="polvo">. Si el canvas trae
   data-puerta-x / data-puerta-y (0 a 1), esa es la puerta de esa página;
   data-apretar dice qué tanto se cierra el remolino (0.75 por defecto;
   negativo = se abre en un anillo más ancho).

   LO QUE PUEDES EDITAR: los valores de CONFIG_POLVO.
   Si el sistema pide reducir movimiento, no se dibuja nada.
   ========================================================= */

const CONFIG_POLVO = {
    densidad: 8000,          // px² de pantalla por partícula (más chico = más partículas)
    minimo: 60,
    maximo: 190,
    radioPuntero: 170,       // px alrededor del mouse donde empujan
    empuje: 70,              // px máximos que se apartan
    puerta: { x: 0.69, y: 0.77 },          // hacia dónde se arremolinan (pantalla horizontal): escalinata del castillo
    puertaVertical: { x: 0.45, y: 0.80 },  // en pantalla vertical
    colores: [[255, 255, 255], [244, 215, 123], [184, 167, 232], [160, 205, 255]]
};

const Polvo = (function () {

    const lienzo = document.getElementById('polvo');
    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const vacio = { atraer: function () {} };

    if (!lienzo || reducir || !lienzo.getContext) {
        if (lienzo) lienzo.remove();
        return vacio;
    }

    const ctx = lienzo.getContext('2d');
    let ancho = 0, alto = 0, dpr = 1;
    let particulas = [];
    let raton = { x: -9999, y: -9999 };      // en coordenadas de la ventana
    let caja = { left: 0, top: 0, bottom: 0 };
    const fijo = getComputedStyle(lienzo).position === 'fixed';
    let atraccion = 0, atraer = false;
    let estrella = null, proximaEstrella = 3000;
    let ultimo = 0, corriendo = false, tiempo = 0;
    // En celulares y tabletas: menos partículas y 30 cuadros por segundo (ahorra batería)
    const ligero = window.matchMedia('(pointer: coarse)').matches || window.innerWidth < 820;
    // Modo ligero (js/ligero.js, equipos modestos): además, menos de la mitad de partículas
    const modoLigero = document.documentElement.classList.contains('ligero');
    const saltarCuadros = ligero || modoLigero;
    let saltar = false;

    // Un "sprite" (círculo de luz difuminado) por color: dibujarlo es muy barato
    const sprites = CONFIG_POLVO.colores.map(function (c) {
        const s = document.createElement('canvas');
        s.width = s.height = 64;
        const g = s.getContext('2d');
        const gr = g.createRadialGradient(32, 32, 0, 32, 32, 32);
        const rgb = c.join(',');
        gr.addColorStop(0, 'rgba(' + rgb + ',1)');
        gr.addColorStop(0.2, 'rgba(' + rgb + ',0.92)');
        gr.addColorStop(0.5, 'rgba(' + rgb + ',0.3)');
        gr.addColorStop(1, 'rgba(' + rgb + ',0)');
        g.fillStyle = gr;
        g.fillRect(0, 0, 64, 64);
        return s;
    });

    function azar(a, b) { return a + Math.random() * (b - a); }

    function nueva(y) {
        return {
            bx: Math.random() * ancho,
            by: y != null ? y : Math.random() * alto,
            ox: 0, oy: 0,                       // desplazamiento por el puntero
            r: Math.random() < 0.14 ? azar(2.4, 3.8) : azar(1, 2.1),
            c: Math.random() < 0.45 ? 0 : 1 + Math.floor(Math.random() * 3),
            fase: Math.random() * Math.PI * 2,
            titila: azar(0.6, 2.2),
            sube: azar(4, 16),                  // px por segundo
            ondea: azar(6, 22),
            alfa: azar(0.5, 1),
            // para el remolino hacia la puerta
            retraso: Math.random() * 0.45,
            orbita: azar(18, 190),
            angulo: Math.random() * Math.PI * 2,
            giro: azar(0.6, 1.8) * (Math.random() < 0.5 ? -1 : 1)
        };
    }

    function medir() {
        const antes = { ancho: ancho, alto: alto };
        ancho = lienzo.clientWidth || window.innerWidth;
        alto = lienzo.clientHeight || window.innerHeight;
        dpr = Math.min(window.devicePixelRatio || 1, modoLigero ? 1 : ligero ? 1.25 : 2);
        // En pantallas enormes (4K, proyectores) el lienzo no pasa de ~2560 × 1440 píxeles reales:
        // el polvo se ve igual y no le quita memoria de video a la escena
        dpr = Math.min(dpr, Math.sqrt(2560 * 1440 / Math.max(1, ancho * alto)));
        lienzo.width = Math.round(ancho * dpr);
        lienzo.height = Math.round(alto * dpr);
        ctx.setTransform(dpr, 0, 0, dpr, 0, 0);

        const minimo = ligero ? Math.round(CONFIG_POLVO.minimo * 0.7) : CONFIG_POLVO.minimo;
        let cuantas = Math.max(minimo, Math.min(CONFIG_POLVO.maximo, Math.round(ancho * alto / CONFIG_POLVO.densidad)));
        if (modoLigero) cuantas = Math.round(cuantas * 0.4);
        if (!particulas.length) {
            for (let i = 0; i < cuantas; i++) particulas.push(nueva());
        } else {
            // Reescalar las que ya existen y ajustar la cantidad
            particulas.forEach(function (p) {
                p.bx *= ancho / (antes.ancho || ancho);
                p.by *= alto / (antes.alto || alto);
            });
            while (particulas.length < cuantas) particulas.push(nueva());
            particulas.length = cuantas;
        }
    }

    function puerta() {
        const d = lienzo.dataset;
        if (d.puertaX) return { x: parseFloat(d.puertaX) * ancho, y: parseFloat(d.puertaY || 0.5) * alto };
        const p = alto > ancho ? CONFIG_POLVO.puertaVertical : CONFIG_POLVO.puerta;
        return { x: p.x * ancho, y: p.y * alto };
    }

    function suave(t) { return t * t * (3 - 2 * t); }

    function dibujar(ahora) {
        if (saltarCuadros) {
            saltar = !saltar;
            if (saltar) {
                if (debeCorrer()) requestAnimationFrame(dibujar); else { corriendo = false; ultimo = 0; }
                return;
            }
        }
        const dt = Math.min(0.07, (ahora - (ultimo || ahora)) / 1000);
        ultimo = ahora;
        tiempo += dt;

        // La atracción sube y baja poco a poco
        atraccion += ((atraer ? 1 : 0) - atraccion) * Math.min(1, dt * (atraer ? 1.4 : 2.2));

        ctx.clearRect(0, 0, ancho, alto);
        ctx.globalCompositeOperation = 'lighter';

        const R = CONFIG_POLVO.radioPuntero;
        const P = puerta();
        const apretar = lienzo.dataset.apretar ? parseFloat(lienzo.dataset.apretar) : 0.75;
        caja = lienzo.getBoundingClientRect();
        const mx = raton.x - caja.left, my = raton.y - caja.top;

        for (let i = 0; i < particulas.length; i++) {
            const p = particulas[i];

            // Deriva: sube y ondea
            p.by -= p.sube * dt;
            if (p.by < -20) { Object.assign(p, nueva(alto + 20)); }
            const ondeo = Math.sin(tiempo * 0.4 + p.fase) * p.ondea;
            let x = p.bx + ondeo;
            let y = p.by;

            // Empuje del puntero (con resorte, para que regresen suave)
            const dx = x + p.ox - mx;
            const dy = y + p.oy - my;
            const d = Math.sqrt(dx * dx + dy * dy) || 1;
            let objX = 0, objY = 0, cerca = 0;
            if (d < R) {
                cerca = 1 - d / R;
                const f = cerca * cerca * CONFIG_POLVO.empuje;
                objX = dx / d * f;
                objY = dy / d * f;
            }
            p.ox += (objX - p.ox) * Math.min(1, dt * 7);
            p.oy += (objY - p.oy) * Math.min(1, dt * 7);
            x += p.ox;
            y += p.oy;

            // Remolino hacia la puerta del edificio
            if (atraccion > 0.001) {
                const k = suave(Math.max(0, Math.min(1, (atraccion - p.retraso) / (1 - p.retraso))));
                p.angulo += p.giro * dt * (0.6 + k * 1.6);
                const orb = p.orbita * (1 - k * apretar);
                const tx = P.x + Math.cos(p.angulo) * orb;
                const ty = P.y + Math.sin(p.angulo) * orb * 0.55;
                x += (tx - x) * k;
                y += (ty - y) * k;
                cerca = Math.max(cerca, k * 0.6);
            }

            const parpadeo = 0.55 + 0.45 * Math.sin(tiempo * p.titila + p.fase);
            const brillo = 1 + cerca * 1.6;
            const tam = p.r * 10 * brillo;
            ctx.globalAlpha = Math.min(1, p.alfa * parpadeo * (1 + cerca));
            ctx.drawImage(sprites[p.c], x - tam / 2, y - tam / 2, tam, tam);
        }

        // Halo suave alrededor del puntero
        if (raton.x > -999) {
            ctx.globalAlpha = 0.07;
            ctx.drawImage(sprites[2], mx - R, my - R, R * 2, R * 2);
        }

        // Estrella fugaz de vez en cuando
        proximaEstrella -= dt * 1000;
        if (!estrella && proximaEstrella <= 0) {
            estrella = { x: azar(ancho * 0.35, ancho * 1.05), y: azar(-10, alto * 0.18), vida: 0, dur: azar(0.7, 1.1), largo: azar(110, 200) };
            proximaEstrella = azar(5000, 11000);
        }
        if (estrella) {
            estrella.vida += dt;
            const t = estrella.vida / estrella.dur;
            if (t >= 1) {
                estrella = null;
            } else {
                const vx = -0.86, vy = 0.5;            // dirección: hacia abajo a la izquierda
                const recorrido = Math.min(ancho, 900) * t;
                const cx = estrella.x + vx * recorrido;
                const cy = estrella.y + vy * recorrido;
                const a = Math.sin(t * Math.PI);
                const g = ctx.createLinearGradient(cx, cy, cx - vx * estrella.largo, cy - vy * estrella.largo);
                g.addColorStop(0, 'rgba(255,246,214,' + (0.9 * a) + ')');
                g.addColorStop(1, 'rgba(255,246,214,0)');
                ctx.globalAlpha = 1;
                ctx.strokeStyle = g;
                ctx.lineWidth = 1.6;
                ctx.lineCap = 'round';
                ctx.beginPath();
                ctx.moveTo(cx, cy);
                ctx.lineTo(cx - vx * estrella.largo, cy - vy * estrella.largo);
                ctx.stroke();
                ctx.globalAlpha = a;
                ctx.drawImage(sprites[1], cx - 9, cy - 9, 18, 18);
            }
        }

        ctx.globalAlpha = 1;
        ctx.globalCompositeOperation = 'source-over';

        if (debeCorrer()) requestAnimationFrame(dibujar);
        else { corriendo = false; ultimo = 0; }
    }

    // Se duerme si la pestaña está oculta o si el canvas ya no se ve
    function debeCorrer() {
        if (document.hidden) return false;
        if (fijo) return window.scrollY < window.innerHeight * 1.4;
        const r = lienzo.getBoundingClientRect();
        return r.bottom > 0 && r.top < window.innerHeight;
    }

    function despertar() {
        if (corriendo || !debeCorrer()) return;
        corriendo = true;
        requestAnimationFrame(dibujar);
    }

    window.addEventListener('pointermove', function (e) {
        raton.x = e.clientX;
        raton.y = e.clientY;
    }, { passive: true });
    window.addEventListener('pointerdown', function (e) {
        raton.x = e.clientX;
        raton.y = e.clientY;
    }, { passive: true });
    document.addEventListener('pointerleave', function () { raton.x = raton.y = -9999; });
    window.addEventListener('pointerup', function (e) {
        if (e.pointerType !== 'mouse') raton.x = raton.y = -9999;
    });
    window.addEventListener('blur', function () { raton.x = raton.y = -9999; });

    let espera;
    window.addEventListener('resize', function () {
        clearTimeout(espera);
        espera = setTimeout(medir, 120);
    });
    window.addEventListener('scroll', despertar, { passive: true });
    document.addEventListener('visibilitychange', despertar);

    medir();
    despertar();

    return {
        atraer: function (si) { atraer = !!si; despertar(); }
    };

})();
