/* ShopLink: remembers the pages you visited in this session, so Back always returns to the right one */
(function () {
  var K = 'shoplink-trail';
  var page = location.pathname.split('/').pop() || 'index.html';
  var here = page + location.search;
  var read = function () { try { return JSON.parse(sessionStorage.getItem(K) || '[]'); } catch (e) { return []; } };
  var save = function (t) { try { sessionStorage.setItem(K, JSON.stringify(t.slice(-30))); } catch (e) {} };
  var trail = read();
  if (trail[trail.length - 1] !== here) { trail.push(here); save(trail); }
  window.shoplinkBack = function (fallback) {
    var t = read();
    t.pop();                       // this page
    var prev = t.pop();            // the page before it
    save(t);
    location.href = prev || fallback;
  };
})();
