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
    return `<details class="c" open><summary>This month so far vs last month</summary>${line('Sales', 'revenue', true)}${line('You gained', 'net', true)}${line('Expenses', 'spent', false)}</details>`;
  }
  renderReport = function () {
    if (state.role === 'admin') return old();
    const cy = new Date().getFullYear();
    const years = Array.from(new Set(state.sales.map((s) => new Date(s.sold_at).getFullYear()).concat(state.expenses.map((e) => expenseDate(e).getFullYear()), [cy]))).sort((a, b) => b - a);
    const y = years.includes(state.reportYear) ? state.reportYear : years[0];
    const r = calc((d) => d.getFullYear() === y), bad = Math.round((r.gross - r.spent - r.net) * 100) / 100;
    const net = (s) => Number(s.amount) - Number(s.returned_amount || 0);
    const months = MONTHS.map((n, m) => [n, calc((d) => d.getFullYear() === y && d.getMonth() === m).revenue]).filter((m) => m[1] > 0);
    const noCost = r.sales.filter((s) => s.cost == null).length, byKind = {};
    r.exp.forEach((e) => { byKind[e.kind] = (byKind[e.kind] || 0) + Number(e.amount); });
    const rc = reachOf(state.events, (d) => d.getFullYear() === y);
    const sales = [...r.sales].sort((a, b) => new Date(b.sold_at) - new Date(a.sold_at)).map((s) => row('<strong>' + esc(s.item_title) + '</strong>', money(net(s)), 'g', 'ID: ' + esc(s.item_code_snapshot || productCode(s.item_id)) + '<br>' + fmtDate(s.sold_at) + (s.cost == null ? ' • cost not entered' : ''))).join('');
    const dl = [['pnl', 'Profit &amp; loss'], ['monthly', 'Monthly summary'], ['sales', 'Sales'], ['expenses', 'Expenses']].map(([v, l]) => `<button type="button" class="btn ghost full" data-act="downloadReport" data-v="${v}">${l}</button>`).join('');
    const share = encodeURIComponent('ShopLink report ' + y + ' for ' + state.me.shop_name + '. Sales: ' + cash(r.revenue) + '. Gain: ' + cash(r.net) + '.');
    return `<main class="yr"><h2>Yearly report</h2>
      <div class="chips">${years.map((v) => `<button class="chip" aria-pressed="${v === y}" data-act="year" data-v="${v}">${v}</button>`).join('')}</div>
      <div class="win">You gained in ${y}<strong>${money(r.net)}</strong></div>
      <div class="c">${row('Money from sales', money(r.revenue), 'g')}${row('Take away: cost of goods', money(r.cogs), 'm')}${row('Take away: expenses', money(r.spent), 'm')}${bad ? row('Take away: debts not paid', money(bad), 'm') : ''}${row('You gained', money(r.net), 'g')}</div>
      ${noCost ? `<p class="notice">${noCost} sale(s) have no cost entered, so your gain may look too high.</p>` : ''}
      ${y === new Date().getFullYear() ? compare() : ''}
      ${fold('Sales by month', months.map((m) => row(m[0], money(m[1]), 'g')).join('') + total('Total sales', r.revenue, 'g'))}
      ${fold(`What you sold (${r.sales.length})`, sales + total('Total sold', r.revenue, 'g'))}
      ${fold('What you spent', Object.keys(byKind).map((k) => row(esc(EXP_LABEL[k] || k), money(byKind[k]), 'm')).join('') + total('Total spent', r.spent, 'm'))}
      <details class="c" open><summary>Customers who owe me (${(state.debts || []).length})</summary>${(state.debts || []).map((d) => row('<strong>' + esc(d.customer_name || 'Customer') + '</strong>', money(d.balance), 'm', esc(d.item_title || '') + (d.item_code_snapshot ? ' • ID: ' + esc(d.item_code_snapshot) : '') + (d.due_date ? '<br>Pay by ' + fmtDate(d.due_date) : ''))).join('') || '<p>Nobody owes you now.</p>'}${total('Total they owe you', (state.debts || []).reduce((t, d) => t + Number(d.balance), 0), 'm')}${(state.debts || []).length ? '<button type="button" class="btn ghost full" data-act="salesView" data-v="debts">Record payment or remind</button>' : ''}</details>
      ${fold('Customers', row('People who visited', rc.visitors) + row('WhatsApp order taps', rc.enquiries))}
      <h3 class="sec3">Download</h3><div class="salesbtns">${dl}</div>
      <p><a class="btn wa sm full" target="_blank" rel="noopener" href="https://wa.me/?text=${share}">Share on WhatsApp</a></p></main>`;
  };
  // the main Accounting page uses the same layout as the report
  const oldSales = renderSales;
  renderSales = function () {
    if (state.role === 'admin' || state.salesView === 'report' || state.salesView === 'debts') return oldSales();
    const box = document.createElement('div'); box.innerHTML = oldSales();
    const head = [...box.querySelectorAll('h3')].find((h) => h.textContent === 'History');
    let history = ''; for (let n = head && head.nextElementSibling; n; n = n.nextElementSibling) history += n.outerHTML;
    const now = new Date(), r = ofMonth(0), bad = Math.round((r.gross - r.spent - r.net) * 100) / 100;
    const rc = reachOf(state.events, (d) => d.getFullYear() === now.getFullYear() && d.getMonth() === now.getMonth());
    const noCost = r.sales.filter((x) => x.cost == null).length, owed = state.debts || [];
    return `<main class="yr"><h2>Accounting</h2>
      <div class="win">You gained in ${MONTHS[now.getMonth()]} ${now.getFullYear()}<strong>${money(r.net)}</strong></div>
      <div class="c">${row('Money from sales', money(r.revenue), 'g')}${row('Take away: cost of goods', money(r.cogs), 'm')}${row('Take away: expenses', money(r.spent), 'm')}${bad ? row('Take away: debts not paid', money(bad), 'm') : ''}${row('You gained', money(r.net), 'g')}</div>
      ${noCost ? `<p class="notice">${noCost} sale(s) have no cost entered, so your gain may look too high.</p>` : ''}
      <div class="salesbtns"><button type="button" class="btn" data-act="openSale">Record a sale</button><button type="button" class="btn" data-act="openExpense">Add expense</button>
        <button type="button" class="btn ghost full" data-act="salesView" data-v="debts">Customers who owe me (${owed.length})</button><button type="button" class="btn ghost full" data-act="salesView" data-v="report">Yearly report</button></div>
      <p></p>${compare()}
      ${fold('More figures', row('Discounts you gave', money(r.disc || 0)) + row('Goods returned', money(r.ret || 0)))}
      ${fold('Customers', row('People who visited', rc.visitors) + row('Items viewed', rc.views) + row('WhatsApp order taps', rc.enquiries) + (rc.top || []).map((t) => row('Most asked: ' + esc(t.title), t.n)).join(''))}
      <details class="c" open><summary>History (returns and corrections)</summary>${history || '<p>Nothing recorded.</p>'}</details></main>`;
  };
  const prev = render;
  render = function () {
    prev();
    if (state.tab === 'sales' && state.salesView === 'report') document.querySelectorAll('#app .back').forEach((b) => { if (!b.closest('.yr')) b.style.display = 'none'; });
  };
})();
