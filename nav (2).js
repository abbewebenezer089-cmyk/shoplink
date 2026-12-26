/* ShopLink navigation: no on-screen Back buttons, the phone's own Back button does the work */
(function () {
  try { sessionStorage.setItem('sl-open', '1'); } catch (e) {}
  var css = document.createElement('style');
  css.textContent = '#backbtn,#backhome,#back,.back,[data-act="goback"],[data-pa="back"]{display:none!important}';
  document.head.appendChild(css);

  /* seller dashboard: remember each screen so phone Back returns to the one before */
  if (typeof render !== 'function' || typeof state === 'undefined' || !/dashboard/.test(location.pathname)) return;
  var stack = [], ignore = false, restoring = false, prev = render;
  function snap() {
    return {tab: state.tab, sales: state.salesView, stock: state.stockView, sheet: state.sheet ? state.sheet.type : '', detail: state.sellerDetail || '', sub: !!document.querySelector('.pp [data-pa="back"]')};
  }
  function track() {
    if (!state.me || restoring) return;
    var now = snap(), k = JSON.stringify(now), n = stack.length;
    if (!n) { stack.push(now); return; }
    if (k === JSON.stringify(stack[n - 1])) return;
    if (n > 1 && k === JSON.stringify(stack[n - 2])) { stack.pop(); ignore = true; history.back(); return; }
    stack.push(now); history.pushState({sl: n}, '');
  }
  var wait;
  /* one tap can redraw several times: record only the screen it ends on */
  render = function () { prev.apply(this, arguments); clearTimeout(wait); wait = setTimeout(track, 30); };
  window.addEventListener('popstate', function () {
    if (ignore) { ignore = false; return; }
    var promo = document.getElementById('promo-box');
    if (promo) { promo.remove(); history.pushState({sl: 0}, ''); return; }
    if (stack.length < 2) return;
    var from = stack.pop(), to = stack[stack.length - 1];
    restoring = true;
    state.sheet = null; state.tab = to.tab; state.salesView = to.sales; state.stockView = to.stock; state.sellerDetail = to.detail || null;
    if (from.sub && !to.sub) { var t = document.querySelectorAll('#seg button')[3]; if (t) t.click(); }
    render(); restoring = false;
  });
  track();
})();
