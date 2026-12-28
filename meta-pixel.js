/* Píxel de Meta para Oncobrújula
   - Solo registra visitas a las páginas (PageView), para armar públicos en Meta
     con quienes visitaron el sitio.
   - No manda eventos con datos de salud ni de lo que la persona hace en la página. */
(function () {
  var PIXEL_ID = '1704550851141603';
  if (window.fbq) return;
  var n = window.fbq = function () {
    n.callMethod ? n.callMethod.apply(n, arguments) : n.queue.push(arguments);
  };
  if (!window._fbq) window._fbq = n;
  n.push = n; n.loaded = true; n.version = '2.0'; n.queue = [];
  var t = document.createElement('script');
  t.async = true;
  t.src = 'https://connect.facebook.net/en_US/fbevents.js';
  document.head.appendChild(t);
  window.fbq('init', PIXEL_ID);
  window.fbq('track', 'PageView');
})();
