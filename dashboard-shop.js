/* New My Shop page. Loaded after dashboard-home.js. Buttons use the app's existing actions. */
(function () {
  const st = document.createElement('style');
  st.textContent = `
body.shp{padding-top:0!important;background:#f7f8fb}body.shp #app>:not(.sp){display:none!important}body.shp header,body.shp .top-tools,body.shp footer{display:none!important}
.sp{max-width:30rem;margin:0 auto;padding:0 .6rem 5.5rem;color:#14204a;font-size:.8rem}.sp *{box-sizing:border-box}
.sp button,.sp a{font:inherit;cursor:pointer;text-decoration:none}.sp button:disabled{opacity:.5}
.sp .top{display:flex;align-items:center;gap:.5rem;background:#0d1b4c;color:#fff;margin:0 -.6rem .5rem;padding:.6rem .8rem;border-radius:0 0 1rem 1rem}
.top img{width:2.1rem;border-radius:.5rem}.top b{flex:1;font-size:1.15rem}.top b span{color:#F5B82E}.top button{background:none;border:0;color:#fff;font-size:1.4rem;padding:0 .4rem}
.sp .bx{background:#fff;border:1px solid #e6e9f3;border-radius:.85rem;padding:.55rem;margin-bottom:.5rem;box-shadow:0 2px 7px rgba(13,27,76,.06)}
.sp .info{display:flex;align-items:center;gap:.6rem;background:#0d1b4c;color:#fff}.info .lg{width:3.8rem;height:3.8rem;border-radius:50%;background:#fff;color:#0d1b4c;overflow:hidden;display:grid;place-items:center;font-size:1.4rem;font-weight:800;border:0;padding:0}
.lg img{width:100%;height:100%;object-fit:cover}.info div{flex:1;min-width:0;font-size:.72rem}.info h2{margin:0;font-size:1rem;color:#fff}
.on-tag{display:inline-block;background:#0f7a43;border-radius:99px;padding:0 .5rem;margin:.15rem 0;font-weight:700}
.sp .vs{background:#F5B82E;color:#0d1b4c;border:0;border-radius:99px;padding:.4rem .65rem;font-weight:800;white-space:nowrap}
.use{display:grid;grid-template-columns:1fr 1fr;gap:.8rem;font-weight:700;font-size:.72rem}.ub{height:.35rem;border-radius:9px;background:#e1e5f2;margin-top:.25rem}.ub i{display:block;height:100%;border-radius:9px;background:#1d44c7}
.two{display:grid;grid-template-columns:1fr 1fr;gap:.45rem;margin-bottom:.5rem}.sp .two>*{display:block;text-align:center;border-radius:.65rem;padding:.55rem;font-weight:800;border:1.5px solid #0d1b4c;background:#fff;color:#0d1b4c}.sp .two>a{background:#0f7a43;border-color:#0f7a43;color:#fff}
.hh{display:flex;justify-content:space-between;align-items:center;font-weight:800;font-size:.9rem;margin-bottom:.4rem}
.row{display:flex;gap:.45rem;overflow-x:auto}.row>div{flex:0 0 46%}.row video{width:100%;height:6rem;object-fit:cover;border-radius:.6rem;background:#000}.row small{display:flex;justify-content:space-between;align-items:center}
.sp .lk{background:none;border:0;color:#c4202f;font-weight:700;padding:.2rem}
.grid{display:grid;grid-template-columns:repeat(2,minmax(0,1fr));gap:.45rem}.sp .grid .bx{margin:0;padding:.35rem}
.ph{position:relative;display:flex;overflow-x:auto;scroll-snap-type:x mandatory;border-radius:.6rem;height:8rem;background:#eef0f6}.ph>*{flex:0 0 100%;width:100%;height:100%;object-fit:cover;scroll-snap-align:start}
.pw{position:relative}.sp-avail{position:absolute;z-index:2;top:.3rem;right:.3rem;background:#0f7a43;color:#fff;border-radius:99px;padding:0 .45rem;font-size:.65rem;font-weight:700}
.grid h4{margin:.3rem 0 0;font-size:.82rem}.grid p{margin:0;font-size:.68rem;color:#6d7490;overflow-wrap:anywhere}
.pr{font-weight:800;font-size:.92rem;margin:.15rem 0}.pr s{font-weight:500;color:#8a90a6;font-size:.7rem;margin-left:.3rem}.pr em{font-style:normal;background:#c4202f;color:#fff;border-radius:99px;padding:0 .3rem;font-size:.62rem;margin-left:.25rem}
.ac{display:grid;grid-template-columns:1fr 1fr 1fr;gap:.2rem}.sp .ac button{min-height:2.2rem;border-radius:.5rem;font-weight:800;font-size:.68rem;padding:.2rem;border:1.5px solid #0d1b4c;background:#fff;color:#0d1b4c}.sp .ac button:first-child{background:#F5B82E}.sp .ac button:last-child{border-color:#c4202f;color:#c4202f}
.sp .add{display:block;width:100%;background:#F5B82E;border:2px solid #0d1b4c;color:#0d1b4c;border-radius:.8rem;padding:.65rem;font-weight:800;font-size:.95rem;margin:.55rem 0}
body.shp #seg button:nth-child(2){background:#0d1b4c!important;color:#F5B82E!important;border-radius:.7rem}
body.shp #seg button{display:flex;flex-direction:column;align-items:center;font-size:.72rem;min-height:3.3rem}#seg svg{width:1.3rem;height:1.3rem;fill:none;stroke:currentColor;stroke-width:2}`;
  document.head.appendChild(st);
  st.textContent += `
.top small{display:block;font-size:.62rem;font-weight:500}.top b{line-height:1.1}.top .fc{width:2rem;height:2rem;border-radius:50%;overflow:hidden;background:#F5B82E;color:#0d1b4c;display:grid;place-items:center;font-size:.85rem;font-weight:800;padding:0}.fc img{width:100%;height:100%;object-fit:cover;border-radius:0}
.sp .top{padding:.4rem .8rem}.sp .bx,.sp .two{margin-bottom:.35rem}.sp .info{padding:.45rem}.info .lg{width:3.4rem;height:3.4rem}.info div{line-height:1.35}
.sp .two>*{padding:.4rem}.sp .use{padding:.4rem .55rem}.hh{margin-bottom:.25rem}.sp .hh .vs{padding:.25rem .6rem}.sp .hh button.all{background:none;border:0;color:#1d44c7;font-weight:800}
.row>div{flex:0 0 88%;display:flex;gap:.5rem;align-items:center}.row video{width:56%;height:6.4rem}.row small{display:block;flex:1;min-width:0}.row small b{display:block;font-size:.75rem}.row small a{display:inline-block;background:#e8efff;color:#1d44c7;border-radius:.5rem;padding:.15rem .5rem;font-weight:800;margin-right:.3rem}
.sp .great{display:flex;width:100%;gap:.6rem;align-items:center;text-align:left;background:#fdedc0;color:#14204a;padding:.4rem .7rem}.great span{flex:1;font-size:.7rem}.great b{display:block;font-size:.8rem}
.ph{height:8.4rem}.grid h4{margin-top:.2rem;font-size:.76rem}.pr{margin:0;font-size:.85rem}.grid p{font-size:.63rem}.sp .ac button{min-height:1.9rem;font-size:.66rem}.sp .add{margin:.4rem 0;padding:.45rem}`;
  let all = false;
  document.addEventListener('click', (e) => { if (e.target.closest('[data-all]')) { all = !all; render(); } });
  const src = (m) => esc(mediaUrl(m.path)), cur = (v) => esc(money(v, curOf(state.me)));
  function card(i, active) {
    const media = sortMedia(i), cat = state.categories.find((c) => c.id === i.category_id);
    const deal = Number(i.discount_price) > 0 && Number(i.discount_price) < Number(i.price);
    const sold = state.sales.filter((s) => s.item_id === i.id && s.status !== 'void').reduce((t, s) => t + Number(s.quantity || 1) - Number(s.returned_qty || 0), 0);
    return `<article class="bx${state.highlight === i.id ? ' hl' : ''}" id="item-${i.id}"><div class="pw"><div class="ph">${media.map((m) => m.kind === 'video' ? `<video src="${src(m)}" controls playsinline preload="metadata"></video>` : `<img src="${src(m)}" alt="${esc(i.title)}" loading="lazy">`).join('')}</div>
      <span class="sp-avail"${i.status === 'sold' ? ' style="background:#c4202f"' : ''}>${i.status === 'sold' ? 'Sold' : 'Available'}</span></div>
      <h4>${esc(i.title)}</h4>${state.highlight === i.id ? '<p><b>A customer asked about this item</b></p>' : ''}<p>${esc(cat ? cat.name : '')} • ID: ${esc(productCode(i))}</p>
      <div class="pr">${i.price == null ? '' : deal ? `${cur(i.discount_price)}<s>${cur(i.price)}</s><em>-${Math.round((1 - i.discount_price / i.price) * 100)}%</em>` : cur(i.price)}</div>
      <p>${i.quantity} in stock${media.length > 1 ? ' • swipe pictures' : ''}</p>
      <div class="ac"><button type="button" data-act="sellSheet" data-v="${i.id}">${sold ? 'Sold: ' + sold : 'Sold'}</button><button type="button" data-act="openEdit" data-v="${i.id}" ${active ? '' : 'disabled'}>Edit</button><button type="button" data-act="delMine" data-v="${i.id}">${state.pendingDel === i.id ? 'Sure?' : 'Delete'}</button></div></article>`;
  }
  renderShop = function () {
    const p = state.me, eff = effStatus(p), active = eff === 'active', u = usage(), link = shopUrl(), vids = state.promoVideos || [];
    const use = (n, max, label) => `<div>${n} of ${max} ${label}<div class="ub"><i style="width:${Math.min(100, n / max * 100)}%"></i></div></div>`;
    return `<main class="sp"><div class="top"><img src="icon-192-2.png" alt=""><b>Shop<span>Link</span><small>Sell • Manage • Grow</small></b><button type="button" data-go="notes" aria-label="Notifications">🔔</button><button type="button" class="fc" data-go="account" aria-label="My account">${p.photo_path ? `<img src="${esc(mediaUrl(p.photo_path))}" alt="">` : esc((p.full_name || 'S')[0])}</button><button type="button" data-act="menu" aria-label="More">⋮</button></div>
    <section class="bx info"><button type="button" class="lg" data-act="tab" data-v="profile" aria-label="Edit shop information">${p.logo_path ? `<img src="${esc(mediaUrl(p.logo_path))}" alt="">` : esc((p.shop_name || 'S')[0])}</button>
      <div><h2>${esc(p.shop_name)}</h2>${esc(p.shop_type || '')}<br>${active ? '<span class="on-tag">✔ Active</span><br>' : `<span class="on-tag" style="background:#c4202f">${eff === 'suspended' ? 'Suspended' : eff === 'expired' ? 'Expired' : 'Not active'}</span><br>`}Expires: ${fmtDate(p.expires_at)}<br><button type="button" data-act="tab" data-v="profile" style="background:none;border:0;color:#F5B82E;padding:0">✎ Edit shop</button></div>
      <a class="vs" href="${esc(link)}">View Shop →</a></section>
    ${active ? '' : `<p class="notice">${esc(NOTES[eff] || '')}</p>`}
    <section class="bx use">${use(u.image, 80, 'pictures')}${use(u.video, 5, 'videos')}</section>
    ${active ? `<div class="two"><a target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Visit my shop on ShopLink: ' + link)}">Share on WhatsApp</a><button type="button" data-act="copyShopLink">Copy Shop Link</button></div>` : ''}
    <section class="bx"><div class="hh">▶ Promotional Videos<button type="button" class="vs" data-act="openPromo" ${active && u.video < 5 ? '' : 'disabled'}>Add Video +</button></div>
      ${vids.length ? `<div class="row">${vids.map((v) => `<div><video src="${src(v)}#t=0.5" controls playsinline preload="metadata"></video><small><b>Promotional video</b>${esc(p.shop_name)}<br><a href="${esc(link)}">View Shop →</a><span class="dur"></span><br><button type="button" class="lk" data-act="delPromo" data-v="${v.id}">${state.pendingDel === 'promo-' + v.id ? 'Tap again' : 'Delete'}</button></small></div>`).join('')}</div>` : '<p style="margin:0;color:#6d7490">No videos yet. Add a short one, up to 1 minute.</p>'}</section>
    <button type="button" class="bx great" data-act="tab" data-v="sales">📈<span><b>Keep your shop growing</b>Post good products and videos.</span>›</button>
    <div class="hh">My Products (${state.items.length})${state.items.length > 2 ? `<button type="button" class="all" data-all>${all ? 'Show less' : 'View All →'}</button>` : ''}</div>
    <div class="grid">${(all || state.highlight ? state.items : state.items.slice(0, 2)).map((i) => card(i, active)).join('')}</div>${state.items.length ? '' : '<p>You have no items yet.</p>'}
    <button type="button" class="add" data-act="openAdd" ${active ? '' : 'disabled'}>＋ Add Item</button></main>`;
  };
  document.addEventListener('loadedmetadata', (e) => { const box = e.target.closest && e.target.closest('.row > div'); if (box && isFinite(e.target.duration)) { const s = Math.round(e.target.duration); box.querySelector('.dur').textContent = Math.floor(s / 60) + ':' + String(s % 60).padStart(2, '0'); } }, true);
  const prev = render;
  render = function () { prev(); document.body.classList.toggle('shp', !!state.me && state.role !== 'admin' && state.tab === 'shop'); };
  if (state.me && state.role !== 'admin') render();
})();
