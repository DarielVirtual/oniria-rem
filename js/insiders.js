/* =========================================================
   ONIRIA · INSIDERS (lector con efecto parallax)
   ---------------------------------------------------------
   Cada episodio es una lista de ESCENAS. Cada escena es un
   cuadro hecho de capas (las ilustraciones del equipo) que se
   mueven a distinta velocidad al bajar, y unos textos que pasan
   por encima.

   LO QUE PUEDES EDITAR (lista EPISODIOS):
   - titulo, textos: lo que se lee. Un texto que empieza con «—»
     se pinta como diálogo.
   - capas: de atrás hacia adelante.
       src  → archivo dentro de assets/img/biblioteca/insiders/capN/
       p    → profundidad: 0 = fondo quieto … 1 = muy cerca (se mueve más)
       a    → animación opcional: 'vuelo' 'deriva' 'lluvia' 'parpadeo'
               'respira' 'fuego' 'pop' 'destello' 'flota' 'tiembla'
       x, y, w → solo para capas chicas (cuervos, hojas): posición y
               ancho en % del cuadro
   - tono: 'recuerdo' pinta la escena en sepia.
   - sacude: true → el cuadro tiembla al llegar (golpes, disparos).

   Para agregar un episodio: copia uno, cambia la carpeta (cap3)
   y súbelo también en la lista de capítulos de js/biblioteca.js.
   ========================================================= */

const INSIDERS = {
    titulo: 'Insiders',
    logo: 'assets/img/biblioteca/insiders/logo.webp',
    idBiblioteca: 'insiders',          // el mismo id que en js/biblioteca.js
    creditos: [
        ['Marco Antonio Sánchez Walkup', 'Artista 2D principal'],
        ['Dariel Bárcenas Orozco', 'Dirección de arte y guion'],
        ['Darío Rodríguez Manríquez', 'Coordinación del proyecto'],
        ['Estefani Yudith Maradiaga Cruz', 'Desarrollo']
    ]
};

