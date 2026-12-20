/* Idioma: la web está escrita en inglés; si el navegador prefiere
   el español, se sustituyen los textos marcados con data-i18n. */
(function () {
  var langs = navigator.languages && navigator.languages.length
    ? navigator.languages
    : [navigator.language || 'en'];

  var lang = 'en';
  for (var i = 0; i < langs.length; i++) {
    var base = String(langs[i]).toLowerCase().split('-')[0];
    if (base === 'es' || base === 'en') { lang = base; break; }
  }
  if (lang !== 'es') return;

  var es = {
    // Comunes
    'nav.aria': 'Principal',
    'nav.contact': 'Contacto',
    'footer.privacy': 'Política de privacidad',

    // Portada
    'home.title': 'Maitines Studio',
    'home.description': 'Maitines Studio es un pequeño estudio que diseña y desarrolla aplicaciones con calma, cuidado y oficio.',
    'home.tagline': 'Un estudio de programación con alma de curador: pocas ideas, bien elegidas, bien hechas.<span class="cursor" aria-hidden="true"></span>',
    'home.what.h': 'Qué hacemos',
    'home.what.p': 'Curamos ideas y las convertimos en aplicaciones: seleccionadas con criterio, construidas con cuidado',
    'home.contact.h': 'Contacto',
    'home.contact.p': '<a href="mailto:maitines.studio@gmail.com">maitines.studio@gmail.com</a>. Respondemos personalmente.',

    // Privacidad
    'privacy.title': 'Política de privacidad · Maitines Studio',
    'privacy.description': 'Política de privacidad de las aplicaciones de Maitines Studio.',
    'privacy.h1': 'Política de privacidad',
    'privacy.date': 'Última actualización: 19 de diciembre de 2026',
    'privacy.intro': 'Esta política se aplica a todas las aplicaciones que Maitines Studio publica en Google Play. En pocas palabras: <strong>nuestras apps no recogen datos personales.</strong>',
    'privacy.who.h': 'Quién es el responsable',
    'privacy.who.p': 'Maitines Studio es el nombre con el que publica sus aplicaciones Yago Modesto González Diéguez. Puedes escribirnos a <a href="mailto:maitines.studio@gmail.com">maitines.studio@gmail.com</a> para cualquier cuestión sobre privacidad.',
    'privacy.data.h': 'Qué datos recogen las apps',
    'privacy.data.p1': 'Ninguno. Nuestras apps no piden registrarse, no tienen cuentas de usuario y no incluyen analítica, publicidad ni herramientas de terceros que recojan información sobre ti.',
    'privacy.data.p2': 'Si una app guarda algo, como tus preferencias o lo que creas en ella, se queda en tu dispositivo: no nos llega a nosotros ni a nadie más, y se borra al desinstalar la app.',
    'privacy.google.h': 'Lo que recoge Google Play',
    'privacy.google.p': 'Google, como tienda desde la que descargas la app, puede recoger estadísticas de uso e informes de fallos si lo has permitido en los ajustes de tu dispositivo. Google trata esa información según su propia <a href="https://policies.google.com/privacy">política de privacidad</a>. A nosotros solo nos muestra datos agregados (por ejemplo, cuántas instalaciones hay o en qué modelos de teléfono falla la app), que no permiten identificar a nadie. Los usamos para corregir errores.',
    'privacy.email.h': 'Si nos escribes',
    'privacy.email.p': 'Si nos mandas un correo, usamos tu dirección y lo que nos cuentes solo para responderte. No lo compartimos con nadie y lo borramos cuando nos lo pidas o cuando ya no haga falta para atender tu consulta.',
    'privacy.rights.h': 'Tus derechos',
    'privacy.rights.p': 'Puedes pedirnos acceder a los datos que tengamos de ti, rectificarlos o borrarlos escribiendo a <a href="mailto:maitines.studio@gmail.com">maitines.studio@gmail.com</a>. Si crees que no hemos atendido bien tu solicitud, puedes reclamar ante la Agencia Española de Protección de Datos (<a href="https://www.aepd.es">aepd.es</a>).',
    'privacy.minors.h': 'Menores',
    'privacy.minors.p': 'Como nuestras apps no recogen datos personales, tampoco recogen los de menores.',
    'privacy.changes.h': 'Cambios en esta política',
    'privacy.changes.p': 'Si alguna app necesita tratar datos en el futuro, actualizaremos esta política antes de publicar esa versión y cambiaremos la fecha de arriba.',

    // 404
    'notfound.title': 'Página no encontrada · Maitines Studio',
    'notfound.h1': 'Esta página no existe',
    'notfound.p': 'Puede que el enlace esté mal escrito o que la página se haya movido. Vuelve a la <a href="/">portada</a>.'
  };

  document.documentElement.lang = 'es';

  var nodes = document.querySelectorAll('[data-i18n]');
  for (var j = 0; j < nodes.length; j++) {
    var t = es[nodes[j].getAttribute('data-i18n')];
    if (t !== undefined) nodes[j].innerHTML = t;
  }

  // Atributos: data-i18n-attr="atributo:clave; atributo:clave"
  var withAttrs = document.querySelectorAll('[data-i18n-attr]');
  for (var k = 0; k < withAttrs.length; k++) {
    var pairs = withAttrs[k].getAttribute('data-i18n-attr').split(';');
    for (var p = 0; p < pairs.length; p++) {
      var parts = pairs[p].split(':');
      var value = es[(parts[1] || '').trim()];
      if (value !== undefined) withAttrs[k].setAttribute(parts[0].trim(), value);
    }
  }
})();
