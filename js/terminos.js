/* =========================================================
   ONIRIA · TÉRMINOS Y CONDICIONES (y aviso de privacidad)
   ---------------------------------------------------------
   Un solo lugar para el texto: lo usan terminos.html y la
   ventana del registro (index.html).

   LO QUE PUEDES EDITAR:
     - TERMINOS.version y TERMINOS.fecha: cámbialos cada vez que
       modifiques el texto (así sabemos qué versión aceptó cada quien).
     - TERMINOS.secciones: título y párrafos. Dentro de los párrafos
       se puede usar <strong>, <em> y enlaces <a>.
   ========================================================= */

const TERMINOS = {
    version: '2026-11-25',
    fecha: '25 de noviembre de 2026',
    correo: 'oniriautm@gmail.com',
    secciones: [
        {
            id: 'bienvenida', titulo: 'Bienvenida al edificio',
            parrafos: [
                'Te damos la bienvenida a <strong>Oniria REM Corporation</strong>. En este sitio te llamamos <em>huésped</em> a ti, la persona que recorre sus salas. Estos términos explican cómo puedes disfrutar las obras, compartir tus hallazgos y solicitar permiso cuando quieras llevar una parte de Oniria a otro proyecto.',
                'Oniria es, por ahora, un <strong>prototipo académico</strong>. Algunas funciones (la cuenta, los tokens y los pagos) son simulaciones para probar la experiencia y se explican más abajo.'
            ]
        },
        {
            id: 'huesped', titulo: 'Qué puedes hacer como huésped',
            parrafos: [
                'Puedes leer los relatos, novelas y cómics de la Biblioteca, reproducir las piezas de la Sala de Proyecciones, jugar en el Laboratorio (ruleta, trivia y Cazasueños) y compartir enlaces a las páginas públicas del sitio. Cuando una sala ofrezca una descarga o un recurso reutilizable, encontrarás junto a él las condiciones de uso correspondientes.',
                'Puedes instalar la aplicación y consultar el contenido que esté disponible sin conexión. Este permiso incluye las copias técnicas que la aplicación guarde en tu dispositivo para funcionar.'
            ]
        },
        {
            id: 'cuenta', titulo: 'Tu cuenta',
            parrafos: [
                'Para entrar al edificio te pedimos un nombre o apodo y un correo electrónico. En este prototipo la cuenta es simulada: se guarda solo en el navegador de tu dispositivo y la contraseña no se guarda ni se envía a ningún lado, así que no uses una contraseña real.',
                'Algunas obras contienen escenas de terror, violencia o temas sensibles. Si eres menor de edad, usa Oniria con el permiso y el acompañamiento de tu madre, padre o tutor.'
            ]
        },
        {
            id: 'tokens', titulo: 'Tokens, recompensas y compras',
            parrafos: [
                'Los <strong>tokens</strong> sirven para desbloquear capítulos, extras y accesorios del avatar. Se ganan con la ruleta, la trivia, Cazasueños, los videos de Proyecciones, los logros y los oniris escondidos.',
                'En este prototipo los tokens y los paquetes de compra son <strong>simulados</strong>: no tienen valor monetario, no se cobra ningún pago, no se pueden cambiar por dinero ni transferir a otra persona. Como se guardan en tu navegador, se pierden si borras los datos del sitio. Las cantidades, precios y premios pueden cambiar mientras el proyecto está en pruebas.'
            ]
        },
        {
            id: 'autoria', titulo: 'Autoría y titularidad de las obras',
            parrafos: [
                'Los relatos, guiones, ilustraciones, diseños de personajes, modelos 3D, animaciones, composiciones musicales y demás obras originales que se exhiben en Oniria corresponden a sus respectivos autores y titulares. Los créditos de cada pieza identifican las aportaciones de sus participantes, mediante el nombre o seudónimo que hayan elegido.',
                'Cuando una obra sea fruto de una colaboración, los permisos que Oniria puede conceder dependerán del acuerdo con sus titulares. Si te interesa utilizar una pieza, puedes escribirnos para saber quién está facultado para autorizar ese uso.'
            ]
        },
        {
            id: 'reutilizacion', titulo: 'Reutilización, adaptaciones y créditos',
            parrafos: [
                'Para publicar una copia íntegra de un relato, distribuir un modelo 3D, adaptar un cómic, incorporar una animación a una campaña o fabricar productos con la ilustración de un personaje, solicita autorización previa y por escrito al titular correspondiente. Si la pieza cuenta con una licencia que ya permite el uso que propones, sigue las condiciones de esa licencia.',
                'Al utilizar material autorizado, conserva los créditos y respeta el alcance del permiso recibido. Mencionar al artista reconoce su trabajo, pero no sustituye la autorización cuando un uso la requiere. Se respetan las excepciones y limitaciones previstas por la legislación aplicable, incluida la cita en los supuestos y condiciones que establece la ley.'
            ]
        },
        {
            id: 'academico', titulo: 'Uso académico y presentaciones',
            parrafos: [
                'Puedes enlazar una obra de Oniria en una exposición, una bibliografía o un trabajo de investigación. Para que otras personas puedan localizarla, incluye el título, el nombre o seudónimo de quien la creó y el enlace a su ficha.',
                'Si deseas proyectar un cortometraje completo en un evento, incorporar archivos del proyecto a un repositorio escolar o publicar una adaptación como parte de una entrega, consulta la licencia de la pieza. Si el uso que propones requiere permiso, escríbenos antes de difundirla. El propósito educativo, por sí solo, no autoriza cualquier forma de reproducción o publicación.'
            ]
        },
        {
            id: 'identidad', titulo: 'Identidad de Oniria y recursos de terceros',
            parrafos: [
                'Puedes mencionar <strong>Oniria REM Corporation</strong> por su nombre para identificar el proyecto, reseñarlo o enlazar sus obras. Para emplear el logotipo en productos, publicidad o materiales que presenten a Oniria como patrocinador o colaborador, solicita autorización previa.',
                'Las tipografías, bibliotecas de software, pistas de audio y demás recursos de terceros se rigen por sus propias licencias. Cuando un recurso incluya una licencia abierta, puedes ejercer los permisos que esta otorgue y debes respetar sus condiciones de atribución y distribución.',
                'Los videos de los canales invitados en la Sala de Proyecciones pertenecen a sus creadores y se reproducen desde YouTube, por lo que también aplican los términos de esa plataforma.'
            ]
        },
        {
            id: 'resenas', titulo: 'Reseñas y participación de los huéspedes',
            parrafos: [
                'Cuando la plataforma permita publicar reseñas y publiques una, conservas los derechos que te correspondan sobre tu texto. Al enviarlo, autorizas a Oniria a mostrarlo en la ficha de la obra junto con el nombre público que hayas elegido. Este permiso es gratuito, no exclusivo y se limita a mantener la reseña visible en la plataforma mientras esté publicada. Para reutilizarla como testimonio publicitario, te pediremos un permiso adicional.',
                'Puedes expresar opiniones favorables o críticas. Oniria podrá retirar aportaciones que incluyan amenazas, acoso, datos personales de otras personas o material publicado sin autorización. Puedes solicitar la revisión o retirada de tu propia reseña mediante el correo de contacto.'
            ]
        },
        {
            id: 'permisos', titulo: 'Solicitudes, colaboraciones y permisos',
            parrafos: [
                'Para solicitar una licencia, escribe a <a href="mailto:oniriautm@gmail.com">oniriautm@gmail.com</a>. Indica <strong>qué obra te interesa, qué parte quieres utilizar, dónde aparecerá, durante cuánto tiempo y si el uso tendrá fines comerciales</strong>. Si tienes una maqueta o un ejemplo, puedes adjuntarlo para explicar tu propuesta.',
                'Enviar una consulta abre la conversación. La autorización se concreta cuando el titular correspondiente confirma por escrito el uso permitido y sus condiciones. Del mismo modo, enviar una idea o muestra de portafolio mediante la Sala de Comunicaciones no implica ceder derechos ni contratar un servicio.'
            ]
        },
        {
            id: 'creditos', titulo: 'Correcciones de crédito y reportes de autoría',
            parrafos: [
                'Si participaste en una obra y tu crédito falta o contiene un error, o si consideras que se publicó material tuyo sin el permiso correspondiente, escribe a <a href="mailto:oniriautm@gmail.com">oniriautm@gmail.com</a>. Incluye el enlace a la pieza, la aportación que te corresponde, una forma de responderte y cualquier referencia que ayude a identificar el problema. Revisaremos el caso para determinar si procede corregir el crédito, actualizar la información o retirar el contenido.'
            ]
        },
        {
            id: 'privacidad', titulo: 'Aviso de privacidad',
            parrafos: [
                '<strong>Qué datos usamos.</strong> Tu nombre o apodo, tu correo electrónico y tu progreso en el edificio (tokens, logros, avatar, capítulos desbloqueados y oniris encontrados).',
                '<strong>Dónde se guardan.</strong> En este prototipo todo se guarda únicamente en el almacenamiento del navegador de tu dispositivo. No se envía a servidores de Oniria ni se comparte con terceros.',
                '<strong>Mensajes.</strong> El formulario de la Sala de Comunicaciones abre tu propia aplicación de correo. Lo que nos envíes llega a nuestro correo y solo lo usamos para responderte.',
                '<strong>Videos de YouTube.</strong> Al reproducir un video de YouTube dentro de la Sala de Proyecciones, YouTube (Google) puede recopilar información según sus propias políticas. Usamos su modo de privacidad mejorada.',
                '<strong>Tus derechos.</strong> Puedes borrar tus datos cerrando sesión y eliminando los datos del sitio en tu navegador. Para ejercer tus derechos de acceso, rectificación, cancelación u oposición sobre los mensajes que nos hayas enviado, escribe a <a href="mailto:oniriautm@gmail.com">oniriautm@gmail.com</a>.'
            ]
        },
        {
            id: 'cambios', titulo: 'Cambios en los términos',
            parrafos: [
                'Cuando actualicemos estos términos, publicaremos la nueva versión con su fecha. Si el cambio afecta los permisos que solicitamos sobre aportaciones ya publicadas, pediremos una nueva autorización antes de darles un uso adicional.'
            ]
        }
    ]
};


/* ---------- A partir de aquí no hace falta editar ---------- */

const Terminos = (function () {

    // HTML de todas las secciones (numeradas)
    function html(nivel) {
        const h = 'h' + (nivel || 2);
        return TERMINOS.secciones.map(function (s, i) {
            return '<section class="terminos__seccion" id="' + s.id + '">' +
                '<' + h + '>' + (i + 1) + '. ' + s.titulo + '</' + h + '>' +
                s.parrafos.map(function (p) { return '<p>' + p + '</p>'; }).join('') +
            '</section>';
        }).join('');
    }

    // Índice con enlaces a cada sección
    function indice() {
        return '<ol class="terminos__indice">' + TERMINOS.secciones.map(function (s) {
            return '<li><a href="#' + s.id + '">' + s.titulo + '</a></li>';
        }).join('') + '</ol>';
    }

    return { html: html, indice: indice, VERSION: TERMINOS.version, FECHA: TERMINOS.fecha };
})();
