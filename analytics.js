/* Google Analytics 4 para Oncobrújula
   - Cuenta visitas y de dónde llegan (por ejemplo, desde Instagram con el link con UTM).
   - Registra cada clic en los botones de WhatsApp de Natalia como evento "clic_whatsapp"
     (marcarlo como "evento clave" en GA4 para verlo como conversión).
   - Sin señales de Google ni personalización de anuncios: es un sitio de salud. */
(function () {
  var GA_ID = 'G-XXXXXXXXXX'; // ID de medición de la propiedad GA4 de oncobrujula.com.ar
  var WA_PROPIO = '5493584380443';

  if (!/^G-[A-Z0-9]+$/.test(GA_ID) || GA_ID === 'G-XXXXXXXXXX') return;

  var s = document.createElement('script');
  s.async = true;
  s.src = 'https://www.googletagmanager.com/gtag/js?id=' + GA_ID;
  document.head.appendChild(s);

  window.dataLayer = window.dataLayer || [];
  function gtag() { window.dataLayer.push(arguments); }
  window.gtag = gtag;
  gtag('js', new Date());
  gtag('config', GA_ID, {
    allow_google_signals: false,
    allow_ad_personalization_signals: false
  });

  // Un solo listener para todos los enlaces, incluidos los que app.js arma o cambia después.
  document.addEventListener('click', function (e) {
    var a = e.target.closest && e.target.closest('a[href]');
    if (!a) return;
    var href = a.getAttribute('href') || '';
    var boton = a.getAttribute('data-goatcounter-click') || '';
    var pagina = location.pathname;

    if (/wa\.me\//.test(href)) {
      if (href.indexOf(WA_PROPIO) !== -1) {
        gtag('event', 'clic_whatsapp', { boton: boton || 'sin-nombre', pagina: pagina });
      } else {
        // Teléfonos de la Red de apoyo (recursos.html): no son consultas para Oncobrújula.
        gtag('event', 'clic_red_apoyo', { boton: boton, pagina: pagina });
      }
    } else if (/^mailto:/.test(href)) {
      gtag('event', 'clic_mail', { boton: boton || 'mail', pagina: pagina });
    } else if (/instagram\.com/.test(href)) {
      gtag('event', 'clic_instagram', { boton: boton || 'instagram', pagina: pagina });
    }
  });
})();
