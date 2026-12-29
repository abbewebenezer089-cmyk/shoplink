/* Admin Sellers tab: shop-style cards; tapping one opens the existing management panel */
(function () {
  const st = document.createElement('style');
  st.textContent = `
.sg{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:8px}
.sc{font:inherit;cursor:pointer;text-align:left;background:#fff;border:1px solid #e3e6f0;border-radius:13px;padding:9px;display:flex;gap:8px;align-items:flex-start;min-width:0;color:#0d1b4c}
.sc .pic{flex:none;width:42px;height:42px;border-radius:50%;overflow:hidden;background:#0d1b4c;color:#F5B82E;display:grid;place-items:center;font-weight:800}
.sc .pic img{width:100%;height:100%;object-fit:cover}
.sc>span:last-child{min-width:0;flex:1}.sc b{display:block;font-size:13px;overflow-wrap:anywhere}
.sc small{display:block;font-size:10px;color:#69718f;margin:1px 0}.sc .go{color:#a86b00;font-weight:800}
.sc .tg{display:inline-block;border-radius:99px;padding:0 6px;font-weight:800;background:#eef1f8;color:#0d1b4c}.tg.active{background:#dcf5e3!important;color:#0f7a43!important}.tg.pending{background:#fdf0d0!important;color:#8a5a00!important}.tg.suspended,.tg.expired{background:#fde4e6!important;color:#c4202f!important}
.sellers .seller{font-size:.82rem}.sellers .seller .btns .btn{font-size:.75rem;min-height:2.2rem;padding:.3rem .65rem}`;
  document.head.appendChild(st);
  let counts = null, loading = false;
  async function countItems() {
    if (loading) return; loading = true;
    const c = {};
    for (let from = 0; ; from += 1000) {
      const {data, error} = await sb.from('items').select('seller_id').range(from, from + 999);
      if (error || !data) { loading = false; return; }
      data.forEach((i) => { c[i.seller_id] = (c[i.seller_id] || 0) + 1; });
      if (data.length < 1000) break;
    }
    counts = c; loading = false; render();
  }
  const old = renderSellers;
  renderSellers = function () {
    if (!counts) countItems();
    const box = document.createElement('div'); box.innerHTML = old();
    const list = box.querySelector('.sellers'), panels = [...box.querySelectorAll('article.seller')];
    if (!list || !panels.length) return box.innerHTML;
    const idOf = (a) => a.querySelector('[data-act="limitSheet"]').dataset.v;
    const open = panels.find((a) => idOf(a) === state.sellerDetail);
    if (open) open.querySelectorAll('[data-act="toggleVerified"]').forEach((b) => { b.textContent = /remove/i.test(b.textContent) ? 'Remove Premium' : 'Make Premium'; });
    if (open) return `<main class="wrap"><p class="lead" style="margin-top:0">Manage seller</p><div class="sellers">${open.outerHTML}</div></main>`;
    list.className = 'sg';
    list.innerHTML = panels.map((a) => {
      const id = idOf(a), s = state.sellers.find((x) => x.id === id), eff = effStatus(s), pic = s.logo_path || s.photo_path;
      return `<button type="button" class="sc" data-seller="${id}"><span class="pic">${pic ? `<img src="${esc(mediaUrl(pic))}" alt="" loading="lazy">` : esc((s.shop_name || 'S')[0])}</span>
        <span><b>${esc(s.shop_name)}${s.verified ? ' ✔' : ''}</b><small>${esc(s.shop_type || 'No category')}</small><small>${counts ? (counts[id] || 0) : '…'} products</small><small>📍 ${esc(s.location || 'No location')}</small>
        <small><span class="tg ${eff}">${eff[0].toUpperCase() + eff.slice(1)}</span></small><small class="go">Manage seller →</small></span></button>`;
    }).join('');
    return box.innerHTML;
  };
  document.addEventListener('click', (e) => {
    const c = e.target.closest('[data-seller]');
    if (c) { state.sellerDetail = c.dataset.seller; render(); window.scrollTo(0, 0); }
  });
  /* tapping the Sellers tab again returns to the list */
  document.addEventListener('click', (e) => { if (e.target.closest('#seg button')) state.sellerDetail = null; }, true);
  if (state.me && state.role === 'admin') render();
})();
