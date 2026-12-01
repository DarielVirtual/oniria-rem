/* =========================================================
   ONIRIA · MODO LIGERO
   ---------------------------------------------------------
   NO NECESITAS EDITAR ESTE ARCHIVO.

   En equipos modestos o con internet lento, Oniria se aligera:
     - el vidrio pierde el desenfoque y la lente (queda un tinte
       semitransparente; ver .ligero en css/base.css),
     - el polvo de luz usa menos partículas (js/polvo.js).
   Todo lo demás se ve igual.

   Se activa solo si el dispositivo tiene 4 GB de memoria o menos
   (lo informan Chrome y Edge; abarca los celulares de gama media
   y baja), 2 núcleos o menos, o si la persona pidió ahorrar datos
   o está en una red 2G/3G. Cada quien puede forzarlo desde el menú
   de usuario ("Modo ligero") o con la dirección:
     ...?ligero=1  (siempre ligero)   ...?ligero=0  (nunca)
     ...?ligero=auto (volver a la detección automática)

   Va en el <head> de cada página, antes de los estilos, para que
   la página se dibuje ligera desde el primer cuadro.
   ========================================================= */

var OniriaLigero = (function () {

    var CLAVE = 'oniria-ligero';   // 'si' | 'no' | (vacío = automático)

    function leer() { try { return localStorage.getItem(CLAVE) || ''; } catch (e) { return ''; } }
    function guardar(valor) {
        try { valor ? localStorage.setItem(CLAVE, valor) : localStorage.removeItem(CLAVE); } catch (e) { }
    }

    // ?ligero=1 / 0 / auto en la dirección
    var param = /[?&]ligero=([^&#]*)/.exec(location.search);
    if (param) guardar(param[1] === '1' ? 'si' : param[1] === '0' ? 'no' : '');

    function automatico() {
        var red = navigator.connection || {};
        var redLenta = !!red.saveData || /(^|-)2g$|^3g$/.test(red.effectiveType || '');
        var nucleos = navigator.hardwareConcurrency || 8;
        var memoria = navigator.deviceMemory || 8;   // solo Chrome/Edge lo informan
        return redLenta || nucleos <= 2 || memoria <= 4;
    }

    var preferencia = leer();
    var activo = preferencia === 'si' || (preferencia !== 'no' && automatico());
    if (activo) document.documentElement.classList.add('ligero');

    return {
        activo: activo,
        preferencia: preferencia || 'auto',     // 'si' | 'no' | 'auto'
        // Cambia la preferencia y recarga para aplicarla en toda la página
        elegir: function (valor) {
            guardar(valor === 'si' || valor === 'no' ? valor : '');
            location.reload();
        }
    };
})();
