/* =========================================================
   ONIRIA · SONIDO AMBIENTE (portada)
   ---------------------------------------------------------
   Un acorde suave de "sueño" y un viento lejano, generados en el
   navegador (no hay archivo de audio). Empieza apagado: suena solo
   cuando la persona toca el botón de la bocina.

   Ambiente.alternar()        → prende o apaga (devuelve true si suena)
   Ambiente.amortiguar(true)  → el sonido se apaga como detrás de una
                                puerta (al pasar el mouse por "Entrar")

   LO QUE PUEDES EDITAR: NOTAS (frecuencias en Hz) y VOLUMEN.
   ========================================================= */

const Ambiente = (function () {

    // Re mayor con novena: suena abierto y tranquilo
    const NOTAS = [146.83, 220.00, 329.63, 369.99, 554.37];
    const VOLUMEN = 0.32;

    const Contexto = window.AudioContext || window.webkitAudioContext;
    let ctx = null, maestro = null, filtro = null, sonando = false;

    function crear() {
        ctx = new Contexto();

        maestro = ctx.createGain();
        maestro.gain.value = 0;

        // Filtro general: con él "cerramos la puerta" al amortiguar
        filtro = ctx.createBiquadFilter();
        filtro.type = 'lowpass';
        filtro.frequency.value = 2200;
        filtro.Q.value = 0.4;

        // Eco suave para dar espacio
        const eco = ctx.createDelay(1);
        eco.delayTime.value = 0.38;
        const vuelta = ctx.createGain();
        vuelta.gain.value = 0.38;
        const ecoFiltro = ctx.createBiquadFilter();
        ecoFiltro.type = 'lowpass';
        ecoFiltro.frequency.value = 1400;
        eco.connect(ecoFiltro);
        ecoFiltro.connect(vuelta);
        vuelta.connect(eco);

        const mezcla = ctx.createGain();
        mezcla.connect(filtro);
        mezcla.connect(eco);
        vuelta.connect(filtro);
        filtro.connect(maestro);
        maestro.connect(ctx.destination);

        // Cada nota: dos osciladores un poco desafinados que "respiran" lento
        NOTAS.forEach(function (f, i) {
            const voz = ctx.createGain();
            voz.gain.value = 0.05;
            [-5, 5].forEach(function (cents, k) {
                const o = ctx.createOscillator();
                o.type = k ? 'triangle' : 'sine';
                o.frequency.value = f;
                o.detune.value = cents;
                o.connect(voz);
                o.start();
            });
            const lfo = ctx.createOscillator();
            lfo.frequency.value = 0.05 + i * 0.023;
            const prof = ctx.createGain();
            prof.gain.value = 0.04;
            lfo.connect(prof);
            prof.connect(voz.gain);
            lfo.start(ctx.currentTime + i * 0.7);
            voz.connect(mezcla);
        });

        // Viento: ruido café filtrado que va y viene
        const largo = ctx.sampleRate * 4;
        const buf = ctx.createBuffer(1, largo, ctx.sampleRate);
        const datos = buf.getChannelData(0);
        let ultimo = 0;
        for (let i = 0; i < largo; i++) {
            ultimo = (ultimo + 0.02 * (Math.random() * 2 - 1)) / 1.02;
            datos[i] = ultimo * 3.2;
        }
        const ruido = ctx.createBufferSource();
        ruido.buffer = buf;
        ruido.loop = true;
        const banda = ctx.createBiquadFilter();
        banda.type = 'bandpass';
        banda.frequency.value = 420;
        banda.Q.value = 0.8;
        const viento = ctx.createGain();
        viento.gain.value = 0.16;
        const lfoViento = ctx.createOscillator();
        lfoViento.frequency.value = 0.07;
        const profViento = ctx.createGain();
        profViento.gain.value = 220;
        lfoViento.connect(profViento);
        profViento.connect(banda.frequency);
        ruido.connect(banda);
        banda.connect(viento);
        viento.connect(filtro);
        ruido.start();
        lfoViento.start();
    }

    function alternar() {
        if (!Contexto) return false;
        if (!ctx) crear();
        if (ctx.state === 'suspended') ctx.resume();
        sonando = !sonando;
        const ahora = ctx.currentTime;
        maestro.gain.cancelScheduledValues(ahora);
        maestro.gain.setValueAtTime(maestro.gain.value, ahora);
        maestro.gain.linearRampToValueAtTime(sonando ? VOLUMEN : 0, ahora + (sonando ? 2.4 : 0.8));
        return sonando;
    }

    function amortiguar(si) {
        if (!ctx) return;
        const ahora = ctx.currentTime;
        filtro.frequency.cancelScheduledValues(ahora);
        filtro.frequency.setValueAtTime(filtro.frequency.value, ahora);
        filtro.frequency.exponentialRampToValueAtTime(si ? 380 : 2200, ahora + (si ? 0.9 : 1.2));
    }

    // Si la pestaña se oculta, el sonido se pausa
    document.addEventListener('visibilitychange', function () {
        if (!ctx || !sonando) return;
        if (document.hidden) ctx.suspend(); else ctx.resume();
    });

    return { alternar: alternar, amortiguar: amortiguar, disponible: !!Contexto };

})();