const EPISODIOS = [

    /* ============ EPISODIO 1 ============ */
    {
        titulo: 'El bosque que murmura',
        banner: 'banner.webp',
        escenas: [
            { portada: true, capas: [
                { src: 'cielo-luna.webp', p: 0 },
                { src: 'cielo-niebla.webp', p: 0.15, a: 'deriva' },
                { src: 'bosque-pinos.webp', p: 0.35 },
                { src: 'cuervo-azul-2.webp', x: 62, y: 16, w: 9, p: 0.5, a: 'vuelo' },
                { src: 'cuervo-azul.webp', x: 20, y: 26, w: 7, p: 0.4, a: 'vuelo' },
                { src: 'bosque-sombras.webp', p: 0.6 },
                { src: 'niebla.webp', p: 0.8, a: 'deriva' }
            ] },
            { capas: [
                { src: 'niebla-exterior.webp', p: 0 },
                { src: 'bosque-niebla.webp', p: 0.25 },
                { src: 'tomas-silueta.webp', p: 0.5, a: 'respira' },
                { src: 'pasto-silueta.webp', p: 0.95 }
            ], textos: [
                'Del Internado nadie sale de noche.',
                'Por eso Tomás esperó a que fuera de noche.'
            ] },
            { capas: [
                { src: 'lago.webp', p: 0.1 },
                { src: 'lluvia.webp', p: 0.6, a: 'lluvia' }
            ], textos: [
                'Llovió hasta que el bosque se quedó sin ruidos.',
                'Solo quedó un zumbido, muy bajito, entre los árboles.'
            ] },
            { capas: [
                { src: 'arboles-paisaje.webp', p: 0.1 },
                { src: 'tomas-corre.webp', p: 0.45, a: 'flota' },
                { src: 'pasto-sombra.webp', p: 0.95 }
            ], textos: [
                'Tomás corrió hacia el zumbido sin pensar en los zapatos mojados ni en el camino de regreso.'
            ] },
            { capas: [
                { src: 'azul.webp', p: 0 },
                { src: 'pasto-arbol.webp', p: 0.2 },
                { src: 'tele-pasto.webp', p: 0.45, a: 'parpadeo' },
                { src: 'pasto-hojas.webp', p: 0.9, a: 'deriva' }
            ], textos: [
                'Ahí estaba: una televisión encendida, sola, en medio del pasto.'
            ] },
            { capas: [
                { src: 'azul.webp', p: 0 },
                { src: 'pasto-arbol.webp', p: 0.15 },
                { src: 'tele.webp', p: 0.5, a: 'parpadeo' },
                { src: 'pasto-oscuro.webp', p: 0.95 }
            ], textos: [
                'No tenía cable. No tenía antena.',
                'Y aun así, la pantalla brillaba.'
            ] },
            { capas: [
                { src: 'tele-cocina.webp', p: 0.25, a: 'parpadeo' }
            ], textos: [
                'Del otro lado del vidrio alguien cocinaba como cocinaba su mamá: despacio, tarareando.',
                'Tomás casi pudo oler la sopa.'
            ] },
            { capas: [
                { src: 'azul.webp', p: 0 },
                { src: 'luz-blanca.webp', p: 0.2, a: 'parpadeo' },
                { src: 'tomas-cara.webp', p: 0.5 },
                { src: 'tomas-pelo.webp', p: 0.75 }
            ], textos: [
                'Hacía tres inviernos que no olía nada así.'
            ] },
            { tono: 'recuerdo', capas: [
                { src: 'cuarto.webp', p: 0 },
                { src: 'ventana.webp', p: 0.2 },
                { src: 'tomas-llora.webp', p: 0.55, a: 'respira' }
            ], textos: [
                'En el Internado las ventanas tienen barrotes y las sopas no huelen a nada.',
                'Allá adentro, Tomás aprendió a llorar sin hacer ruido.'
            ] },
            { capas: [
                { src: 'azul.webp', p: 0 },
                { src: 'pasto-oscuro.webp', p: 0.3 },
                { src: 'salvaje-piedra.webp', p: 0.55 },
                { src: 'piedras.webp', p: 0.85, a: 'flota' }
            ], textos: [
                'Entonces algo salió de entre las piedras.',
                'Traía los ojos vendados, orejas de gato en la capucha y un costal colgado de un palo.'
            ] },
            { sacude: true, capas: [
                { src: 'azul.webp', p: 0 },
                { src: 'tele-rota.webp', p: 0.4 },
                { src: 'crank.webp', p: 0.85, a: 'pop' }
            ], textos: [
                'La piedra entró justo en medio de la pantalla.'
            ] },
            { capas: [
                { src: 'tele-cocina.webp', p: 0.15 },
                { src: 'vidrio-roto.webp', p: 0.6, a: 'pop' }
            ], textos: [
                'La cocina, la sopa y la canción se hicieron pedacitos de luz.'
            ] },
            { sacude: true, capas: [
                { src: 'barranco.webp', p: 0 },
                { src: 'tomas-ataca.webp', p: 0.45 },
                { src: 'crack.webp', p: 0.8, a: 'pop' }
            ], textos: [
                'Tomás levantó lo único que traía: su muñeco de trapo, amarrado a una rama.',
                'Lo agitó como si fuera una espada.'
            ] },
            { capas: [
                { src: 'bosque-negro.webp', p: 0.1 },
                { src: 'muneco-roto.webp', p: 0.55, a: 'flota' }
            ], textos: [
                'El muñeco salió volando en pedazos. El salvaje ni se movió.'
            ] },
            { capas: [
                { src: 'fondo-frio.webp', p: 0 },
                { src: 'arboles-niebla.webp', p: 0.3, a: 'deriva' },
                { src: 'salvaje-busca.webp', p: 0.6 },
                { src: 'salvaje-costal.webp', p: 0.6 }
            ], textos: [
                'No había venido a pelear.',
                'Buscaba algo en el piso, entre los cables y los vidrios.'
            ] },
            { capas: [
                { src: 'fondo-frio.webp', p: 0 },
                { src: 'arboles-3.webp', p: 0.25 },
                { src: 'humo-bosque.webp', p: 0.45, a: 'deriva' },
                { src: 'piso-pasto.webp', p: 0.6 },
                { src: 'tomas-suelo.webp', p: 0.75 }
            ], textos: [
                'Desde el suelo, Tomás vio lo que buscaba: la paleta que se le había caído del bolsillo.'
            ] },
            { capas: [
                { src: 'pasto-fondo.webp', p: 0 },
                { src: 'roca-mg.webp', p: 0.4 },
                { src: 'salvaje-feliz.webp', p: 0.55, a: 'respira' },
                { src: 'paleta.webp', p: 0.9 }
            ], textos: [
                '—¿Es tuya? —preguntó Tomás—. Te la regalo.',
                'El salvaje sonrió con todos los dientes. Nadie le había regalado nada nunca.'
            ] },
            { capas: [
                { src: 'arboles-paisaje.webp', p: 0.1 },
                { src: 'piernas.webp', p: 0.5, a: 'flota' },
                { src: 'mirilla.webp', p: 0 }
            ], textos: [
                'Desde ese momento lo vigiló a través de su venda…',
                '…y lo dejó seguirlo.'
            ] },
            { capas: [
                { src: 'arbol-grande.webp', p: 0.1 },
                { src: 'salvaje-arbol.webp', p: 0.5 }
            ], textos: [
                'Lo llevó hasta el árbol más viejo del bosque, el que tiene una boca entre las raíces.'
            ] },
            { capas: [
                { src: 'cueva-fondo.webp', p: 0 },
                { src: 'cueva-afuera.webp', p: 0.3 },
                { src: 'salvaje-entrada.webp', p: 0.55, a: 'respira' }
            ], textos: [
                'Ahí abajo guardaba sus tesoros: piedras bonitas, botones, una cuchara doblada.'
            ] },
            { capas: [
                { src: 'cueva-arriba.webp', p: 0 },
                { src: 'cueva-2.webp', p: 0.3 },
                { src: 'salvaje-espalda.webp', p: 0.75 }
            ], textos: [
                '—¿A dónde lleva? —susurró Tomás.',
                'El salvaje solo señaló hacia adentro.'
            ] },
            { capas: [
                { src: 'hoyo.webp', p: 0 },
                { src: 'cueva-manos.webp', p: 0.3 },
                { src: 'manos-silueta.webp', p: 0.6, a: 'tiembla' },
                { src: 'manos.webp', p: 0.85, a: 'flota' }
            ], textos: [
                'Mientras más bajaban, más manos parecían salir de las paredes.',
                'Eran raíces. Tomás quiso creer que eran raíces.'
            ] },
            { capas: [
                { src: 'salida.webp', p: 0.1 },
                { src: 'salvaje-gatea.webp', p: 0.5 }
            ], textos: [
                'Al final del túnel había una luz azul, fría… conocida.'
            ] },
            { capas: [
                { src: 'muro.webp', p: 0.2, a: 'parpadeo' }
            ], textos: [
                'Era la lámpara del patio del Internado.',
                'El túnel no llevaba afuera. Llevaba de regreso.'
            ] },
            { capas: [
                { src: 'pasillo.webp', p: 0.25, a: 'parpadeo' }
            ], textos: [
                'Y del otro lado del muro, alguien estaba escarbando para salir.'
            ] }
        ]
    },

    /* ============ EPISODIO 2 ============ */
    {
        titulo: 'La niña de las cucharas',
        banner: 'banner.webp',
        escenas: [
            { portada: true, capas: [
                { src: 'cielo-azul.webp', p: 0 },
                { src: 'edificios.webp', p: 0.3 },
                { src: 'edificios-2.webp', p: 0.55 },
                { src: 'edificio.webp', p: 0.8 }
            ] },
            { capas: [
                { src: 'luna.webp', p: 0.15, a: 'deriva' }
            ], textos: [
                'En la Ciudad Torcida los edificios se recargan unos en otros, como si tuvieran sueño.'
            ] },
            { capas: [
                { src: 'internado.webp', p: 0.25 }
            ], textos: [
                'En medio de todos está el Internado: arcos altos y faroles que nunca se apagan.'
            ] },
            { capas: [
                { src: 'salon.webp', p: 0 },
                { src: 'ninos-siluetas.webp', p: 0.4 },
                { src: 'nino-asustado.webp', p: 0.7, a: 'tiembla' }
            ], textos: [
                'Todas las noches, a la misma hora, se oyen pasos en el techo.',
                'Los niños nuevos preguntan qué es. Los viejos se tapan con la cobija.'
            ] },
            { capas: [
                { src: 'pasillo-fuga.webp', p: 0 },
                { src: 'linterna-luz.webp', p: 0.5, a: 'parpadeo' },
                { src: 'cazador-espalda.webp', p: 0.5 }
            ], textos: [
                'Es el Cazador. Recorre los pasillos con su linterna, contando camas.'
            ] },
            { capas: [
                { src: 'pasillo-oscuro.webp', p: 0 },
                { src: 'cazador.webp', p: 0.45 },
                { src: 'linterna-escopeta.webp', p: 0.8 }
            ], textos: [
                'Nadie le ha visto la cara.',
                'Dicen que debajo del sombrero no hay nada.'
            ] },
            { capas: [
                { src: 'comedor.webp', p: 0 },
                { src: 'platos.webp', p: 0.4 },
                { src: 'juguete-roto.webp', p: 0.75, a: 'flota' }
            ], textos: [
                'Lucía descubrió que en el comedor nadie cuenta las cucharas.',
                'Así que cada noche se guardaba una en la manga.'
            ] },
            { capas: [
                { src: 'celda.webp', p: 0.1 },
                { src: 'lucia.webp', p: 0.5, a: 'respira' }
            ], textos: [
                'En la pared de su cuarto hay cuarenta y siete rayas.',
                'Una por cada noche escarbando.'
            ] },
            { capas: [
                { src: 'piso-madera.webp', p: 0 },
                { src: 'lucia-cucharas.webp', p: 0.5 }
            ], textos: [
                'Debajo de las tablas del piso, el agujero ya era del tamaño de un gato.'
            ] },
            { capas: [
                { src: 'muro-azul.webp', p: 0 },
                { src: 'manos-sangre.webp', p: 0.4, a: 'tiembla' },
                { src: 'lucia-cuchara.webp', p: 0.7 }
            ], textos: [
                'Le ardían las manos. Las cucharas se doblaban.',
                'Ella seguía.'
            ] },
            { capas: [
                { src: 'pared-agua.webp', p: 0 },
                { src: 'lucia-golpe.webp', p: 0.55 }
            ], textos: [
                'Esa noche se golpeó la cara contra una piedra.',
                'No lloró. Llorar hace ruido.'
            ] },
            { capas: [
                { src: 'luz-celda.webp', p: 0.1, a: 'parpadeo' },
                { src: 'lucia-rota.webp', p: 0.5 }
            ], textos: [
                'Hasta que la última cuchara se partió en dos.'
            ] },
            { capas: [
                { src: 'cuarto-cerrado.webp', p: 0 },
                { src: 'lucia-voltea.webp', p: 0.5 }
            ], textos: [
                'Entonces lo escuchó: del otro lado de la pared, alguien estaba rascando.'
            ] },
            { capas: [
                { src: 'cuarto-ventana.webp', p: 0 },
                { src: 'rata.webp', p: 0.45, a: 'flota' },
                { src: 'muro-solo.webp', p: 0.8 }
            ], textos: [
                'Era una rata. Había entrado por una grieta que Lucía nunca había visto.'
            ] },
            { capas: [
                { src: 'rasgunos.webp', p: 0.15 },
                { src: 'escombros.webp', p: 0.7, a: 'flota' }
            ], textos: [
                'La pared estaba hueca.',
                'Alguien más había escarbado desde afuera.'
            ] },
            { capas: [
                { src: 'salon-noche.webp', p: 0 },
                { src: 'nino-sabana.webp', p: 0.5, a: 'respira' }
            ], textos: [
                'En el pasillo, el Niño Sábana la miraba desde las cortinas.',
                'Nunca habla. Solo señala. Esa noche señaló el muro.'
            ] },
            { capas: [
                { src: 'tapiz-2.webp', p: 0 },
                { src: 'cazador-brazo.webp', p: 0.45 },
                { src: 'gatillo.webp', p: 0.8, a: 'pop' }
            ], textos: [
                'Pero el Cazador también la había escuchado.'
            ] },
            { sacude: true, capas: [
                { src: 'tapiz.webp', p: 0 },
                { src: 'cazador-dispara.webp', p: 0.4 },
                { src: 'disparo.webp', p: 0.7, a: 'destello' },
                { src: 'humo-disparo.webp', p: 0.85, a: 'deriva' }
            ], textos: [
                'El disparo iluminó el pasillo entero.'
            ] },
            { capas: [
                { src: 'techo.webp', p: 0 },
                { src: 'techo-fuego.webp', p: 0.3, a: 'fuego' },
                { src: 'fuego-humo.webp', p: 0.7, a: 'fuego' }
            ], textos: [
                'Falló. Le dio a la lámpara del techo y el aceite empezó a arder.'
            ] },
            { capas: [
                { src: 'muro-azul.webp', p: 0 },
                { src: 'muro-anim.webp', p: 0.3 },
                { src: 'lucia-escapa.webp', p: 0.6 }
            ], textos: [
                'Con el humo de su lado, Lucía golpeó la pared con todo lo que le quedaba.'
            ] },
            { sacude: true, capas: [
                { src: 'tunel.webp', p: 0 },
                { src: 'lucia-lejos.webp', p: 0.4 },
                { src: 'explosion.webp', p: 0.75, a: 'pop' }
            ], textos: [
                'Y la pared cedió.',
                'Del otro lado no había calle ni bosque: había un túnel.'
            ] },
            { capas: [
                { src: 'vigas-humo.webp', p: 0 },
                { src: 'vigas.webp', p: 0.3 },
                { src: 'lucia-corre.webp', p: 0.6 }
            ], textos: [
                'Corrió sin mirar atrás, entre vigas y humo.'
            ] },
            { capas: [
                { src: 'fondo-azul.webp', p: 0 },
                { src: 'salvaje-manos.webp', p: 0.6, a: 'flota' },
                { src: 'marco-final.webp', p: 0 }
            ], textos: [
                'Al fondo, dos manos vendadas se estiraron hacia ella.',
                '—Ven —dijo una voz que no conocía—. Tomás te está esperando.'
            ] }
        ],
        siguiente: { banner: 'proximo.webp', texto: 'Episodio 3 · Próximamente' }
    }
];


