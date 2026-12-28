/* Reminder to fill in missing cost prices, so "You gained" is correct */
(function () {
  const st = document.createElement('style');
  st.textContent = `
.cr{display:flex;align-items:center;gap:.6rem;background:#fff6dc;border:1px solid #f3d98a;border-radius:.9rem;padding:.6rem .7rem;margin-bottom:.55rem;font-size:.75rem;color:#5c4300}
.cr b{display:block;font-size:.85rem;color:#14204a}.cr span{flex:1}.cr button{font:inherit;font-weight:800;border:0;border-radius:99px;background:#0d1b4c;color:#fff;padding:.45rem .7rem;white-space:nowrap;cursor:pointer}
#promo-box.costs{background:#f7f8fb}.costs h2{font-size:1.1rem;color:#0d1b4c;margin:.2rem 0}.costs h3{font-size:.9rem;margin:.9rem 0 .4rem}
.cl{display:flex;gap:.6rem;align-items:center;background:#fff;border:1px solid #e3e6f0;border-radius:.8rem;padding:.55rem;margin-bottom:.45rem}
.cl img,.cl i{width:3rem;height:3rem;flex:none;border-radius:.6rem;object-fit:cover;background:#eef0f6}.cl div{flex:1;min-width:0;font-size:.75rem;color:#69718f}.cl b{display:block;color:#14204a;font-size:.85rem}
.cl input{width:100%;height:2.3rem;min-height:0;font-size:16px;margin:.25rem 0 0}.cl button{font:inherit;font-weight:800;font-size:.75rem;border:1.5px solid #0d1b4c;background:#F5B82E;color:#0d1b4c;border-radius:.6rem;padding:.55rem .7rem;align-self:flex-end}`;
  document.head.appendChild(st);
  const items = () => state.items.filter((i) => state.costs && state.costs[i.id] == null);
  const sales = () => state.sales.filter((s) => s.cost == null && s.status !== 'void' && !Number(s.returned_qty));
  const line = (kind, id, pic, title, sub, ask) => `<div class="cl">${pic ? `<img src="${esc(mediaUrl(pic))}" alt="">` : '<i></i>'}<div><b>${esc(title)}</b>${sub}<input type="number" min="0" step="any" inputmode="decimal" placeholder="${ask}" aria-label="${ask} for ${esc(title)}"></div><button type="button" data-cost="${kind}" data-id="${id}">Save</button></div>`;
  function draw(box) {
    const a = items(), b = sales();
    box.innerHTML = `<div class="wrap"><h2>Add your cost prices</h2><p>This is what <b>you paid</b>. Buyers never see it.</p>
      ${a.length ? '<h3>Items in your shop</h3>' + a.map((i) => { const m = sortMedia(i).find((x) => x.kind === 'image'); return line('item', i.id, m && m.path, i.title, 'Selling at ' + esc(cash(i.price || 0)), 'You paid, for one'); }).join('') : ''}
      ${b.length ? '<h3>Past sales with no cost</h3>' + b.map((s) => line('sale', s.id, null, s.item_title, `Sold ${s.quantity || 1} on ${fmtDate(s.sold_at)} for ${esc(cash(s.amount))}`, 'You paid, for one')).join('') : ''}
      ${a.length || b.length ? '' : '<p>✅ All done. Your gain is now worked out properly.</p>'}
      <p id="cost-err" role="alert" style="color:#c4202f"></p><button type="button" class="btn ghost full" data-cost="close">Done</button></div>`;
  }
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-cost]'); if (!b) return;
    const kind = b.dataset.cost;
    if (kind === 'open') { const box = document.createElement('div'); box.id = 'promo-box'; box.className = 'costs'; box.style.cssText = 'position:fixed;inset:0;z-index:60;overflow:auto;padding:1rem'; document.body.appendChild(box); draw(box); return; }
    const box = document.getElementById('promo-box');
    if (kind === 'close') { box.remove(); render(); return; }
    const raw = b.parentElement.querySelector('input').value, v = Number(raw), err = box.querySelector('#cost-err');
    if (raw === '' || !(v >= 0)) { err.textContent = 'Type what you paid, then press Save.'; return; }
    b.disabled = true;
    guard(async () => {
      let error;
      if (kind === 'item') ({error} = await sb.from('item_costs').upsert({item_id: b.dataset.id, seller_id: state.me.id, cost_price: v}, {onConflict: 'item_id'}));
      else {
        const s = state.sales.find((x) => x.id === b.dataset.id);
        ({error} = await sb.rpc('edit_sale', {p_sale: s.id, p_amount: s.amount, p_cost: Math.round(v * (s.quantity || 1) * 100) / 100, p_sold_at: s.sold_at, p_customer_name: s.customer_name || null, p_customer_phone: s.customer_phone || null, p_due: s.due_date || null}));
      }
      if (error) { b.disabled = false; err.textContent = error.message; return; }
      if (kind === 'item') state.costs[b.dataset.id] = v; else state.sales.find((x) => x.id === b.dataset.id).cost = v;
      await loadSeller(); toast('Saved.'); draw(box);
    });
  });
  const prev = render;
  render = function () {
    prev.apply(this, arguments);
    const home = state.me && state.role !== 'admin' && state.tab === 'home' && document.querySelector('.h2 .sh');
    if (!home || effStatus(state.me) !== 'active') return;
    const n = items().length, m = sales().length;
    if (!n && !m) return;
    const what = [n ? `${n} item${n > 1 ? 's' : ''}` : '', m ? `${m} past sale${m > 1 ? 's' : ''}` : ''].filter(Boolean).join(' and ');
    home.insertAdjacentHTML('afterend', `<div class="cr"><span><b>${what} with no cost price</b>Your gain may look too high.</span><button type="button" data-cost="open">Add now</button></div>`);
  };
  if (state.me && state.role !== 'admin') render();
})();
