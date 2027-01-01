/* Simpler yearly report. Same records, same downloads. */
(function () {
  const st = document.createElement('style');
  st.textContent = `
.yr{max-width:30rem;margin:0 auto;padding:0 .7rem 6rem;color:#2b3048;font-size:.82rem}body.acc #app>:has(.yr)~*{margin-bottom:5rem}
.yr h2{margin:.3rem 0 .5rem}.yr .c{background:#fff;border:1px solid #e3e6f0;border-radius:.8rem;padding:.3rem .75rem;margin-bottom:.55rem}
.yr .r{display:flex;justify-content:space-between;gap:.6rem;padding:.42rem 0;border-bottom:1px solid #eef0f5}.yr .r:last-child{border:0}.yr .r b{white-space:nowrap;color:#0d1b4c}.yr .r small{display:block;color:#7a8095;margin:0}
.yr .tot{font-weight:800;border-top:2px solid #0d1b4c}.yr .g b:last-child{color:#0f7a43}.yr .m b:last-child{color:#c4202f}
.yr .win{background:#0d1b4c;color:#fff;border-radius:.8rem;padding:.7rem .85rem;margin-bottom:.55rem}.win strong{display:block;font-size:1.5rem}
.yr summary{margin:0!important;font-weight:700;color:#0d1b4c;padding:.5rem 0;cursor:pointer;font-size:.88rem}`;
  document.head.appendChild(st);
  const old = renderReport, row = (label, val, cls, help) => `<div class="r ${cls || ''}"><span>${label}${help ? `<small>${help}</small>` : ''}</span><b>${val}</b></div>`;
  const money = (v) => esc(cash(v));
  const fold = (title, body) => `<details class="c"><summary>${title}</summary>${body || '<p>Nothing recorded.</p>'}</details>`;
  const total = (label, v, cls) => `<div class="r tot ${cls}"><span>${label}</span><b>${money(v)}</b></div>`;
  // percentage change: (now - before) / before x 100
  const change = (now, before, upIsGood) => {
    if (!before) return '<b>Nothing to compare</b>';
    const pc = Math.round((now - before) / Math.abs(before) * 1000) / 10;
    return `<b style="color:${pc === 0 ? '#0d1b4c' : (pc > 0) === upIsGood ? '#0f7a43' : '#c4202f'}">${pc > 0 ? '▲ ' : pc < 0 ? '▼ ' : ''}${Math.abs(pc)}%</b>`;
  };
  const ofMonth = (back) => { const d = new Date(new Date().getFullYear(), new Date().getMonth() - back, 1); return calc((x) => x.getFullYear() === d.getFullYear() && x.getMonth() === d.getMonth()); };
  function compare() {
    const a = ofMonth(0), b = ofMonth(1);
    const line = (label, key, upIsGood) => `<div class="r"><span>${label}<small>${money(b[key])} → ${money(a[key])}</small></span>${change(a[key], b[key], upIsGood)}</div>`;
    return `<details class="c"><summary>This month so far vs last month</summary>${line('Sales', 'revenue', true)}${line('You gained', 'net', true)}${line('Expenses', 'spent', false)}</details>`;
  }
  // ONE accounting page: every route (bottom menu, home card, View Reports) shows exactly this
  let span = 'month';
  const oldSales = renderSales;
  function history() {
    const v = state.salesView; state.salesView = 'overview';
    const box = document.createElement('div'); box.innerHTML = oldSales(); state.salesView = v;
    const h = [...box.querySelectorAll('h3')].find((x) => x.textContent === 'History');
    let out = ''; for (let n = h && h.nextElementSibling; n; n = n.nextElementSibling) out += n.outerHTML;
    return out;
  }
  function page() {
    const now = new Date(), cy = now.getFullYear();
    const years = Array.from(new Set(state.sales.map((x) => new Date(x.sold_at).getFullYear()).concat(state.expenses.map((e) => expenseDate(e).getFullYear()), [cy]))).sort((a, b) => b - a);
    const y = years.includes(state.reportYear) ? state.reportYear : cy, month = span === 'month';
    const when = (d) => month ? d.getFullYear() === cy && d.getMonth() === now.getMonth() : d.getFullYear() === y;
    const r = calc(when), bad = r.bad, owed = state.debts || [];
    const noCost = r.sales.filter((x) => x.cost == null).length, byKind = {}, rc = reachOf(state.events, when);
    r.exp.forEach((e) => { byKind[e.kind] = (byKind[e.kind] || 0) + Number(e.amount); });
    const sold = [...r.sales].sort((a, b) => new Date(b.sold_at) - new Date(a.sold_at)).map((x) => row('<strong>' + esc(x.item_title) + '</strong>', money(Number(x.amount) - Number(x.returned_amount || 0)), 'g', 'ID: ' + esc(x.item_code_snapshot || productCode(x.item_id)) + '<br>' + fmtDate(x.sold_at))).join('');
    const months = MONTHS.map((n, m) => [n, calc((d) => d.getFullYear() === (month ? cy : y) && d.getMonth() === m).revenue]).filter((m) => m[1] > 0);
    const debts = owed.map((d) => row('<strong>' + esc(d.customer_name || 'Customer') + '</strong>', money(d.balance), 'm', esc(d.item_title || '') + (d.item_code_snapshot ? ' • ID: ' + esc(d.item_code_snapshot) : ''))).join('');
    const dl = [['pro-day', 'Today’s sales'], ['pro-month', 'This month’s sales'], ['sales', 'Yearly sales'], ['monthly', 'Monthly summary'], ['pnl', 'Profit &amp; loss'], ['expenses', 'Expenses'], ['pro-buy', 'Purchases']].map(([v, l]) => `<button type="button" class="btn ghost full" data-act="downloadReport" data-v="${v}">${l}</button>`).join('');
    const chip = (on, attr, label) => `<button type="button" class="chip" aria-pressed="${on}" ${attr}>${label}</button>`;
    return `<main class="yr"><h2>Accounting</h2>
      <div class="chips">${chip(month, 'data-span="month"', 'This month')}${chip(!month, 'data-span="year"', 'Whole year')}${!month && years.length > 1 ? years.map((v) => chip(v === y, `data-act="year" data-v="${v}"`, v)).join('') : ''}</div>
      <div class="win">You gained in ${month ? MONTHS[now.getMonth()] + ' ' + cy : y}<strong>${money(r.net)}</strong></div>
      <div class="c">${row('Money from sales', money(r.revenue), 'g')}${row('Take away: cost of goods', money(r.cogs), 'm')}${row('Take away: expenses', money(r.spent), 'm')}${bad ? row('Take away: debts you gave up on', money(bad), 'm', 'Written off, so no longer owed') : ''}${r.lost ? row('Take away: stock lost or adjusted', money(r.lost), 'm') : ''}${row('You gained', money(r.net), 'g')}</div>
      ${noCost ? `<p class="notice">${noCost} sale(s) have no cost entered, so your gain may look too high.</p>` : ''}
      <div class="salesbtns"><button type="button" class="btn" data-act="openSale">Record a sale</button><button type="button" class="btn" data-act="openExpense">Add expense</button></div><p></p>
      ${compare()}
      ${fold('Sales by month', months.map((m) => row(m[0], money(m[1]), 'g')).join(''))}
      ${fold(`What you sold (${r.sales.length})`, sold + total('Total sold', r.revenue, 'g'))}
      ${fold('What you spent', Object.keys(byKind).map((k) => row(esc(EXP_LABEL[k] || k), money(byKind[k]), 'm')).join('') + total('Total spent', r.spent, 'm'))}
      ${fold(`Customers who owe me (${owed.length})`, (debts || '<p>Nobody owes you now.</p>') + total('Total they owe you', owed.reduce((t, d) => t + Number(d.balance), 0), 'm') + (owed.length ? '<button type="button" class="btn ghost full" data-act="salesView" data-v="debts">Record payment or remind</button>' : ''))}
      ${fold('Discounts, returns and customers', row('Discounts you gave', money(r.disc || 0)) + row('Goods returned', money(r.ret || 0)) + row('People who visited', rc.visitors) + row('Items viewed', rc.views) + row('WhatsApp order taps', rc.enquiries))}
      <details class="c" open><summary>History (returns and corrections)</summary>${history() || '<p>Nothing recorded.</p>'}</details>
      ${fold('Download reports', '<div class="salesbtns">' + dl + '</div>')}</main>`;
  }
  renderReport = function () { return page(); };
  renderSales = function () { return state.role === 'admin' || state.salesView === 'debts' ? oldSales() : page(); };
  document.addEventListener('click', (e) => { const b = e.target.closest('[data-span]'); if (b) { span = b.dataset.span; render(); } });
  const prev = render;
  render = function () { if (state.role !== 'admin' && state.salesView === 'report') state.salesView = 'overview'; prev(); };
})();