/* ---------- A partir de aquí no hace falta editar ---------- */

(function () {

    const reducir = window.matchMedia('(prefers-reduced-motion: reduce)').matches;
    const HAY_ECONOMIA = typeof Economia !== 'undefined';
    const lectura = document.getElementById('lectura');
    const contenedor = document.getElementById('escenas');
    const barraProgreso = document.querySelector('.lectura__progreso span');

    const params = new URLSearchParams(location.search);
    let cap = parseInt(params.get('cap'), 10) || 1;
    if (cap < 1 || cap > EPISODIOS.length) cap = 1;
    const ep = EPISODIOS[cap - 1];
    const RUTA = 'assets/img/biblioteca/insiders/cap' + cap + '/';
    const costo = HAY_ECONOMIA ? Economia.CONFIG.costos.comic : 50;

    function escapar(t) {
        return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function idCapitulo(n) { return INSIDERS.idBiblioteca + ':cap' + n; }
    function abierto(n) { return n === 1 || (HAY_ECONOMIA && Economia.desbloqueado(idCapitulo(n))); }

    document.title = INSIDERS.titulo + ' · Episodio ' + cap + ' · Oniria';

    // Selector de episodios (arriba)
    const chips = document.getElementById('episodios');
    chips.innerHTML = EPISODIOS.map(function (e, k) {
        const n = k + 1;
        const actual = n === cap ? ' aria-current="page"' : '';
        const candado = abierto(n) ? '' : ' es-cerrado';
        return '<a class="episodio-chip' + candado + '" href="insiders.html?cap=' + n + '"' + actual + '>' +
            '<span class="episodio-chip__num">' + String(n).padStart(2, '0') + '</span>' +
            '<span class="episodio-chip__titulo">' + escapar(e.titulo) + '</span></a>';
    }).join('');


    /* ---------- 1. Episodio bloqueado ---------- */

    if (!abierto(cap)) {
        lectura.classList.add('es-bloqueado');
        contenedor.innerHTML =
            '<section class="bloqueo">' +
                '<img class="bloqueo__banner" src="' + RUTA + ep.banner + '" alt="Episodio ' + cap + '">' +
                '<h1 class="bloqueo__titulo">' + escapar(ep.titulo) + '</h1>' +
                '<p class="bloqueo__texto">Este episodio cuesta <strong>' + costo + ' tokens</strong>. El primero es gratis.</p>' +
                '<div class="bloqueo__botones">' +
                    '<button class="boton boton--dorado" type="button" id="desbloquear">Desbloquear episodio ' + cap + '</button>' +
                    '<a class="boton-chico" href="insiders.html?cap=1">Leer el episodio 1</a>' +
                '</div>' +
                '<p class="bloqueo__mensaje" id="mensajeBloqueo" role="status"></p>' +
            '</section>';
        document.getElementById('desbloquear').addEventListener('click', function () {
            const msj = document.getElementById('mensajeBloqueo');
            if (!HAY_ECONOMIA) { msj.textContent = 'La billetera no está disponible.'; return; }
            const saldo = Economia.saldo();
            if (saldo < costo) {
                msj.innerHTML = 'Te faltan ' + (costo - saldo) + ' tokens. Gánalos en el <a href="laboratorio.html">Laboratorio</a> o ';
                const b = document.createElement('button');
                b.type = 'button'; b.className = 'enlace-boton'; b.textContent = 'abre tu billetera';
                b.addEventListener('click', function () { Economia.abrirBilletera(); });
                msj.appendChild(b);
                msj.appendChild(document.createTextNode('.'));
                return;
            }
            const r = Economia.desbloquear(idCapitulo(cap), costo, 'Desbloqueo: ' + INSIDERS.titulo + ' · capítulo ' + cap);
            if (r.ok) location.reload();
        });
        return;
    }


    /* ---------- 2. Construir las escenas ---------- */

    function capa(c, k, cargar) {
        const clases = 'capa' + (c.w ? ' capa--chica' : '') + (c.a ? ' anim-' + c.a : '') + (c.p === 0 && k > 0 ? ' capa--marco' : '');
        let estilo = '--p:' + (c.p || 0) + ';';
        if (c.w) estilo += 'left:' + c.x + '%;top:' + c.y + '%;width:' + c.w + '%;';
        if (c.a) estilo += '--retraso:' + (-((k * 1.37) % 3)).toFixed(2) + 's;';
        return '<img class="' + clases + '" style="' + estilo + '" src="' + RUTA + c.src + '" alt="" ' +
            (cargar ? 'fetchpriority="high"' : 'loading="lazy"') + ' decoding="async">';
    }

    function globo(t) {
        const dialogo = /^[—–-]/.test(t);
        return '<p class="globo' + (dialogo ? ' globo--dialogo' : '') + '">' + escapar(t) + '</p>';
    }

    let html = '';
    ep.escenas.forEach(function (e, i) {
        const fondo = e.capas[0].src;
        const clases = 'escena' + (e.portada ? ' escena--portada' : '') + (e.tono ? ' escena--' + e.tono : '') + (e.sacude ? ' escena--sacude' : '');
        let textos = '';
        if (e.portada) {
            textos =
                '<div class="portada-ep">' +
                    '<img class="portada-ep__logo" src="' + INSIDERS.logo + '" alt="' + escapar(INSIDERS.titulo) + '" fetchpriority="high">' +
                    '<img class="portada-ep__banner" src="' + RUTA + ep.banner + '" alt="Episodio ' + cap + '">' +
                    '<h1 class="portada-ep__titulo"><span class="solo-lectores">' + escapar(INSIDERS.titulo) + ' · Episodio ' + cap + ': </span>' + escapar(ep.titulo) + '</h1>' +
                    '<p class="portada-ep__guia" aria-hidden="true"><span class="portada-ep__flecha"></span>' +
                        '<span class="solo-raton">Baja para leer</span><span class="solo-tactil">Desliza hacia arriba</span></p>' +
                '</div>';
        } else {
            textos = (e.textos || []).map(globo).join('');
        }
        html +=
            '<section class="' + clases + '" style="--pasos:' + Math.max(1, (e.textos || []).length) + '" aria-label="Escena ' + (i + 1) + '">' +
                '<div class="escena__pegado">' +
                    '<div class="escena__halo" style="background-image:url(\'' + RUTA + fondo + '\')"></div>' +
                    '<div class="cuadro"' + (e.tono === 'recuerdo' ? ' data-etiqueta="Recuerdo"' : '') + '>' +
                        '<div class="cuadro__capas">' + e.capas.map(function (c, k) { return capa(c, k, i < 2); }).join('') + '</div>' +
                    '</div>' +
                '</div>' +
                '<div class="escena__textos">' + textos + '</div>' +
            '</section>';
    });
    contenedor.innerHTML = html;


    /* ---------- 3. Final del episodio ---------- */

    const fin = document.getElementById('fin');
    const esUltimo = cap === EPISODIOS.length;
    let siguiente = '';
    if (!esUltimo) {
        const n = cap + 1;
        const sig = EPISODIOS[n - 1];
        const listo = abierto(n);
        siguiente =
            '<a class="siguiente" href="insiders.html?cap=' + n + '">' +
                '<img src="assets/img/biblioteca/insiders/cap' + n + '/' + sig.banner + '" alt="" loading="lazy">' +
                '<span class="siguiente__texto"><span class="lbl">Sigue leyendo</span>' +
                    '<strong>Episodio ' + n + ' · ' + escapar(sig.titulo) + '</strong>' +
                    '<span class="siguiente__precio">' + (listo ? 'Listo para leer →' : costo + ' tokens · desbloquéalo aquí →') + '</span>' +
                '</span></a>';
    } else if (ep.siguiente) {
        siguiente =
            '<div class="siguiente siguiente--pronto">' +
                '<img src="' + RUTA + ep.siguiente.banner + '" alt="" loading="lazy">' +
                '<span class="siguiente__texto"><span class="lbl">Continuará</span><strong>' + escapar(ep.siguiente.texto) + '</strong></span>' +
            '</div>';
    }
    fin.innerHTML =
        '<p class="lbl fin__marca">Fin del episodio ' + cap + '</p>' +
        '<h2 class="fin__titulo">' + escapar(ep.titulo) + '</h2>' +
        siguiente +
        '<div class="fin__botones"><a class="boton-chico" href="biblioteca.html#' + INSIDERS.idBiblioteca + '">← Volver a la Biblioteca</a>' +
        '<button class="boton-chico" type="button" id="releer">Volver al inicio ↑</button></div>' +
        (esUltimo ? '<img class="fin__logo" src="' + INSIDERS.logo + '" alt="' + escapar(INSIDERS.titulo) + '" loading="lazy">' : '') +
        '<dl class="creditos"><dt class="lbl">Créditos</dt>' +
            INSIDERS.creditos.map(function (c) { return '<dd><strong>' + escapar(c[0]) + '</strong><span>' + escapar(c[1]) + '</span></dd>'; }).join('') +
        '</dl>' +
        // Al terminar el último episodio: los demás libros de Oniria (js/explora.js)
        (esUltimo && typeof Explora !== 'undefined' ? Explora.html(INSIDERS.idBiblioteca).replace('class="explora"', 'class="explora explora--oscuro"') : '');
    document.getElementById('releer').addEventListener('click', function () {
        window.scrollTo({ top: 0, behavior: reducir ? 'auto' : 'smooth' });
    });

    if (typeof Logros !== 'undefined') Logros.desbloquear('primera-pagina');
    if (esUltimo && 'IntersectionObserver' in window) {
        const obsFin = new IntersectionObserver(function (e) {
            if (e[0].isIntersecting) {
                if (typeof Logros !== 'undefined') Logros.desbloquear('hasta-el-final');
                obsFin.disconnect();
            }
        }, { threshold: 0.3 });
        obsFin.observe(fin);
    }


    /* ---------- 4. Parallax al bajar ---------- */

    const escenas = Array.prototype.slice.call(contenedor.querySelectorAll('.escena'));
    const visibles = new Set();
    let vh = window.innerHeight;
    let pendiente = false;
    let activa = null;

    // Solo calculamos las escenas que están cerca de la pantalla
    if ('IntersectionObserver' in window) {
        const obs = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (en) {
                if (en.isIntersecting) visibles.add(en.target); else visibles.delete(en.target);
            });
            pedir();
        }, { rootMargin: '30% 0px 30% 0px' });
        escenas.forEach(function (s) { obs.observe(s); });
    } else {
        escenas.forEach(function (s) { visibles.add(s); });
    }

    function limitar(v, a, b) { return v < a ? a : v > b ? b : v; }

    function cuadro() {
        pendiente = false;
        let mejor = null, mejorVis = 0;
        visibles.forEach(function (s) {
            const r = s.getBoundingClientRect();
            const recorrido = Math.max(1, r.height - vh);
            const t = limitar(-r.top / recorrido, 0, 1);             // 0 al fijarse, 1 al soltarse
            const entra = limitar((vh - r.top) / (vh * 0.6), 0, 1);  // aparece al entrar
            const sale = limitar(r.bottom / (vh * 0.6), 0, 1);       // se apaga al salir
            const vis = Math.min(entra, sale);
            if (!reducir) s.style.setProperty('--t', t.toFixed(4));
            s.style.setProperty('--vis', vis.toFixed(3));
            if (vis > mejorVis) { mejorVis = vis; mejor = s; }
        });
        if (mejor !== activa && mejorVis > 0.85) {
            if (activa) activa.classList.remove('activa');
            activa = mejor;
            activa.classList.add('activa');
        }
        const total = document.documentElement.scrollHeight - vh;
        barraProgreso.style.transform = 'scaleX(' + (total > 0 ? limitar(window.scrollY / total, 0, 1) : 0).toFixed(4) + ')';
    }

    function pedir() {
        if (pendiente) return;
        pendiente = true;
        requestAnimationFrame(cuadro);
    }

    window.addEventListener('scroll', pedir, { passive: true });
    window.addEventListener('resize', function () { vh = window.innerHeight; pedir(); });
    pedir();

    // Con mouse, las capas también siguen un poco al cursor
    if (!reducir && window.matchMedia('(pointer: fine)').matches) {
        let mx = 0, my = 0, ox = 0, oy = 0, moviendo = false;
        function seguir() {
            ox += (mx - ox) * 0.07;
            oy += (my - oy) * 0.07;
            lectura.style.setProperty('--mx', ox.toFixed(3));
            lectura.style.setProperty('--my', oy.toFixed(3));
            if (Math.abs(mx - ox) > 0.002 || Math.abs(my - oy) > 0.002) requestAnimationFrame(seguir);
            else moviendo = false;
        }
        window.addEventListener('pointermove', function (e) {
            if (e.pointerType !== 'mouse') return;
            mx = e.clientX / window.innerWidth * 2 - 1;
            my = e.clientY / window.innerHeight * 2 - 1;
            if (!moviendo) { moviendo = true; requestAnimationFrame(seguir); }
        });
    }

    // Los textos aparecen cuando llegan a la pantalla
    const globos = contenedor.querySelectorAll('.globo, .portada-ep');
    if ('IntersectionObserver' in window && !reducir) {
        const obsTexto = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (en) { en.target.classList.toggle('visible', en.isIntersecting); });
        }, { rootMargin: '0px 0px -12% 0px', threshold: 0.2 });
        globos.forEach(function (g) { obsTexto.observe(g); });
    } else {
        globos.forEach(function (g) { g.classList.add('visible'); });
    }

    // Precarga la escena siguiente para que no aparezca vacía
    if ('IntersectionObserver' in window) {
        const obsPre = new IntersectionObserver(function (entradas) {
            entradas.forEach(function (en) {
                if (!en.isIntersecting) return;
                const sig = en.target.nextElementSibling;
                if (sig) sig.querySelectorAll('img[loading="lazy"]').forEach(function (im) { im.loading = 'eager'; });
                obsPre.unobserve(en.target);
            });
        }, { rootMargin: '100% 0px 100% 0px' });
        escenas.forEach(function (s) { obsPre.observe(s); });
    }

})();
