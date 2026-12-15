/* ============================================================
   Candado de páginas (5-dic-2026, orden de Alejandro):
   "Suspende la página de venta del Plan 90 Días y la de la grabación;
    solo actívalas para quien te lo pida".
   - Cada página lleva <script src="/candado.js" data-k="p90|grab"></script> al inicio del <head>.
   - Solo se ve si el navegador fue activado con el enlace personal:
       aqfinanzas.com/p90  → Plan 90 Días (7 días; reinicia su precio de 24 h)
       aqfinanzas.com/g    → Grabación de la clase (7 días)
   - pago-plan90 con ?cuota= (cuotas 2 y 3) sigue abierta siempre.
   - Para reabrir todo: poner ABIERTO = true.
   - 15-dic-2026: la venta del Plan 90 Días cierra sola en CIERRA_P90 (vie 18-dic 8:00 p. m. COL).
     Para reabrirla: CIERRA_P90 = 0 (o una fecha nueva). La grabación no se cierra.
     Prueba: ?candado=cerrado
   ============================================================ */
(function () {
  var ABIERTO = true;
  var s = document.currentScript, k = (s && s.getAttribute('data-k')) || 'p90';
  var DIAS = 7, WA = '573105104847';
  var CIERRA_P90 = Date.parse('2026-12-18T20:00:00-05:00');
  if (k === 'p90' && /[?&]cuota=/.test(location.search)) return;
  var prueba = k === 'p90' && /[?&]candado=cerrado/.test(location.search);
  var falta = k === 'p90' && CIERRA_P90 ? CIERRA_P90 - Date.now() : Infinity;
  if (ABIERTO && falta > 0 && !prueba) {
    // Página abierta a la hora del cierre: se recarga y queda cerrada.
    if (falta < Infinity) { var iv = setInterval(function () { if (Date.now() >= CIERRA_P90) { clearInterval(iv); location.reload(); } }, 5000); }
    return;
  }
  function leer(n) {
    try { var v = +localStorage.getItem(n); if (v) return v; } catch (e) {}
    var m = document.cookie.match(new RegExp('(?:^|; )' + n + '=(\\d+)')); return m ? +m[1] : 0;
  }
  var t = leer('aq_hab_' + k);
  if (!prueba && t && Date.now() - t < DIAS * 864e5) return;
  var txt = k === 'grab'
    ? { t: 'Esta grabación ya no está disponible', p: 'Si quieres verla, escríbeme por WhatsApp y te envío el acceso.', w: 'Hola Alejandro, quiero ver la grabación de la clase.' }
    : { t: 'Las inscripciones al Plan 90 Días están cerradas por ahora', p: 'Si quieres entrar, escríbeme por WhatsApp y te envío el acceso.', w: 'Hola Alejandro, quiero información del Plan 90 Días Excedente.' };
  document.documentElement.style.visibility = 'hidden';
  document.addEventListener('DOMContentLoaded', function () {
    document.title = 'AQ Finanzas';
    document.body.innerHTML = '<div style="min-height:100vh;display:grid;place-items:center;padding:24px;background:#05061C;color:#fff;font-family:Inter,system-ui,-apple-system,sans-serif;text-align:center">' +
      '<div style="max-width:520px"><img src="/img/logo-aq-color.webp" alt="AQ Finanzas" style="height:40px;margin:0 auto 24px;display:block">' +
      '<h1 style="font-size:1.6rem;line-height:1.2;margin:0 0 12px">' + txt.t + '</h1>' +
      '<p style="color:#B9C2E8;margin:0 0 24px;font-size:1.05rem">' + txt.p + '</p>' +
      '<a href="https://wa.me/' + WA + '?text=' + encodeURIComponent(txt.w) + '" style="display:inline-block;background:#F04A03;color:#fff;font-weight:800;padding:14px 24px;border-radius:999px;text-decoration:none">Escríbeme por WhatsApp →</a></div></div>';
    document.documentElement.style.visibility = '';
    try { document.body.style.margin = '0'; } catch (e) {}
  });
  window.AQ_CANDADO = true;
})();
