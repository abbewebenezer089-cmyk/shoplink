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
    if (open) open.querySelectorAll('[data-act="toggleVerified"]').forEach((b) => { b.textContent = /remove/i.test(b.textContent) ? 'Remove blue tick' : 'Verify seller'; });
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
  /* ---------- Categories: add, rename, delete safely ---------- */
  st.textContent += `
.cm{max-width:30rem;font-size:.82rem}.cm h2{font-size:1.05rem;color:#0d1b4c;margin:.2rem 0}.cm p{margin:.15rem 0 .6rem;color:#69718f;font-size:.75rem}
.cm .cg{background:#fff;border:1px solid #e3e6f0;border-radius:.75rem;padding:.45rem .55rem;margin-bottom:.4rem}
.cm .ln{display:flex;align-items:center;gap:.4rem}.cm .ln>span,.cm .ln>input,.cm .ln>select{flex:1;min-width:0}.cm .ln>span{font-weight:700;color:#0d1b4c;overflow-wrap:anywhere}
.cm input,.cm select{height:2.2rem;min-height:0;margin:0;font-size:16px;padding:0 .6rem;border:1px solid #d5daea;border-radius:.5rem}
.cm button{font:inherit;font-weight:700;font-size:.74rem;border-radius:.5rem;min-height:2.1rem;padding:0 .65rem;border:1.5px solid #0d1b4c;background:#fff;color:#0d1b4c;cursor:pointer;white-space:nowrap}
.cm button.gold{background:#F5B82E}.cm button.red{border-color:#c4202f;color:#c4202f}.cm .ask{margin-top:.4rem;font-size:.75rem}.cm form.ln{margin-top:.6rem}`;
  let ui = {id: null, mode: '', n: 0, msg: ''};
  const btn = (cls, attr, label) => `<button type="button" class="${cls}" ${attr}>${label}</button>`;
  renderCategories = function () {
    const rows = state.categories.map((c) => {
      const mine = ui.id === c.id, cancel = btn('', 'data-cm="cancel"', 'Cancel');
      if (mine && ui.mode === 'edit') return `<div class="cg"><div class="ln"><input id="cm-name" value="${esc(c.name)}" maxlength="30" aria-label="Category name">${btn('gold', 'data-cm="save"', 'Save')}${cancel}</div><p role="alert" style="color:#c4202f;margin:0">${esc(ui.msg)}</p></div>`;
      let ask = '';
      if (mine && ui.mode === 'del') ask = `<div class="ask">${ui.n ? `<b>${ui.n} product(s)</b> are in this category. Choose where to move them first.<div class="ln" style="margin-top:.35rem"><select id="cm-to" aria-label="Move products to"><option value="">Move to…</option>${state.categories.filter((x) => x.id !== c.id).map((x) => `<option value="${x.id}">${esc(x.name)}</option>`).join('')}</select>${btn('red', 'data-cm="remove"', 'Move &amp; delete')}${cancel}</div>` : `<div class="ln"><span>Delete this category?</span>${btn('red', 'data-cm="remove"', 'Yes, delete')}${cancel}</div>`}<p role="alert" style="color:#c4202f;margin:0">${esc(ui.msg)}</p></div>`;
      return `<div class="cg"><div class="ln"><span>${esc(c.name)}</span>${btn('', `data-cm="edit" data-id="${c.id}"`, '✎ Edit')}${btn('red', `data-cm="del" data-id="${c.id}"`, 'Delete')}</div>${ask}</div>`;
    }).join('');
    return `<main class="wrap cm"><h2>Categories (${state.categories.length})</h2><p>Sellers choose from this list when they post an item.</p>${rows}
      <form class="addcat ln" data-form="cat"><input name="name" placeholder="New category" maxlength="30" aria-label="New category" required><button class="gold" type="submit">+ Add</button></form></main>`;
  };
  async function reload() {
    const {data} = await sb.from('categories').select('*').order('sort').order('name');
    if (data) state.categories = data;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cm]'); if (!b) return;
    const a = b.dataset.cm;
    if (a === 'cancel') { ui = {id: null, mode: '', n: 0, msg: ''}; render(); return; }
    if (a === 'edit') { ui = {id: b.dataset.id, mode: 'edit', msg: ''}; render(); return; }
    guard(async () => {
      if (a === 'del') {
        const r = await sb.from('items').select('id', {count: 'exact', head: true}).eq('category_id', b.dataset.id);
        if (r.error) throw new Error(r.error.message);
        ui = {id: b.dataset.id, mode: 'del', n: r.count || 0, msg: ''}; render(); return;
      }
      let res;
      if (a === 'save') {
        const name = $('cm-name').value.trim();
        if (!name) { ui.msg = 'Type a name.'; render(); return; }
        res = await sb.rpc('admin_rename_category', {p_id: ui.id, p_name: name});
      } else {
        const to = $('cm-to') ? $('cm-to').value : null;
        if (ui.n && !to) { ui.msg = 'Choose where to move the products.'; render(); return; }
        res = await sb.rpc('admin_delete_category', {p_id: ui.id, p_move_to: to || null});
      }
      if (res.error) { ui.msg = res.error.message; render(); return; }
      ui = {id: null, mode: '', n: 0, msg: ''}; await reload(); render(); toast('Saved.');
    });
  });

  /* ---------- Blue tick: awarded by the admin, with a private reason ---------- */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-act="toggleVerified"]'); if (!b) return;
    e.preventDefault(); e.stopImmediatePropagation(); // replaces the old one-tap switch
    const seller = state.sellers.find((x) => x.id === b.dataset.v); if (!seller) return;
    const grant = !seller.verified, box = document.createElement('div');
    box.id = 'promo-box'; box.style.cssText = 'position:fixed;inset:0;z-index:60;background:#fff;overflow:auto;padding:1rem';
    box.innerHTML = `<form class="wrap"><h2>${grant ? 'Verify' : 'Remove blue tick from'} ${esc(seller.shop_name)}</h2>
      <label>Private reason (only admin sees it)<textarea name="reason" rows="3" maxlength="500" required style="width:100%;font-size:16px"></textarea></label>
      <p role="alert" style="color:#c4202f" id="v-err"></p><button type="submit" class="btn full">${grant ? 'Award blue tick' : 'Remove blue tick'}</button>
      <button type="button" class="btn ghost full" style="margin-top:.5rem" data-x>Cancel</button><h3>History</h3><div id="v-log">Loading…</div></form>`;
    document.body.appendChild(box);
    box.querySelector('[data-x]').onclick = () => box.remove();
    sb.from('verification_log').select('verified,reason,created_at').eq('seller_id', seller.id).order('created_at', {ascending: false}).limit(20).then(({data, error}) => {
      box.querySelector('#v-log').innerHTML = error ? 'Could not load the history.' : (data || []).map((r) => `<p><b>${r.verified ? 'Verified' : 'Tick removed'}</b>, ${fmtDate(r.created_at)}<br>${esc(r.reason)}</p>`).join('') || 'Nothing yet.';
    });
    box.querySelector('form').onsubmit = (ev) => {
      ev.preventDefault();
      const reason = ev.target.elements.reason.value.trim();
      if (!reason) return;
      guard(async () => {
        const {error} = await sb.rpc('admin_set_verified', {p_id: seller.id, p_verified: grant, p_reason: reason});
        if (error) { box.querySelector('#v-err').textContent = error.message; return; }
        seller.verified = grant; box.remove(); render(); toast(grant ? 'Seller verified.' : 'Blue tick removed.');
      });
    };
  }, true);

  if (state.me && state.role === 'admin') render();
})();
