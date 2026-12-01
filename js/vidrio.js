/* =========================================================
   ONIRIA · VIDRIO LÍQUIDO
   ---------------------------------------------------------
   Hace que las superficies de vidrio (ver css/base.css) se adapten
   a la imagen que tienen detrás:
   1. Mira el fondo debajo de cada superficie (cuadrícula de 5 × 3).
   2. Ajusta qué tan denso es el tinte y cuánto color deja pasar,
      y revisa que el texto se lea (contraste 4.5:1).
   3. En Chrome/Edge agrega la "lente": el borde se curva como
      una losa gruesa de vidrio y separa un poco los colores.
   4. Aplica el ajuste de vidrio que la persona eligió en su menú.

   LO ÚNICO QUE PODRÍAS EDITAR es la lista SUPERFICIES:
   - selector: qué elemento es de vidrio.
   - fondo:    de dónde sale la imagen que tiene detrás
               (elementos <img> o con background-image). null = no se
               puede leer (por ejemplo, 3D o video): usa el tinte denso.
   - velo:     color que la página pone encima del fondo (opcional).
   - lente:    true para curvar el borde (solo superficies quietas).
   - fila:     superficies vecinas que deben verse iguales.
   ========================================================= */

const SUPERFICIES = [
    { selector: '.portada-nav, .portada-acceso', fondo: ['.escena img'], lente: false, fila: 'barra' },
    { selector: '.boton-cristal',           fondo: ['.escena img'], velo: 'rgba(9, 11, 21, 0.45)', lente: false },
    { selector: '.destacado__panel',        fondo: ['.destacado__texto'], velo: 'rgba(17, 22, 43, 0.3)', lente: true },
    { selector: '.destacado__mensaje',      fondo: ['.destacado__texto'], velo: 'rgba(17, 22, 43, 0.3)', lente: false },
    { selector: '.fabrica-mision .vidrio',  fondo: ['.fabrica-mision'], lente: true, fila: 'mision' },
    { selector: '.lab-panel--trivia, .lab-panel--logros, .lab-panel--avatar', fondo: ['.laboratorio'], velo: 'rgba(17, 22, 43, 0.7)', lente: true },
    { selector: '.lab-panel--ruleta, .lab-panel--juego, .perfil-historial', fondo: ['.laboratorio'], velo: 'rgba(17, 22, 43, 0.7)', lente: false },   // la rueda gira adentro
    { selector: '.reproducir',              fondo: null, lente: false }
];


/* ---------- A partir de aquí no hace falta editar ---------- */

