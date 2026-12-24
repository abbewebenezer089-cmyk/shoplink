/* ShopLink seller dashboard: added on top of the existing app, reads the seller's own records only */
(function () {
  let days = 30;
  const DAY = 864e5, qty = (i) => i.quantity == null ? 1 : Number(i.quantity);
  const css = document.createElement('style');
  css.textContent = `
.side{display:none}
.pnav{display:flex;gap:.4rem;overflow-x:auto;margin-bottom:.8rem}
.pnav button,.side button,.per button{font:inherit;font-weight:700;font-size:.85rem;border:0;background:none;color:#1E2347;cursor:pointer;white-space:nowrap;border-radius:.6rem;padding:.55rem .8rem}
.pnav button{background:#fff;border:1px solid #e3e6f0}
.per{display:flex;gap:.2rem;margin-bottom:.8rem}.per button.on{background:#1E2347;color:#fff}
.kpis{display:grid;grid-template-columns:repeat(2,1fr);gap:.6rem}
.card-p{background:#fff;border:1px solid #e3e6f0;border-radius:.9rem;padding:.9rem;box-shadow:0 1px 3px rgba(30,35,71,.05);min-width:0}
.card-p h3{margin:0 0 .6rem;font-size:1rem}
.kpis small{color:#5b6085;font-weight:600}.kpis b{display:block;font-size:1.15rem;margin-top:.25rem;overflow-wrap:anywhere}
.grid-p{display:grid;gap:.6rem;margin:.6rem 0}
.line{display:flex;justify-content:space-between;gap:.6rem;padding:.45rem 0;border-bottom:1px solid #eef0f6;font-size:.9rem}
.line.total{border:0;font-weight:800;font-size:1rem}
.line small{display:block;color:#5b6085}
.note{font-size:.8rem;color:#8a5a00;margin:.5rem 0 0}
.side{display:flex;flex-direction:column;position:fixed;top:0;bottom:0;left:0;width:14rem;background:#1b2238;padding:1rem .6rem;overflow-y:auto;z-index:5;transform:translateX(-100%);transition:transform .2s}
.side:empty{display:none}.menu-open .side{transform:none;box-shadow:0 0 0 100vw rgba(10,15,30,.45)}
.side b{color:#fff;font-size:1.15rem;margin:0 .7rem 1rem}
.side button{display:flex;align-items:center;gap:.7rem;color:#c3c9da;text-align:left;font-weight:500;border-radius:6px;padding:.65rem .7rem}
.side button.on{background:#2f3b5f;color:#fff;box-shadow:inset 3px 0 #F5B82E}
.side svg,.menu svg{width:18px;height:18px;fill:none;stroke:currentColor;stroke-width:1.7;stroke-linecap:round;stroke-linejoin:round}
.menu{display:flex;align-items:center;gap:.5rem;font:inherit;font-weight:600;background:#fff;border:1px solid #dfe3ec;border-radius:6px;padding:.45rem .7rem;margin-bottom:.7rem;color:#1b2238}
body.pro-on{background:#f7f8fa}body.pro-on #seg{display:none}
.pro-on .htop{padding-bottom:.4rem}
.pro-on .card-p{border-radius:8px;box-shadow:none;border-color:#e4e7ee;padding:.8rem}
.pro-on .card-p h3{font-size:.9rem;font-weight:700;border-bottom:1px solid #eef0f4;padding-bottom:.55rem}
.pro-on .kpis{gap:.5rem}.pro-on .kpis small{font-size:.75rem;font-weight:500}.pro-on .kpis b{font-size:1.1rem;font-weight:700}
.pro-on .per{margin-top:.6rem;display:inline-flex;gap:0;border:1px solid #dfe3ec;border-radius:6px;background:#fff;overflow:hidden}
.pro-on .per button{border-radius:0;font-weight:500;padding:.4rem .7rem;font-size:.8rem}.pro-on .per button.on{background:#1b2238}
.pro-on .line{font-size:.82rem}
.pro-on .dashboard-home .hbig,.pro-on .dashboard-home .hpills .pillbtn{min-height:2.5rem;height:auto;padding:.5rem .8rem;border-radius:6px;font-size:.85rem;border-width:1px}
.pro-on .dashboard-home .hlink{border-radius:8px;border-width:1px}
.pro-on .dashboard-home .hlink .pillbtn{border-radius:6px;border-width:1px;min-height:2.4rem;font-size:.82rem}
@media(min-width:900px){
 body.pro-on{padding-left:14rem}.side{transform:none}.menu{display:none}
 body.pro-on #app .wrap{max-width:72rem}
 .kpis{grid-template-columns:repeat(4,1fr)}
 .grid-p{grid-template-columns:2fr 1fr}
}
.side .short{display:none}
body.pro-on header{display:none}
.side .side-end{margin-top:auto;display:flex;flex-direction:column;align-items:stretch;gap:.4rem;padding-top:.8rem}
.side .side-end button{justify-content:center;background:none;border:1px solid #3a4466;color:#fff;border-radius:6px;min-height:2.3rem;width:100%;font-size:.8rem;padding:.3rem}
@media(max-width:899px){
 body.pro-on{padding-left:4.4rem}
 .side{width:4.4rem;transform:none;padding:.6rem .25rem}
 .side b{display:none}.side .full{display:none}.side .short{display:block}
 .side button{flex-direction:column;gap:.2rem;font-size:.66rem;padding:.55rem 0;justify-content:center;flex:none}
}
 
.top-tools{position:absolute;top:.5rem;right:.7rem;gap:.4rem;z-index:4}
.top-tools button{font:inherit;font-size:.75rem;font-weight:600;background:#fff;border:1px solid #dfe3ec;border-radius:6px;min-height:2rem;min-width:2rem;padding:.2rem .6rem;color:#1b2238;position:relative}
.top-tools .red{color:#c4202f}
body.pro-on{padding-top:2.5rem}
.pro-on .card-p{padding:.65rem}.pro-on .card-p h3{font-size:.8rem;margin-bottom:.35rem;padding-bottom:.35rem}
.pro-on .kpis small{font-size:.68rem}.pro-on .kpis b{font-size:.95rem}
.pro-on .line{font-size:.74rem;padding:.3rem 0}.pro-on .line small{font-size:.66rem}
.pro-on .per{margin-top:0}.pro-on .per button{font-size:.72rem;padding:.3rem .55rem}
@media(min-width:900px){
 .pro-on .card-p h3{font-size:1.05rem}.pro-on .kpis small{font-size:.9rem}.pro-on .kpis b{font-size:1.35rem}
 .pro-on .line{font-size:.95rem}.pro-on .line small{font-size:.8rem}
 .side button{font-size:.95rem}.pro-on .per button{font-size:.9rem}
}
`;
  document.head.appendChild(css);

  const NAV = [['Dashboard','home'],['My Shop','shop'],['Sales','sales','overview'],['Customers who owe','sales','debts'],['Inventory','stock'],['Accounting and Reports','sales','report'],['Returns','returns'],['Settings and Help','profile']];
  const ICONS = ['M3 11l9-8 9 8M5 10v10h14V10', 'M4 9l1-5h14l1 5M4 9v11h16V9M4 9h16M10 20v-6h4v6', 'M4 20V10M10 20V4M16 20v-7M2 20h20', 'M9 11a4 4 0 1 0 0-8 4 4 0 0 0 0 8zM2 21a7 7 0 0 1 14 0M17 4a4 4 0 0 1 0 7M19 15a6 6 0 0 1 3 6', 'M21 8l-9-5-9 5 9 5 9-5zM3 8v8l9 5 9-5V8M12 13v8', 'M6 3h9l4 4v14H6zM9 12h7M9 16h7', 'M9 14l-5-5 5-5M4 9h10a6 6 0 0 1 0 12h-3', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2'];
  const icon = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const navHtml = () => NAV.map(([l, t, v], n) => `<button type="button" data-nav="${n}" class="${state.tab === t && (!v || state.salesView === v) ? 'on' : ''}">${icon(ICONS[n])}<span class="full">${l}</span><span class="short">${['Home','Shop','Sales','Debts','Stock','Reports','Returns','Settings'][n]}</span></button>`).join('');

  function chart(sales, from) {
    const n = days === 7 ? 7 : days === 30 ? 30 : days === 90 ? 13 : 12, size = days * DAY / n, v = Array(n).fill(0);
    sales.forEach((s) => { const k = Math.min(n - 1, Math.floor((new Date(s.sold_at) - from) / size)); if (k >= 0) v[k] += Number(s.amount) - Number(s.returned_amount || 0); });
    const max = Math.max(...v, 1), w = 300 / n;
    const lab = (d) => d.toLocaleDateString('en-GB', {day: 'numeric', month: 'short'});
    const bars = v.map((x, i) => `<rect x="${i * w + w * .18}" y="${105 - Math.max(1, x / max * 95)}" width="${w * .64}" height="${Math.max(1, x / max * 95)}" rx="1.5" fill="${x > 0 ? '#3b5bdb' : '#dfe3ec'}"/>`).join('');
    return `<svg viewBox="0 0 300 108" width="100%" role="img" aria-label="Sales over time"><path d="M0 105H300M0 57H300M0 10H300" stroke="#eef0f4"/>${bars}</svg>
      <div class="line" style="border:0"><small>${lab(from)}</small><small>Top: ${esc(cash(Math.max(...v, 0)))}</small><small>${lab(new Date())}</small></div>`;
  }

  function panel() {
    const from = new Date(); from.setHours(0, 0, 0, 0); from.setDate(from.getDate() - days + 1);
    const t = calc((d) => d >= from), moves = state.moves || [];
    const stock = moves.reduce((a, m) => a + Number(m.qty) * Number(m.unit_cost || 0), 0);
    const opex = t.spent + t.bad, noCost = t.sales.filter((s) => s.cost == null).length;
    const low = state.items.filter((i) => qty(i) > 0 && qty(i) <= 2).length, out = state.items.filter((i) => qty(i) <= 0).length;
    const recent = [
      ...state.sales.map((s) => [s.sold_at, 'Sale', s.item_title, Number(s.amount)]),
      ...state.expenses.map((e) => [e.spent_at + 'T12:00:00', 'Expense', e.description || EXP_LABEL[e.kind] || e.kind, -e.amount]),
      ...moves.filter((m) => m.kind === 'purchase').map((m) => [m.moved_at, 'Purchase', m.item_title, -m.qty * m.unit_cost])
    ].sort((a, b) => new Date(b[0]) - new Date(a[0])).slice(0, 6);
    const line = (l, v, cls) => `<div class="line ${cls || ''}"><span>${l}</span><span>${esc(cash(v))}</span></div>`;
    const kpi = (l, v) => `<div class="card-p"><small>${l}</small><b>${esc(cash(v))}</b></div>`;
    return `
    <div class="per">${[[7,'7 days'],[30,'30 days'],[90,'3 months'],[365,'1 year']].map(([d, l]) => `<button type="button" data-days="${d}" class="${d === days ? 'on' : ''}">${l}</button>`).join('')}</div>
    <div class="kpis">${kpi('Sales', t.revenue)}${kpi('Expenses', t.spent)}${kpi('Profit', t.net)}${kpi('Stock', stock)}</div>
    <div class="grid-p">
      <div class="card-p"><h3>Sales</h3>${chart(t.sales, from)}</div>
      <div class="card-p"><h3>Profit &amp; loss</h3>${line('Revenue', t.revenue)}${line('Cost of goods', t.cogs)}${line('Gross profit', t.gross)}${line(t.bad ? 'Expenses and bad debts' : 'Expenses', opex)}${line('Net profit', t.net, 'total')}${noCost ? `<p class="note">${noCost} sale(s) have no cost price, so profit may look too high.</p>` : ''}</div>
      <div class="card-p"><h3>Recent</h3>${recent.map((r) => `<div class="line"><span>${esc(r[2])}<small>${r[1]}, ${fmtDate(r[0])}</small></span><span style="color:${r[3] < 0 ? '#c4202f' : '#0f7a43'}">${esc(cash(r[3]))}</span></div>`).join('') || '<p class="empty">Nothing recorded yet.</p>'}</div>
      <div class="card-p"><h3>Inventory</h3><div class="line"><span>Products</span><b>${state.items.length}</b></div><div class="line"><span>Low stock</span><b>${low}</b></div><div class="line"><span>Out of stock</span><b>${out}</b></div></div>
    </div>`;
  }


  // more expense types (allowed by the database update)
  Object.assign(EXP_LABEL, {electricity: 'Electricity', internet: 'Internet', wages: 'Wages'});

  // purchases now save the supplier and reference number
  stockBuy = async function (f) {
    const err = $('buy-err'), id = state.sheet.id, qty = Math.floor(Number(f.get('qty'))), unit = Number(f.get('unit'));
    if (!(qty >= 1)) { err.textContent = 'Enter how many you bought.'; return; }
    if (!(unit >= 0) || String(f.get('unit')).trim() === '') { err.textContent = 'Enter what each one cost you.'; return; }
    err.textContent = 'Saving...';
    const { data, error } = await sb.rpc('stock_purchase', {p_item: id, p_qty: qty, p_unit_cost: unit, p_supplier: f.get('supplier') || null, p_reference: f.get('reference') || null, p_date: f.get('date') || todayText()});
    if (error) { err.textContent = ''; throw new Error(error.message); }
    state.sheet = null; await loadSeller(); render(); toast('Purchase added. You now have ' + data + ' in stock.');
  };
  function purchaseFields() {
    const note = state.sheet && state.sheet.type === 'buy' && document.querySelector('#overlay [name="note"]');
    if (!note) return;
    (note.closest('label') || note).outerHTML = '<p><b id="buy-total"></b></p>';
    const form = document.querySelector('#overlay form');
    form.addEventListener('input', () => { $('buy-total').textContent = 'Total cost: ' + cash(Number(form.elements.qty.value) * Number(form.elements.unit.value)); });
  }

  // the reports that were missing: today's sales, this month's sales and purchases
  function moreReports() {
    if (state.tab !== 'sales' || state.salesView !== 'report') return;
    const box = document.createElement('div'); box.className = 'wrap';
    box.innerHTML = '<div class="card-p"><h3>More reports</h3>' + [['day', 'Today’s sales'], ['month', 'This month’s sales'], ['buy', 'Purchases']].map(([k, l]) => `<button type="button" class="btn ghost full" style="margin-top:.5rem" data-act="downloadReport" data-v="pro-${k}">${l}</button>`).join('') + '</div>';
    $('app').appendChild(box);
  }
  const oldExport = exportReport;
  exportReport = function (kind) {
    if (String(kind).indexOf('pro-') !== 0) return oldExport(kind);
    const fmt = state.exportFormat;
    guard(async () => {
      const k = kind.slice(4), now = new Date(), stamp = todayText();
      let rows;
      if (k === 'buy') {
        await loadMoves();
        rows = [['Date', 'Product', 'Quantity', 'Unit cost', 'Total cost']];
        state.moves.filter((m) => m.kind === 'purchase').forEach((m) => rows.push([fmtDate(m.moved_at), m.item_title, Number(m.qty), Number(m.unit_cost), Number(m.qty) * Number(m.unit_cost)]));
      } else {
        const t = calc((d) => d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth() && (k === 'month' || d.getDate() === now.getDate()));
        rows = [['Date', 'Item sold', 'Quantity', 'Sales amount', 'Returned', 'Net sales']];
        t.sales.forEach((x) => rows.push([fmtDate(x.sold_at), x.item_title, x.quantity || 1, Number(x.amount), Number(x.returned_amount || 0), Number(x.amount) - Number(x.returned_amount || 0)]));
        rows.push(['TOTAL', '', '', '', '', t.revenue]);
      }
      state.exportFormat = fmt;
      await downloadCsv('ShopLink-' + (k === 'buy' ? 'Purchases-' : k === 'day' ? 'Daily-Sales-' : 'Monthly-Sales-') + stamp + '.csv', rows);
    });
  };

  // bigger, bolder writing and buttons
  css.textContent += `
.pro-on .card-p h3,.pro-on .kpis b,.pro-on .line,.pro-on .line span{font-weight:800;color:#0f1530}
.pro-on .kpis small,.pro-on .line small,.pro-on .per button,.side button{font-weight:700}
.pro-on .kpis small,.pro-on .line small{color:#3d4466}
.top-tools button{font-size:1rem;font-weight:800;min-height:2.8rem;min-width:2.8rem;padding:.3rem 1rem;border-width:2px}
body.pro-on{padding-top:3.4rem}
.phone-wide .card-p h3{font-size:1.35rem}.phone-wide .kpis small{font-size:1.15rem}.phone-wide .kpis b{font-size:1.6rem}
.phone-wide .line{font-size:1.2rem}.phone-wide .line small{font-size:1rem}
.phone-wide .side button{font-size:1.1rem;padding:.9rem .6rem}.phone-wide .per button{font-size:1.15rem;padding:.6rem .9rem}
.phone-wide .top-tools button{font-size:1.5rem;min-height:4rem;min-width:4.4rem;padding:.5rem 1.4rem}
body.phone-wide{padding-top:5rem}
.phone-wide .side button{white-space:normal;line-height:1.3}
.pro-on.phone-wide .dashboard-home .hbig,.pro-on.phone-wide .dashboard-home .hpills .pillbtn,.pro-on.phone-wide .dashboard-home .hlink .pillbtn{font-size:1.25rem;font-weight:800;min-height:3.4rem}`;
  // menu at the bottom (the original tabs), no side menu, and larger writing on phones
  css.textContent += `
body .side,body .pnav{display:none!important}
body.pro-on.phone-wide #app .wrap,body.pro-on.phone-wide #app main{width:100%!important;max-width:100%!important;margin-left:0!important;margin-right:0!important;padding-left:.6rem;padding-right:.6rem;box-sizing:border-box}
body.pro-on,body.pro-on.phone-wide{padding-left:0!important;padding-top:3.4rem}
body.pro-on #seg{display:grid!important}
.phone-wide .kpis{grid-template-columns:repeat(4,1fr)}.phone-wide .grid-p{grid-template-columns:3fr 2fr}
.phone-wide .card-p h3{font-size:1.2rem}.phone-wide .kpis small{font-size:1rem}.phone-wide .kpis b{font-size:1.3rem}
.phone-wide .line{font-size:1.05rem}.phone-wide .line small{font-size:.9rem}.phone-wide .per button{font-size:1.05rem}
body.pro-on.phone-wide .top-tools button{font-size:1.2rem;min-height:3.2rem;min-width:3.4rem}
body.pro-on.phone-wide #seg button{font-size:1.15rem;font-weight:800;min-height:4.4rem}`;

  // Settings goes inside the three dots, next to Stock and Returns
  function moreMenu() {
    const r = document.querySelector('#overlay [data-act="goReturns"]');
    if (r && state.sheet && !document.querySelector('[data-settings]') && /Messages/.test($('overlay').textContent)) r.parentElement.insertAdjacentHTML('beforeend', '<button type="button" class="btn full" style="margin-top:.6rem" data-settings>⚙ Settings</button>');
  }
  document.addEventListener('click', (e) => { if (e.target.closest('[data-settings]')) { state.sheet = null; state.tab = 'profile'; render(); window.scrollTo(0, 0); } });

  // reports show the currency the seller chose (the PDF font has no cedi sign, so PDF prints GHC)
  const oldDownload = downloadCsv;
  downloadCsv = function (name, rows) {
    const pdf = state.exportFormat === 'pdf', cur = pdf ? curOf(state.me).replace('₵', 'C') : curOf(state.me);
    const isMoney = (h, first) => /amount|sales|cost|value|profit|expense|refund|returned|balance|price|revenue|debt|paid/i.test(h || '') && !/number|qty|quantity|units|date|item|product|month/i.test(h || '') && !/number of/i.test(first || '');
    let head = [];
    const out = rows.map((r) => {
      if (r.filter(Boolean).length > 1 && r.every((c) => typeof c !== 'number')) {
        head = r;
        return r.map((h) => isMoney(h) && h.indexOf('(') < 0 ? h + ' (' + cur + ')' : pdf ? String(h).replace('₵', 'C') : h);
      }
      return r.map((c, i) => pdf && typeof c === 'number' && isMoney(head[i], r[0]) ? cur + ' ' + c.toLocaleString('en-US', {minimumFractionDigits: 2, maximumFractionDigits: 2}) : c);
    });
    return oldDownload(name, out);
  };

  const oldLoad = loadSeller, oldHome = renderHome, oldRender = render;
  loadSeller = async function () { await oldLoad(); await loadMoves(); };
  renderHome = function () {
    const box = document.createElement('div'); box.innerHTML = oldHome();
    box.querySelectorAll('.hgrid').forEach((g) => g.remove());
    // the new "Recent transactions" card replaces the old "Recent" list
    box.querySelectorAll('h2,h3').forEach((h) => { if (h.textContent.trim() === 'Recent') { while (h.nextSibling) h.nextSibling.remove(); h.remove(); } });
    const top = box.firstElementChild;
    const wrap = document.createElement('div'); wrap.className = 'wrap'; wrap.innerHTML = panel();
    if (top) top.after(wrap); else box.appendChild(wrap);
    return box.innerHTML;
  };
  // phones show the dashboard page with the same arrangement as a laptop (pinch to zoom in)
  const vp = document.querySelector('meta[name="viewport"]'), phoneView = vp.getAttribute('content');
  function setView(wide) {
    const want = wide && Math.min(screen.width, screen.height) < 900 ? 'width=640' : phoneView;
    if (vp.getAttribute('content') !== want) vp.setAttribute('content', want);
    document.body.classList.toggle('phone-wide', want === 'width=640');
  }
  const top = document.createElement('div'); top.className = 'top-tools'; document.body.appendChild(top);
  const side = document.createElement('aside'); side.className = 'side'; document.body.appendChild(side);
  render = function () {
    oldRender();
    const on = !!state.me && state.role !== 'admin';
    document.body.classList.toggle('pro-on', on);
    setView(on && state.tab === 'home' && !state.sheet);
    purchaseFields();
    moreReports();
    moreMenu();
    top.innerHTML = ''; top.style.display = on ? 'flex' : 'none';
    side.innerHTML = on ? '<b>ShopLink</b>' + navHtml()  : '';
    if (!on) return;
    // move the three dots and Log out into the menu (same buttons, so they work as before)
    const tools = document.querySelector('#app .toprow-r');
    if (tools) {
      const row = tools.closest('.htop');
      top.append(...tools.children);
      if (row && !row.querySelector('.pill')) row.style.display = 'none'; else tools.remove();
    }
  };
  document.addEventListener('click', (e) => {
    const open = !!e.target.closest('[data-menu]');
    document.body.classList.toggle('menu-open', open);
    const d = e.target.closest('[data-days]'), n = e.target.closest('[data-nav]');
    if (d) { days = Number(d.dataset.days); render(); }
    if (n) {
      const [, tab, view] = NAV[n.dataset.nav];
      guard(async () => { if (tab === 'stock' || tab === 'returns') await loadMoves(); state.tab = tab; if (view) state.salesView = view; if (tab === 'stock') state.stockView = 'list'; render(); window.scrollTo(0, 0); });
    }
  });
  // if the first screen was drawn before this file loaded, draw it again
  if (state.me && state.role !== 'admin') loadMoves().then(() => render());
})();
