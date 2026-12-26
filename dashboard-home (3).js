/* New seller home screen. Loaded after dashboard-pro.js. Uses only the seller's own records. */
(function () {
  const I = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const P = {bell:'M6 16V11a6 6 0 0 1 12 0v5l2 2H4zM10 21h4',box:'M21 8l-9-5-9 5 9 5zM3 8v8l9 5 9-5V8M12 13v8',chat:'M4 5h16v12H9l-5 4z',up:'M3 17l6-6 4 4 8-8M15 7h6v6',bars:'M5 20v-7M12 20V4M19 20v-11',add:'M12 16V5M7 10l5-5 5 5M4 20h16',cart:'M3 4h2l2 12h11l2-8H6M9 20h.01M17 20h.01',home:'M3 11l9-8 9 8v10h-6v-6H9v6H3z',shop:'M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16',acc:'M5 3h14v18H5zM9 8h6M9 12h6M9 16h3',user:'M12 12a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM4 21a8 8 0 0 1 16 0'};
  const st = document.createElement('style');
  st.textContent = `
body.home2{padding-top:0!important;background:#fff}body.home2 header,body.home2 .top-tools,body.home2 footer{display:none!important}
.h2{max-width:30rem;margin:0 auto;padding:0 .6rem 5.5rem;color:#14204a}.h2 *{box-sizing:border-box}
.h2 svg,#seg svg{width:1.35rem;height:1.35rem;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.h2 button,.h2 a{font:inherit;cursor:pointer;text-decoration:none;color:inherit;border:0;background:none;padding:0}
.hd{display:flex;align-items:center;gap:.5rem;background:#0d1b4c;color:#fff;margin:0 -.6rem .55rem;padding:.7rem .8rem;border-radius:0 0 1.1rem 1.1rem}
.hd img{width:2.4rem;height:2.4rem;border-radius:.6rem;object-fit:cover}.hd .nm{flex:1;line-height:1.1;font-size:1.3rem;font-weight:800}.hd .nm span{color:#F5B82E}.hd small{display:block;font-size:.7rem;font-weight:500;color:#fff}
.h2 .hd button{color:#fff;position:relative;display:flex;align-items:center;gap:.2rem}.dt{position:absolute;top:0;right:0;width:.6rem;height:.6rem;border-radius:50%;background:#e5343d}
.av{width:2.3rem;height:2.3rem;border-radius:50%;background:#F5B82E;color:#0d1b4c;display:grid;place-items:center;font-weight:800;overflow:hidden}
.cd{background:#fff;border:1px solid #e8ebf4;border-radius:.95rem;box-shadow:0 2px 8px rgba(13,27,76,.07);margin-bottom:.55rem;padding:.55rem}
.h2 .av img{width:100%;height:100%;object-fit:cover;border-radius:0}.sh{display:flex;align-items:center;gap:.6rem;background:#0d1b4c;color:#fff}.sh .av{width:3.4rem;height:3.4rem}.sh div{flex:1;min-width:0;font-size:.72rem}.sh b{display:block;font-size:1rem}
.h2 .yb{background:#F5B82E;color:#0d1b4c;font-weight:800;border-radius:99px;padding:.45rem .7rem;font-size:.8rem;white-space:nowrap}
.four{display:grid;grid-template-columns:repeat(4,1fr);gap:.3rem;text-align:center}.h2 .four button{display:flex;flex-direction:column;align-items:center;gap:.15rem;font-size:.68rem;font-weight:600;color:#14204a;min-width:0}
.four svg{color:#1d44c7}.four b{font-size:.85rem;white-space:nowrap}.h2 .acts button{background:#eef2fd;border-radius:.7rem;padding:.55rem .1rem;font-weight:800}
.h2 .mini{display:grid;grid-template-columns:repeat(3,1fr);gap:.35rem;margin-bottom:.55rem}.h2 .mini button{border:1.5px solid #0d1b4c;border-radius:.6rem;padding:.4rem;font-size:.75rem;font-weight:800}
.gr{position:relative;overflow:hidden;background:linear-gradient(110deg,#ffe58a,#F5B82E);border:0;min-height:7.2rem}.gr h3{margin:0;font-size:1.15rem}.gr p{margin:.2rem 0 .45rem;font-size:.75rem;max-width:58%;font-weight:600}
.h2 .gr button{background:#0d1b4c;color:#fff;border-radius:99px;padding:.4rem .9rem;font-weight:800;font-size:.8rem}.gr img{position:absolute;right:0;bottom:0;width:40%;max-width:11rem}
.vh{display:flex;justify-content:space-between;font-weight:800;font-size:.88rem;margin-bottom:.4rem}
.vr{display:grid;grid-template-columns:repeat(4,1fr);gap:.35rem}.vr>*{position:relative;height:4.2rem;border-radius:.6rem;overflow:hidden;background:#eef2fd}.vr video{width:100%;height:100%;object-fit:cover}
.vr i{position:absolute;inset:0;margin:auto;width:1.6rem;height:1.6rem;border-radius:50%;background:rgba(13,27,76,.75);color:#fff;font-style:normal;font-size:.65rem;display:grid;place-items:center;pointer-events:none}.vr em{position:absolute;right:.2rem;bottom:.2rem;background:#000a;color:#fff;font-size:.6rem;font-style:normal;border-radius:.3rem;padding:0 .25rem}
.h2 .vr button{font-size:.7rem;font-weight:800;color:#1d44c7}
.h2 .pf{display:flex;width:100%;align-items:center;gap:.6rem;background:#e3f6e8;text-align:left;font-size:.72rem;padding:.55rem}.pf b{display:block;font-size:.85rem}.pf svg{color:#0f7a43}
body.home2 #seg{display:grid!important;background:#fff}body.home2 #seg button{background:none!important;color:#0d1b4c!important;display:flex;flex-direction:column;align-items:center;font-size:.72rem;font-weight:700;border-bottom:3px solid transparent;border-radius:0;min-height:3.3rem}
body.home2 #seg button.on,body.home2 #seg button[aria-selected="true"],body.home2 #seg button[aria-current="page"]{border-bottom-color:#F5B82E}
@media(max-width:340px){.four b,.h2 .four button{font-size:.62rem}}`;
  document.head.appendChild(st);
  const net = (a, b) => state.sales.filter((s) => s.status !== 'void' && new Date(s.sold_at) >= a && new Date(s.sold_at) < b).reduce((t, s) => t + Number(s.amount) - Number(s.returned_amount || 0), 0);
  renderHome = function () {
    const me = state.me, now = Date.now(), D = 864e5, from = new Date(now - 30 * D), t = calc((d) => d >= from);
    const wk = net(now - 7 * D, now + D), prev = net(now - 14 * D, now - 7 * D), pc = prev ? Math.round((wk - prev) / prev * 100) : null;
    const taps = (state.events || []).filter((e) => e.kind === 'enquiry' && new Date(e.created_at) > now - 7 * D).length;
    const perf = pc === null ? ['Keep recording your sales', 'Not enough sales yet to compare weeks.'] : pc >= 0 ? ['Your store is performing well!', `Sales ${pc ? 'increased by ' + pc + '%' : 'stayed the same'} this week.`] : ['Sales are slower this week', `Down ${-pc}% from last week. Try a promotion.`];
    const logo = me.logo_path ? `<img src="${esc(mediaUrl(me.logo_path))}" alt="">` : '<img src="icon-192-2.png" alt="ShopLink">';
    const face = me.photo_path ? `<img src="${esc(mediaUrl(me.photo_path))}" alt="">` : esc((me.full_name || 'S')[0]);
    const b = (act, icon, label, val, extra) => `<button type="button" data-act="${act}" ${extra || ''}>${I(P[icon])}${val === '' ? '' : `<b>${esc(String(val))}</b>`}<span>${label}</span></button>`;
    const vids = (state.promoVideos || []).slice(0, 3);
    const eff = effStatus(me), ok = eff === 'active';
    const word = {suspended: 'Suspended', expired: 'Expired', pending: 'Not yet activated'}[eff] || 'Not active';
    const msg = {suspended: 'Your account has been suspended.', expired: 'Your account has expired.', pending: 'Your account is waiting for activation.'}[eff] || 'Your account is not active.';
    return `<main class="h2">
    <div class="hd"><img src="icon-192-2.png" alt=""><div class="nm">Shop<span>Link</span><small>Sell • Manage • Grow</small></div>
      <button type="button" data-go="notes" aria-label="Notifications">${I(P.bell)}${state.newMsg ? '<i class="dt"></i>' : ''}</button><button type="button" data-go="account" aria-label="My account"><span class="av">${logo}</span></button><button type="button" data-act="menu" aria-label="More">⋮</button></div>
    <section class="cd sh"><span class="av">${logo}</span><div><b>${esc(me.shop_name || 'My shop')}</b>${me.verified ? '✔ Verified Seller<br>' : ''}${ok ? (me.expires_at ? 'Active until ' + fmtDate(me.expires_at) : '') : `<span style="display:inline-block;background:#c4202f;color:#fff;border-radius:99px;padding:.1rem .6rem;font-weight:800">${word}</span>`}</div>
      <a class="yb" href="shops.html?shop=${encodeURIComponent(me.shop_slug || '')}">View Shop →</a></section>
    ${ok ? '' : `<section class="cd" role="alert" style="background:#fff0f1;border-color:#f3b8bd;color:#a3121f"><b>${msg}</b><br>${eff === 'suspended' ? 'You can view your past records and reports, but you cannot record or change anything.' : 'You cannot add products, videos or promotions. Your records and reports are still here.'}<br><button type="button" data-act="goMessages" style="margin-top:.4rem;font-weight:800;text-decoration:underline">Message ShopLink</button></section>`}
    <section class="cd four">${b('tab', 'box', 'Products', state.items.length, 'data-v="shop"')}${b('tab', 'chat', 'Order taps, 7 days', taps, 'data-v="sales"')}${b('tab', 'up', 'Sales, 30 days', cash(t.revenue), 'data-v="sales"')}${b('tab', 'bars', 'Profit, 30 days', cash(t.net), 'data-v="sales"')}</section>
    <section class="cd four acts">${ok ? b('openAdd', 'add', 'Add Product', '') : b('tab', 'box', 'My Products', '', 'data-v="shop"')}${b('openRec', 'cart', 'Record Sale', '')}${b('goStock', 'box', 'Inventory', '')}${b('h-report', 'bars', 'View Reports', '')}</section>
    <div class="mini"><button type="button" data-act="openExpense">Add expense</button>${ok ? '<button type="button" data-act="openStockPick">Add stock</button>' : ''}<button type="button" data-act="copyShopLink">Copy shop link</button></div>
    <div${ok ? '' : ' hidden'}>
    <section class="cd gr"><h3>Grow Your Sales</h3><p>Run a promotion and reach more customers!</p><button type="button" data-act="h-promo">Create Promo →</button><img src="promo-basket.png" alt=""></section>
    <section class="cd"><div class="vh"><span>▶ Promotional Videos</span><button type="button" data-act="tab" data-v="shop">See All →</button></div>
      <div class="vr">${vids.map((v) => `<div data-act="h-play"><video src="${esc(mediaUrl(v.path))}#t=0.5" preload="metadata" playsinline></video><i>▶</i><em></em></div>`).join('')}<button type="button" data-act="openPromo">＋<br>Add Video</button></div></section>
    </div>
    <button type="button" class="cd pf" data-act="h-report">${I(P.up)}<span style="flex:1"><b>${perf[0]}</b>${perf[1]}</span>›</button></main>`;
  };

  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act="openAdd"],[data-act="openPromo"],[data-act="h-promo"],[data-act="openStockPick"]');
    if (!el || !state.me || effStatus(state.me) === 'active') return;
    e.preventDefault(); e.stopImmediatePropagation();
    toast(effStatus(state.me) === 'suspended' ? 'Your account has been suspended.' : 'Your account is not active.');
  }, true);

  const WRITE = ['openAdd','openEdit','openPromo','h-promo','openStockPick','openRec','openSale','openExpense','sellSheet','delMine','delPromo','delTxn','payDebt','recPick','recManual','returnSale','stockAdj','stockBuy','writeOff'].map((a) => `[data-act="${a}"]`);
  st.textContent += WRITE.map((q) => 'body.susp ' + q).join(',') + ',body.susp .mini [data-act="openStockPick"]{display:none!important}';
  document.addEventListener('click', (e) => {
    if (!state.me || state.me.status !== 'suspended' || !e.target.closest(WRITE.join(','))) return;
    e.preventDefault(); e.stopImmediatePropagation(); toast('Your account has been suspended.');
  }, true);

  /* promotions */
  function promoSheet() {
    const items = state.items.filter((i) => Number(i.price) > 0 && i.status !== 'sold');
    const box = document.createElement('div');
    box.id = 'promo-box'; box.style.cssText = 'position:fixed;inset:0;background:#fff;z-index:60;overflow:auto;padding:1rem';
    box.innerHTML = `<form class="wrap"><h2>Create promo</h2>${items.map((i) => `<label style="display:flex;gap:.5rem;align-items:center"><input type="checkbox" name="item" value="${i.id}" style="width:auto">${esc(i.title)}, ${esc(cash(i.price))}</label>`).join('') || '<p>Add a product with a price first.</p>'}
      <p><label style="display:inline"><input type="radio" name="type" value="pc" checked style="width:auto"> Percentage</label> &nbsp; <label style="display:inline"><input type="radio" name="type" value="fx" style="width:auto"> Fixed amount</label></p>
      <label><span id="p-lab">Percent off</span><input name="val" type="number" min="1" step="any" inputmode="decimal"></label>
      <label>Ends on<input name="end" type="date" min="${todayText()}"></label><label>Promo details<input name="note" maxlength="120"></label>
      <div id="p-view"></div><p id="p-err" style="color:#c4202f"></p><button class="btn full">Publish promo</button><button type="button" class="btn ghost full" data-close style="margin-top:.5rem">Cancel</button></form>`;
    document.body.appendChild(box);
    const f = box.querySelector('form');
    const work = () => { const v = Number(f.elements.val.value), pc = f.elements.type.value === 'pc';
      return [...f.querySelectorAll('[name=item]:checked')].map((c) => { const i = state.items.find((x) => x.id === c.value), p = Math.round((pc ? i.price * (1 - v / 100) : i.price - v) * 100) / 100; return {i, p, ok: v > 0 && p > 0 && p < Number(i.price)}; }); };
    f.addEventListener('input', (e) => {
      if (e.target.name === 'type') { f.elements.val.value = ''; box.querySelector('#p-lab').textContent = e.target.value === 'pc' ? 'Percent off' : 'Amount off (' + curOf(state.me) + ')'; }
      box.querySelector('#p-view').innerHTML = work().map((r) => `<p>${esc(r.i.title)}: <s>${esc(cash(r.i.price))}</s> <b>${r.ok ? esc(cash(r.p)) : 'not allowed'}</b></p>`).join('');
    });
    box.querySelector('[data-close]').onclick = () => box.remove();
    f.onsubmit = (e) => {
      e.preventDefault();
      const rows = work(), end = f.elements.end.value, err = box.querySelector('#p-err');
      if (!rows.length || rows.some((r) => !r.ok) || !end || end < todayText()) { err.textContent = 'Choose products, a discount that leaves a price above zero, and an end date.'; return; }
      guard(async () => {
        for (const r of rows) {
          const {error} = await sb.from('items').update({discount_price: r.p, promo_ends_at: new Date(end + 'T23:59:59').toISOString(), promo_note: f.elements.note.value.trim() || null}).eq('id', r.i.id);
          if (error) throw new Error(error.message);
        }
        box.remove(); await loadSeller(); render(); toast('Promo published.');
      });
    };
  }
  document.addEventListener('click', (e) => {
    const el = e.target.closest('[data-act]'); if (!el) return;
    const a = el.dataset.act;
    if (a === 'h-promo') promoSheet();
    if (a === 'h-report') { state.tab = 'sales'; state.salesView = 'report'; render(); window.scrollTo(0, 0); }
    if (a === 'h-play') { const v = el.querySelector('video'); v.controls = true; el.querySelector('i').remove(); v.play(); }
  });
  document.addEventListener('loadedmetadata', (e) => { const em = e.target.parentElement && e.target.parentElement.querySelector('em'); if (em && isFinite(e.target.duration)) { const s = Math.round(e.target.duration); em.textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); } }, true);

  /* Accounting pages: smaller type, fewer colours, same style as Home */
  st.textContent += `
body.acc{padding-top:2.8rem!important;background:#fff}body.acc header{display:none}
body.acc #app{color:#3a4054;font-size:.85rem}
body.acc #app main{max-width:34rem;padding-left:.75rem;padding-right:.75rem}
body.acc h2{font-size:1.1rem;color:#0d1b4c;margin:.5rem 0}
body.acc h3,body.acc .sec3{font-size:.9rem!important;color:#0d1b4c;margin:.9rem 0 .4rem!important}
body.acc p,body.acc .lead,body.acc .muted,body.acc .hint,body.acc small{font-size:.75rem;color:#737a8f;margin-top:.2rem}
body.acc .stats{display:grid;grid-template-columns:1fr 1fr;gap:.4rem;justify-items:stretch}body.acc .stats>.stat{width:100%!important;max-width:none!important;margin:0!important;box-sizing:border-box}body.acc .stats>.stat.net{grid-column:1/-1}
body.acc .stat{padding:.45rem .6rem;border:1px solid #e8ebf2;border-radius:.7rem;background:#f7f8fb;box-shadow:none;min-height:0}
body.acc .stat *{font-size:.72rem;margin:0;font-weight:500}
body.acc .stat b,body.acc .stat strong{font-size:1rem;font-weight:700;color:#0d1b4c}
body.acc .stat.in b,body.acc .stat.in strong{color:#0f7a43}body.acc .stat.out b,body.acc .stat.out strong{color:#c4202f}
body.acc .stat.net{background:#0d1b4c}body.acc .stat.net *{color:#fff}
body.acc .btn,body.acc .pillbtn,body.acc .back,body.acc .chip,body.acc .retbtn{font-size:.78rem!important;font-weight:600;min-height:2.2rem;height:auto;padding:.35rem .7rem;border-width:1px;border-radius:.6rem}
body.acc .salesbtns{display:grid;grid-template-columns:1fr 1fr;gap:.4rem}body.acc .salesbtns .btn{margin:0;width:100%}
body.acc .txn,body.acc .line{padding:.4rem 0;min-height:0;font-size:.82rem;gap:.4rem}
body.acc .txn b,body.acc .txn strong,body.acc .amt{font-size:.82rem;font-weight:600}
body.acc .x{width:1.8rem;height:1.8rem;min-height:0;font-size:.85rem}
body.acc table{font-size:.75rem}
body.acc details summary{color:#0d1b4c;font-weight:700;font-size:.9rem;margin:.9rem 0 .4rem;cursor:pointer}
body.acc .top-tools button{font-size:.75rem;min-height:2rem}
body.acc #seg{background:#fff}body.acc #seg button{background:none!important;color:#0d1b4c!important;display:flex;flex-direction:column;align-items:center;font-size:.72rem;border-radius:0;border-bottom:3px solid transparent;min-height:3.3rem}
body.acc #seg button:nth-child(3){border-bottom-color:#F5B82E}`;
  let moreOpen = false;
  function tidyAccounts() {
    document.querySelectorAll('#app .stat').forEach((c) => {
      const t = c.textContent.toLowerCase();
      c.classList.add(/net profit/.test(t) ? 'net' : /expense|return|discount|cost|bad|owe/.test(t) ? 'out' : /sales \(|gross|profit|received/.test(t) ? 'in' : 'plain');
    });
    const h = [...document.querySelectorAll('#app h3')].find((x) => x.textContent.startsWith('Customers who found you'));
    if (!h || !h.nextElementSibling) return;
    const d = document.createElement('details');
    d.innerHTML = '<summary>Customers who found you</summary>'; d.open = moreOpen;
    d.addEventListener('toggle', () => { moreOpen = d.open; });
    d.appendChild(h.nextElementSibling); h.replaceWith(d);
  }
  const prevRender = render, NAV = ['home', 'shop', 'acc', 'user'];
  render = function () {
    prevRender();
    const on = !!state.me && state.role !== 'admin';
    document.body.classList.toggle('home2', on && state.tab === 'home');
    document.body.classList.toggle('susp', on && state.me.status === 'suspended');
    document.body.classList.toggle('acc', on && ['sales', 'returns', 'stock'].includes(state.tab));
    if (on && state.tab === 'sales') tidyAccounts();
    if (on) document.querySelectorAll('#seg button').forEach((b, n) => { if (NAV[n] && !b.querySelector('svg')) b.innerHTML = I(P[NAV[n]]) + '<span>' + b.textContent.replace(/[^A-Za-z ]/g, '').trim() + '</span>'; });
    const more = document.querySelector('#overlay [data-settings]');
    if (more && !document.querySelector('#overlay [data-act="logout"]')) more.insertAdjacentHTML('afterend', '<button type="button" class="btn danger full" style="margin-top:.6rem" data-act="logout">Log out</button>');
  };
  if (state.me && state.role !== 'admin') render();
})();
