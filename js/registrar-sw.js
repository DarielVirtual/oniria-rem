/* =========================================================
   ONIRIA · REGISTRO DEL SERVICE WORKER
   NO NECESITAS EDITAR ESTE ARCHIVO.
   Activa el modo sin conexión (sw.js). Inclúyelo al final de cada página.
   Nota: solo funciona en https:// o en localhost (Live Server sí funciona).
   ========================================================= */

if ('serviceWorker' in navigator) {
    window.addEventListener('load', function () {
        navigator.serviceWorker.register('sw.js').catch(function (error) {
            console.warn('No se pudo activar el modo sin conexión:', error);
        });
    });
}