(function () {

    // En modo ligero (js/ligero.js) el vidrio es un tinte fijo: no hace falta leer el fondo
    if (document.documentElement.classList.contains('ligero')) return;

    const CLAVE_AJUSTE = 'oniria-vidrio-ajuste-oscuro';   // un valor por tema (Oniria solo tiene oscuro)
    const CLAVE_MEMORIA = 'oniria-vidrio-memoria';
    const TINTE = [17, 22, 43];
    const FONDO_PAGINA = [17, 22, 43];
    const MENOS_TRANSPARENCIA = window.matchMedia('(prefers-reduced-transparency: reduce)');
    const COLORES_FORZADOS = window.matchMedia('(forced-colors: active)');

    function leer(clave, porDefecto) {
        try { const t = localStorage.getItem(clave); return t === null ? porDefecto : JSON.parse(t); }
        catch (e) { return porDefecto; }
    }
    function guardar(clave, valor) {
        try { localStorage.setItem(clave, JSON.stringify(valor)); } catch (e) { }
    }

    const raiz = document.documentElement;
    const estilosRaiz = getComputedStyle(raiz);
    const ALFA_DELGADO = parseFloat(estilosRaiz.getPropertyValue('--vl-alfa-delgado')) || 0.16;
    const ALFA_DENSO = parseFloat(estilosRaiz.getPropertyValue('--vl-alfa-denso')) || 0.38;
    const BRILLO = parseFloat(estilosRaiz.getPropertyValue('--vl-brillo')) || 0.8;


    /* =====================================================
       1. AJUSTE DE LA PERSONA (0 a 1.5)
       ===================================================== */

    let ajuste = Number(leer(CLAVE_AJUSTE, 1));
    if (!(ajuste >= 0 && ajuste <= 1.5)) ajuste = 1;
    raiz.style.setProperty('--vl-ajuste', ajuste);

    const control = document.getElementById('ajusteVidrio');
    if (control) {
        control.value = ajuste;
        control.addEventListener('input', function () {
            ajuste = Number(control.value);
            raiz.style.setProperty('--vl-ajuste', ajuste);
            guardar(CLAVE_AJUSTE, ajuste);
        });
    }


    /* =====================================================
       2. LEER EL FONDO
       ===================================================== */

    const imagenes = new Map();   // src → { datos, ancho, alto, natW, natH }

    function cargarImagen(src) {
        if (imagenes.has(src)) return imagenes.get(src);
        const promesa = new Promise(function (resolver) {
            const img = new Image();
            img.onload = async function () {
                const escala = Math.min(1, 240 / img.naturalWidth);
                const w = Math.max(1, Math.round(img.naturalWidth * escala));
                const h = Math.max(1, Math.round(img.naturalHeight * escala));
                // Se decodifica ya pequeña y fuera del hilo principal (no traba la página)
                let fuente = img;
                if (window.createImageBitmap && window.fetch) {
                    // Desde el archivo (no desde la imagen) el navegador decodifica en segundo plano
                    try {
                        const archivo = await (await fetch(src, { cache: 'force-cache' })).blob();
                        fuente = await createImageBitmap(archivo, { resizeWidth: w, resizeHeight: h, resizeQuality: 'low' });
                    } catch (e) { fuente = img; }
                }
                const lienzo = document.createElement('canvas');
                lienzo.width = w; lienzo.height = h;
                const ctx = lienzo.getContext('2d', { willReadFrequently: true });
                ctx.drawImage(fuente, 0, 0, w, h);
                if (fuente.close) fuente.close();
                try {
                    resolver({ datos: ctx.getImageData(0, 0, w, h).data, ancho: w, alto: h, natW: img.naturalWidth, natH: img.naturalHeight });
                } catch (e) { resolver(null); }   // imagen de otro origen: no se puede leer
            };
            img.onerror = function () { resolver(null); };
            img.src = src;
        });
        imagenes.set(src, promesa);
        return promesa;
    }

    function porcentaje(valor, libre) {
        if (/%$/.test(valor)) return parseFloat(valor) / 100 * libre;
        if (/px$/.test(valor)) return parseFloat(valor);
        if (valor === 'left' || valor === 'top') return 0;
        if (valor === 'right' || valor === 'bottom') return libre;
        return libre / 2;
    }

    // Convierte un elemento de fondo en "capas": dónde se dibuja su imagen en la pantalla
    async function capasDe(elemento) {
        const estilo = getComputedStyle(elemento);

        if (elemento.tagName === 'IMG') {
            const src = elemento.currentSrc || elemento.src;
            const datos = await cargarImagen(src);
            if (!datos) return null;
            const r = elemento.getBoundingClientRect();
            const ajusteObj = estilo.objectFit;
            const pos = estilo.objectPosition.split(' ');
            let escalaX, escalaY;
            if (ajusteObj === 'fill') { escalaX = r.width / datos.natW; escalaY = r.height / datos.natH; }
            else {
                const e = ajusteObj === 'contain' ? Math.min(r.width / datos.natW, r.height / datos.natH) : Math.max(r.width / datos.natW, r.height / datos.natH);
                escalaX = escalaY = e;
            }
            const dw = datos.natW * escalaX, dh = datos.natH * escalaY;
            return [{ img: datos, x: r.left + porcentaje(pos[0], r.width - dw), y: r.top + porcentaje(pos[1] || '50%', r.height - dh), w: dw, h: dh }];
        }

        // Elemento con background-image (usamos la capa que es url(...))
        const capas = estilo.backgroundImage.split(/,(?![^(]*\))/);
        const indice = capas.findIndex(function (c) { return /url\(/.test(c); });
        if (indice < 0) return null;
        const src = capas[indice].match(/url\(["']?([^"')]+)["']?\)/)[1];
        const datos = await cargarImagen(src);
        if (!datos) return null;

        function tomar(prop) { const v = estilo[prop].split(','); return (v[indice] || v[0]).trim(); }
        const fijo = tomar('backgroundAttachment') === 'fixed';
        const r = fijo ? { left: 0, top: 0, width: window.innerWidth, height: window.innerHeight } : elemento.getBoundingClientRect();
        const tam = tomar('backgroundSize');
        let e;
        if (tam === 'contain') e = Math.min(r.width / datos.natW, r.height / datos.natH);
        else if (tam === 'cover') e = Math.max(r.width / datos.natW, r.height / datos.natH);
        else e = 1;
        const dw = datos.natW * e, dh = datos.natH * e;
        const pos = tomar('backgroundPosition').split(' ');
        return [{ img: datos, x: r.left + porcentaje(pos[0], r.width - dw), y: r.top + porcentaje(pos[1] || '50%', r.height - dh), w: dw, h: dh }];
    }

    function colorEn(capa, x, y) {
        const u = (x - capa.x) / capa.w, v = (y - capa.y) / capa.h;
        if (u < 0 || u >= 1 || v < 0 || v >= 1) return null;
        const px = Math.floor(u * capa.img.ancho), py = Math.floor(v * capa.img.alto);
        const k = (py * capa.img.ancho + px) * 4;
        const d = capa.img.datos;
        return [d[k], d[k + 1], d[k + 2], d[k + 3] / 255];
    }

    function rgbaDeTexto(t) {
        const m = t && t.match(/[\d.]+/g);
        return m ? [Number(m[0]), Number(m[1]), Number(m[2]), m[3] === undefined ? 1 : Number(m[3])] : null;
    }

    function luminancia(c) { return (0.299 * c[0] + 0.587 * c[1] + 0.114 * c[2]) / 255; }

    // Luminancia relativa (WCAG) para revisar el contraste
    function lumRelativa(c) {
        const l = c.map(function (v) { v /= 255; return v <= 0.03928 ? v / 12.92 : Math.pow((v + 0.055) / 1.055, 2.4); });
        return 0.2126 * l[0] + 0.7152 * l[1] + 0.0722 * l[2];
    }
    function contraste(a, b) {
        const la = lumRelativa(a), lb = lumRelativa(b);
        return (Math.max(la, lb) + 0.05) / (Math.min(la, lb) + 0.05);
    }


    /* =====================================================
       3. DECIDIR EL TINTE DE CADA SUPERFICIE
       ===================================================== */

    async function analizar(sup, el) {
        if (!sup.fondo) return null;   // fondo ilegible → se queda el tinte denso

        let capas = [];
        for (const sel of sup.fondo) {
            const elementos = document.querySelectorAll(sel);
            for (const f of elementos) {
                const c = await capasDe(f);
                if (c) capas = capas.concat(c);
            }
        }
        if (!capas.length) return null;
        const velo = rgbaDeTexto(sup.velo);

        const r = el.getBoundingClientRect();
        const muestras = [];
        for (let j = 0; j < 3; j++) {
            for (let i = 0; i < 5; i++) {
                const x = r.left + (i + 0.5) / 5 * r.width;
                const y = r.top + (j + 0.5) / 3 * r.height;
                let color = FONDO_PAGINA.slice();
                capas.forEach(function (capa) {
                    const c = colorEn(capa, x, y);
                    if (!c) return;
                    for (let k = 0; k < 3; k++) color[k] = c[k] * c[3] + color[k] * (1 - c[3]);
                });
                if (velo) for (let k = 0; k < 3; k++) color[k] = velo[k] * velo[3] + color[k] * (1 - velo[3]);
                muestras.push(color);
            }
        }

        // Quitamos los dos más oscuros y los dos más brillantes
        muestras.sort(function (a, b) { return luminancia(a) - luminancia(b); });
        const resto = muestras.slice(2, -2);
        const promedio = [0, 1, 2].map(function (k) { return resto.reduce(function (s, c) { return s + c[k]; }, 0) / resto.length; });
        const L = luminancia(promedio);
        const textura = luminancia(resto[resto.length - 1]) - luminancia(resto[0]);
        const croma = (Math.max.apply(null, promedio) - Math.min.apply(null, promedio)) / 255;

        // Tinta clara: entre más brillante el fondo, más denso el vidrio
        const densidad = Math.min(1, Math.max(0, 0.55 * L + 0.7 * textura + 0.3 * croma));
        let alfa = ALFA_DELGADO + (ALFA_DENSO - ALFA_DELGADO) * densidad;
        const sat = 1.6 * Math.max(0.45, 1 - 0.75 * croma);

        // Contraste del texto (con su color real) sobre el punto MÁS brillante del fondo:
        // si no llega a 4.5:1, subimos la densidad (nunca bajamos la tinta)
        const peor = muestras[muestras.length - 1];
        const tinta = rgbaDeTexto(getComputedStyle(el).color) || [255, 255, 255, 0.94];
        function vidrioSobre(a) { return [0, 1, 2].map(function (k) { return TINTE[k] * a + peor[k] * BRILLO * (1 - a); }); }
        while (alfa < 0.92) {
            const debajo = vidrioSobre(alfa);
            const texto = [0, 1, 2].map(function (k) { return tinta[k] * tinta[3] + debajo[k] * (1 - tinta[3]); });
            if (contraste(texto, debajo) >= 4.5) break;
            alfa += 0.02;
        }

        return { alfa: Math.min(0.92, alfa), sat: sat, L: L, textura: textura, croma: croma };
    }

    const memoria = leer(CLAVE_MEMORIA, {});

    function aplicar(el, clave, valores) {
        const antes = getComputedStyle(el);
        const alfaAntes = parseFloat(antes.getPropertyValue('--vl-alfa'));
        const satAntes = parseFloat(antes.getPropertyValue('--vl-sat'));
        el.style.setProperty('--vl-alfa', valores.alfa.toFixed(3));
        el.style.setProperty('--vl-sat', valores.sat.toFixed(3));

        // Se desliza al nuevo valor en lugar de saltar
        if (el.animate && !isNaN(alfaAntes) && (Math.abs(alfaAntes - valores.alfa) > 0.01 || Math.abs(satAntes - valores.sat) > 0.02)) {
            try {
                el.animate(
                    [{ '--vl-alfa': alfaAntes, '--vl-sat': satAntes }, { '--vl-alfa': valores.alfa, '--vl-sat': valores.sat }],
                    { duration: 600, easing: 'ease' }
                );
            } catch (e) { }
        }
        memoria[clave] = { alfa: +valores.alfa.toFixed(3), sat: +valores.sat.toFixed(3) };
        guardar(CLAVE_MEMORIA, memoria);
    }


    /* =====================================================
       4. LENTE DEL BORDE (solo Chrome/Edge)
       ===================================================== */

    const esChromium = !!(navigator.userAgentData && navigator.userAgentData.brands &&
        navigator.userAgentData.brands.some(function (b) { return /Chromium/.test(b.brand); }));
    const LENTE_POSIBLE = esChromium && window.CSS && CSS.supports('backdrop-filter', 'url(#a)');
    const mapas = new Map();   // "ancho×alto×radio×borde" → dataURL ya decodificado
    let contadorFiltros = 0;

    function radioDe(el, w, h) {
        const v = getComputedStyle(el).borderTopLeftRadius.split(' ')[0];
        const r = /%$/.test(v) ? parseFloat(v) / 100 * Math.min(w, h) : parseFloat(v) || 0;
        return Math.min(r, w / 2, h / 2);
    }

    // Mapa de desplazamiento: rojo = horizontal, verde = vertical, 128 = nada
    function dibujarMapa(w, h, radio, borde) {
        const lienzo = document.createElement('canvas');
        lienzo.width = w; lienzo.height = h;
        const ctx = lienzo.getContext('2d', { willReadFrequently: true });
        // Todo empieza neutro (128 = no se mueve); solo calculamos la franja del borde
        ctx.fillStyle = 'rgb(128,128,128)';
        ctx.fillRect(0, 0, w, h);
        const img = ctx.getImageData(0, 0, w, h);
        const d = img.data;
        const maximo = 1.1 * borde;
        const mitadW = w / 2, mitadH = h / 2;

        // Para la dirección usamos una esquina al menos tan ancha como el borde:
        // así la curva gira suave en la esquina en lugar de hacer una "costura" diagonal
        const radioGiro = Math.min(Math.max(radio, borde), mitadW, mitadH);
        const franja = Math.ceil(Math.max(borde, radioGiro)) + 1;

        for (let y = 0; y < h; y++) {
            const filaCompleta = y < franja || y >= h - franja;
            for (let x = 0; x < w; x++) {
                // En el centro del panel no hay curva: saltamos directo al otro borde
                if (!filaCompleta && x === franja && w - franja > franja) { x = w - franja - 1; continue; }
                const px = x + 0.5 - mitadW, py = y + 0.5 - mitadH;
                const ax = Math.abs(px), ay = Math.abs(py);

                // ¿Está dentro de la forma real (la misma esquina que dibuja el CSS)?
                const qx = ax - (mitadW - radio), qy = ay - (mitadH - radio);
                const fuera = qx > 0 && qy > 0 ? Math.hypot(qx, qy) > radio : (ax > mitadW || ay > mitadH);

                let dist = -1, nx = 0, ny = 0;
                if (!fuera) {
                    const gx = ax - (mitadW - radioGiro), gy = ay - (mitadH - radioGiro);
                    if (gx > 0 && gy > 0) {
                        const largo = Math.hypot(gx, gy);
                        dist = Math.max(0, radioGiro - largo);
                        nx = -Math.sign(px) * gx / largo;
                        ny = -Math.sign(py) * gy / largo;
                    } else {
                        const dx = mitadW - ax, dy = mitadH - ay;
                        if (dx < dy) { dist = dx; nx = -Math.sign(px); }
                        else { dist = dy; ny = -Math.sign(py); }
                    }
                }
                let m = 0;
                if (dist >= 0 && dist < borde) m = 1.1 * borde * Math.pow(1 - dist / borde, 2.6);
                const k = (y * w + x) * 4;
                d[k] = Math.round(255 * (0.5 + nx * m / (2 * maximo)));
                d[k + 1] = Math.round(255 * (0.5 + ny * m / (2 * maximo)));
                d[k + 2] = 128;
                d[k + 3] = 255;
            }
        }
        ctx.putImageData(img, 0, 0);
        return lienzo.toDataURL('image/png');
    }

    async function mapaPara(w, h, radio, borde) {
        const clave = w + '×' + h + '×' + Math.round(radio) + '×' + borde;
        if (!mapas.has(clave)) {
            mapas.set(clave, (async function () {
                const url = dibujarMapa(w, h, radio, borde);
                const img = new Image();
                img.src = url;
                try { await img.decode(); } catch (e) { }
                return url;
            })());
        }
        return mapas.get(clave);
    }

    async function ponerLente(el, estado) {
        if (!LENTE_POSIBLE || MENOS_TRANSPARENCIA.matches || COLORES_FORZADOS.matches) return;
        const w = Math.round(el.offsetWidth), h = Math.round(el.offsetHeight);
        if (w < 32 || h < 32) { el.style.removeProperty('--vl-lente'); return; }
        if (getComputedStyle(el).willChange !== 'auto') return;

        const borde = Math.max(4, Math.round(Math.min(44, Math.min(w, h) / 3.5)));
        const radio = radioDe(el, w, h);
        const url = await mapaPara(w, h, radio, borde);
        const escala = 2 * 1.1 * borde;

        if (!estado.svg) {
            estado.id = 'vl-lente-' + (++contadorFiltros);
            estado.svg = document.createElementNS('http://www.w3.org/2000/svg', 'svg');
            estado.svg.setAttribute('aria-hidden', 'true');
            estado.svg.setAttribute('width', '0');
            estado.svg.setAttribute('height', '0');
            estado.svg.style.position = 'absolute';
            document.body.appendChild(estado.svg);
        }

        // Tres pasadas: rojo un 15% más lejos, azul un 15% menos (separación de color)
        function pasada(canal, factor) {
            const m = { r: '1 0 0 0 0  0 0 0 0 0  0 0 0 0 0  0 0 0 1 0', g: '0 0 0 0 0  0 1 0 0 0  0 0 0 0 0  0 0 0 1 0', b: '0 0 0 0 0  0 0 0 0 0  0 0 1 0 0  0 0 0 1 0' }[canal];
            return '<feDisplacementMap in="SourceGraphic" in2="mapa" scale="' + (escala * factor).toFixed(1) + '" xChannelSelector="R" yChannelSelector="G" result="d' + canal + '"/>' +
                   '<feColorMatrix in="d' + canal + '" type="matrix" values="' + m + '" result="' + canal + '"/>';
        }
        estado.svg.innerHTML =
            '<filter id="' + estado.id + '" x="0" y="0" width="' + w + '" height="' + h + '" filterUnits="userSpaceOnUse" primitiveUnits="userSpaceOnUse" color-interpolation-filters="sRGB">' +
                '<feImage href="' + url + '" x="0" y="0" width="' + w + '" height="' + h + '" preserveAspectRatio="none" result="mapa"/>' +
                pasada('r', 1.15) + pasada('g', 1) + pasada('b', 0.85) +
                '<feBlend in="r" in2="g" mode="screen" result="rg"/>' +
                '<feBlend in="rg" in2="b" mode="screen"/>' +
            '</filter>';
        el.style.setProperty('--vl-lente', 'url(#' + estado.id + ')');
    }


    /* =====================================================
       5. ARRANQUE: buscar superficies y mantenerlas al día
       ===================================================== */

    const activas = [];   // { sup, el, clave, estado }

    SUPERFICIES.forEach(function (sup, n) {
        document.querySelectorAll(sup.selector).forEach(function (el, i) {
            const clave = n + ':' + i + ':' + location.pathname.split('/').pop();
            // Abrimos con el último valor que tuvo (para que no salte al cargar)
            if (memoria[clave]) {
                el.style.setProperty('--vl-alfa', memoria[clave].alfa);
                el.style.setProperty('--vl-sat', memoria[clave].sat);
            }
            activas.push({ sup: sup, el: el, clave: clave, estado: {} });
        });
    });

    if (!activas.length) return;

    async function actualizar() {
        const resultados = await Promise.all(activas.map(function (a) { return analizar(a.sup, a.el); }));

        // Las superficies de una misma fila comparten decisión
        const filas = {};
        activas.forEach(function (a, k) {
            const r = resultados[k];
            if (!r || !a.sup.fila) return;
            const f = filas[a.sup.fila] || (filas[a.sup.fila] = { alfa: 0, sat: 0, n: 0 });
            f.alfa = Math.max(f.alfa, r.alfa);
            f.sat += r.sat; f.n++;
        });

        activas.forEach(function (a, k) {
            let r = resultados[k];
            if (!r) return;
            if (a.sup.fila && filas[a.sup.fila]) r = { alfa: filas[a.sup.fila].alfa, sat: filas[a.sup.fila].sat / filas[a.sup.fila].n };
            aplicar(a.el, a.clave, r);
        });
    }

    // La lente espera a que la superficie termine de aparecer (data-aparecer) y no se mueva
    function cuandoQuieta(el) {
        return new Promise(function (resolver) {
            if (!el.hasAttribute('data-aparecer') || el.classList.contains('visible')) { resolver(); return; }
            const obs = new MutationObserver(function () {
                if (el.classList.contains('visible')) { obs.disconnect(); setTimeout(resolver, 1000); }
            });
            obs.observe(el, { attributes: true, attributeFilter: ['class'] });
        });
    }

    activas.forEach(function (a) {
        if (!a.sup.lente) return;
        cuandoQuieta(a.el).then(function () { ponerLente(a.el, a.estado); });
    });

    // Volver a mirar cuando cambia el tamaño o la posición
    let espera = null;
    function pronto() {
        clearTimeout(espera);
        espera = setTimeout(actualizar, 150);
    }
    window.addEventListener('resize', pronto);
    window.addEventListener('scroll', pronto, { passive: true });

    if ('ResizeObserver' in window) {
        const tamanos = new WeakMap();
        const obs = new ResizeObserver(function (entradas) {
            entradas.forEach(function (e) {
                const a = activas.find(function (x) { return x.el === e.target; });
                const t = Math.round(e.target.offsetWidth) + 'x' + Math.round(e.target.offsetHeight);
                if (!a || tamanos.get(e.target) === t) return;
                tamanos.set(e.target, t);
                pronto();
                if (a.sup.lente && a.estado.svg) {
                    clearTimeout(a.estado.espera);
                    a.estado.espera = setTimeout(function () { ponerLente(a.el, a.estado); }, 200);
                }
            });
        });
        activas.forEach(function (a) { obs.observe(a.el); });
    }

    MENOS_TRANSPARENCIA.addEventListener && MENOS_TRANSPARENCIA.addEventListener('change', function () { location.reload(); });

    // La primera lectura espera a que el navegador esté desocupado (no compite con la carga)
    function cuandoLibre(f) {
        if ('requestIdleCallback' in window) requestIdleCallback(f, { timeout: 2000 });
        else setTimeout(f, 300);
    }
    if (document.readyState === 'complete') cuandoLibre(actualizar);
    else window.addEventListener('load', function () { cuandoLibre(actualizar); });

})();
