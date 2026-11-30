/* =========================================================
   ONIRIA · EXPLORA EL UNIVERSO (promos al final de los libros)
   ---------------------------------------------------------
   Al terminar un libro aparecen los demás libros de Oniria.
   LO QUE PUEDES EDITAR: la lista UNIVERSO.
     - id: el mismo que en js/biblioteca.js
     - imagen: la promo (assets/img/promos/, 560×747)
     - pagina: dónde empieza a leerse
   El libro que se está leyendo no se muestra.

   Uso (lo hacen js/lectura.js y js/insiders.js):
     Explora.html('id-del-libro-actual')  → el HTML de la sección
   ========================================================= */

const UNIVERSO = [
    { id: 'el-umbrante',       titulo: 'El Umbrante',       tipo: 'Relato', autor: 'Dariel Bárcenas Orozco',    imagen: 'assets/img/promos/el-umbrante.webp',       pagina: 'el-umbrante.html' },
    { id: 'insiders',          titulo: 'Insiders',          tipo: 'Cómic',  autor: '2 episodios',               imagen: 'assets/img/promos/insiders.webp',          pagina: 'insiders.html?cap=1' },
    { id: 'bleeding-souls',    titulo: 'Bleeding Souls',    tipo: 'Novela', autor: 'David Guerrero',            imagen: 'assets/img/promos/bleeding-souls.webp',    pagina: 'bleeding-souls.html' },
    { id: 'dentro-del-bosque', titulo: 'Dentro del bosque', tipo: 'Relato', autor: 'Rocio Ivonne Aguirre Mora', imagen: 'assets/img/promos/dentro-del-bosque.webp', pagina: 'dentro-del-bosque.html' }
];


/* ---------- A partir de aquí no hace falta editar ---------- */

const Explora = (function () {

    function escapar(t) {
        return String(t).replace(/&/g, '&amp;').replace(/</g, '&lt;').replace(/>/g, '&gt;').replace(/"/g, '&quot;');
    }

    function html(actual) {
        const otros = UNIVERSO.filter(function (l) { return l.id !== actual; });
        if (!otros.length) return '';
        return '<section class="explora" aria-labelledby="exploraTitulo">' +
            '<h2 class="explora__titulo" id="exploraTitulo">' +
                '<img src="assets/img/promos/explora.webp" width="863" height="75" alt="Explora el universo de Oniria" loading="lazy">' +
            '</h2>' +
            '<ul class="explora__lista">' + otros.map(function (l) {
                return '<li><a class="explora__libro" href="' + l.pagina + '">' +
                    '<img src="' + l.imagen + '" width="560" height="747" alt="" loading="lazy" decoding="async">' +
                    '<span class="explora__datos"><strong>' + escapar(l.titulo) + '</strong>' +
                    '<span>' + escapar(l.tipo) + ' · ' + escapar(l.autor) + '</span></span>' +
                '</a></li>';
            }).join('') + '</ul>' +
        '</section>';
    }

    return { html: html, LISTA: UNIVERSO };
})();
