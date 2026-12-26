/* New Profile, Notifications and Settings screens. Loaded last. Saving, uploads and password use the existing code. */
(function () {
  const st = document.createElement('style');
  st.textContent = `
body.pfl{padding-top:0!important;background:#f5f6fa}body.pfl header,body.pfl .top-tools,body.pfl footer{display:none!important}body.pfl #app>:not(.pp){display:none!important}
.pp{max-width:30rem;margin:0 auto;padding:0 .6rem 5.8rem;color:#2b3048;font-size:.85rem}.pp *{box-sizing:border-box;min-width:0}
.pp button{font:inherit;cursor:pointer}
.pt{display:flex;align-items:center;gap:.55rem;background:#0d1b4c;color:#fff;margin:0 -.6rem .55rem;padding:.65rem .8rem}.pt img{width:2.2rem;border-radius:.5rem}.pt b{flex:1;font-size:1.22rem}.pt button{background:none;border:0;color:#fff;position:relative;font-size:1.3rem;padding:.2rem .45rem}
.pt i{position:absolute;top:-.1rem;right:0;background:#e5343d;border-radius:99px;font-size:.65rem;font-style:normal;font-weight:700;padding:0 .3rem}
.pc{background:#fff;border:1px solid #dfe3ef;border-radius:.85rem;margin-bottom:.55rem;overflow:hidden;box-shadow:0 1px 5px rgba(13,27,76,.05)}
.pc h3{margin:0;background:#0d1b4c;color:#fff;font-size:.95rem;padding:.55rem .8rem}.pb{padding:.55rem .65rem}
.me{display:flex;align-items:center;gap:.65rem;padding:.65rem;border-right:4px solid #F5B82E}.me .ph1{position:relative;flex:none}.me .ph1>*:first-child{width:5rem!important;height:5rem!important;border-radius:50%!important;object-fit:cover}
.me .cam{position:absolute;right:-.2rem;bottom:0;background:#0d1b4c;border-radius:50%;width:1.8rem;height:1.8rem;display:grid;place-items:center}.pp input[type=file]{display:none}
.me .who{flex:1}.who b{font-size:1.05rem;color:#0d1b4c;display:block}.who span{display:inline-block;background:#dcf5e3;color:#0f7a43;border-radius:99px;padding:.1rem .5rem;font-size:.72rem;font-weight:700}
.pp .o{border:1.5px solid #0d1b4c;background:#fff;color:#0d1b4c;border-radius:99px;padding:.35rem .6rem;font-weight:700;font-size:.78rem;white-space:nowrap}
.biz{display:flex;gap:.6rem}.lgo{flex:0 0 5.2rem;text-align:center}.lgo>:first-child{width:5.2rem!important;height:5.2rem!important;border-radius:.7rem!important;object-fit:cover;margin-bottom:.35rem}.lgo label{display:inline-block;background:#dbe6ff;color:#0d1b4c;border-radius:99px;padding:.25rem .7rem;font-weight:700;font-size:.75rem}
.pp .r{display:grid;grid-template-columns:42% 1fr;align-items:center;gap:.4rem;margin:0 0 .35rem;font-size:.8rem;font-weight:700;color:#14204a}.biz .r{grid-template-columns:5.2rem 1fr}
.pp .r input,.pp .r select{width:100%;height:2.3rem;min-height:0;margin:0;padding:0 .6rem;border:1px solid #d5daea;border-radius:.55rem;background:#f7f8fc;font-size:16px;font-weight:500;color:#14204a}
.pp .wa{display:flex;align-items:center;gap:.3rem}.wa span{font-size:.8rem}
.pp .big{width:100%;border:1.5px solid #0d1b4c;border-radius:.7rem;padding:.55rem;font-weight:800;font-size:.9rem;margin-top:.3rem}.gold{background:#F5B82E;color:#0d1b4c}.navy{background:#0d1b4c;color:#fff}
.eye{display:flex;gap:.25rem}.eye button{border:0;background:none;padding:0 .2rem}
.url{background:#f7f8fc;border:1px solid #d5daea;border-radius:.55rem;padding:.45rem .6rem;font-size:.75rem;overflow-wrap:anywhere}
.duo{display:grid;grid-template-columns:1fr 1fr;gap:.4rem;margin-top:.4rem}.duo>*{display:block;text-align:center;border-radius:.6rem;padding:.45rem;font-weight:700;font-size:.8rem;text-decoration:none;background:#fff;border:1.5px solid #0d1b4c;color:#0d1b4c}.duo a{border-color:#0f7a43;color:#0f7a43}
.pp .out{width:100%;background:#fff5f5;border:1.5px solid #c4202f;color:#c4202f;border-radius:.8rem;padding:.6rem;font-weight:800}.pp .ferr{color:#c4202f;margin:.2rem 0}.pp .ferr:empty{display:none}
body.pfl #seg button{display:flex;flex-direction:column;align-items:center;font-size:.72rem;min-height:3.3rem}body.pfl #seg button:nth-child(4){background:#0d1b4c!important;color:#F5B82E!important;border-radius:.7rem}
@media(max-width:340px){.pp .r,.biz .r{grid-template-columns:1fr;gap:.1rem}}`;
  document.head.appendChild(st);
  let sub = '';
  const key = (k) => 'sl-' + k + '-' + state.me.id;
  const load = (k, d) => { try { return JSON.parse(localStorage.getItem(key(k))) || d; } catch (e) { return d; } };
  const save = (k, v) => { try { localStorage.setItem(key(k), JSON.stringify(v)); } catch (e) { /* private mode */ } };
  function notes() {
    const pref = load('pref', {}), read = load('read', []), gone = load('gone', []), list = [];
    (state.messages || []).filter((m) => m.sender === 'admin').forEach((m) => list.push({id: m.id, t: 'Message from ShopLink', d: m.body, at: m.created_at}));
    const left = state.me.expires_at ? Math.ceil((new Date(state.me.expires_at) - Date.now()) / 864e5) : null;
    if (!pref.noExpiry && left !== null && left <= 14) list.push({id: 'exp-' + state.me.expires_at, t: 'Subscription', d: left > 0 ? `Your account expires in ${left} day(s).` : 'Your account has expired.'});
    if (!pref.noStock) state.items.filter((i) => Number(i.quantity) <= 2).forEach((i) => list.push({id: 'low-' + i.id + '-' + i.quantity, t: 'Low stock', d: `${i.title}: ${i.quantity} left.`}));
    return list.filter((n) => !gone.includes(n.id)).map((n) => Object.assign(n, {read: read.includes(n.id)})).reverse();
  }
  const top = () => { const u = notes().filter((n) => !n.read).length; return `<div class="pt"><img src="icon-192-2.png" alt=""><b>${sub === 'notes' ? 'Notifications' : sub === 'set' ? 'Settings' : 'Profile &amp; Settings'}</b><button type="button" data-pa="notes" aria-label="Notifications">🔔${u ? `<i>${u}</i>` : ''}</button><button type="button" data-pa="set" aria-label="Settings">⚙</button></div>`; };
  const card = (title, body) => `<section class="pc"><h3>${title}</h3><div class="pb">${body}</div></section>`;
  const row = (label, name, val, extra) => `<label class="r">${label}<input name="${name}" value="${esc(val || '')}" ${extra || ''}></label>`;
  const pw = (label, name) => `<div class="r">${label}<span class="eye"><input name="${name}" type="password" minlength="8" autocomplete="new-password" required aria-label="${label}"><button type="button" data-pa="eye" aria-label="Show or hide password">👁</button></span></div>`;
  const oldProfile = renderProfile;
  renderProfile = function () {
    if (state.role === 'admin') return oldProfile();
    const p = state.me, back = '<button type="button" class="o" data-pa="back" style="margin-bottom:.5rem">‹ Back to Profile</button>';
    if (sub === 'notes') {
      const list = notes();
      return `<main class="pp">${top()}${back}${list.length ? `<div class="duo" style="margin:0 0 .5rem"><button type="button" data-pa="allread">Mark all read</button><button type="button" data-pa="clear">Clear all</button></div>` : ''}${list.map((n) => `<section class="pc"><button type="button" class="pb" data-pa="read" data-id="${esc(n.id)}" style="width:100%;text-align:left;border:0;background:${n.read ? '#fff' : '#fff7e0'}"><b>${esc(n.t)}</b><br>${esc(n.d)}${n.at ? '<br><small>' + fmtDate(n.at) + '</small>' : ''}</button></section>`).join('') || card('All caught up', 'You have no notifications.')}</main>`;
    }
    if (sub === 'set') {
      const pref = load('pref', {}), tick = (k, label) => `<label style="display:flex;gap:.5rem;padding:.3rem 0"><input type="checkbox" data-pref="${k}" ${pref[k] ? '' : 'checked'} style="width:auto">${label}</label>`;
      return `<main class="pp">${top()}${back}${card('Notification Preferences', tick('noStock', 'Low stock alerts') + tick('noExpiry', 'Subscription expiry alerts'))}
        ${card('Account Security', `Sign-in email: <b>${esc(loginEmail(p))}</b><button type="button" class="big navy" data-pa="topw">Change password</button>`)}
        ${card('Help &amp; Support', '<button type="button" class="big gold" data-act="goMessages">Message ShopLink</button>')}
        ${card('About ShopLink', 'Sell, manage and grow your shop. Buyers order on WhatsApp.')}</main>`;
    }
    const cn = SL.byName(p.country), dial = cn ? cn.dial : '', types = ['General store'].concat(state.categories.map((c) => c.name));
    if (!types.includes(p.shop_type)) types.push(p.shop_type);
    const link = shopUrl();
    return `<main class="pp">${top()}
    <form data-form="profile">
      <section class="pc me"><span class="ph1">${photoHtml(p, 'xl', 'pv-photo')}<label class="cam" aria-label="Change profile picture">📷<input type="file" accept="image/*" data-pf="photo"></label></span>
        <div class="who"><b>${esc(p.full_name || '')}</b>${esc(p.shop_name || '')}<br>${effStatus(p) === 'active' ? '<span>✔ Active Seller</span>' : `<span style="background:#fde4e6;color:#c4202f">${effStatus(p) === 'suspended' ? 'Suspended' : effStatus(p) === 'expired' ? 'Expired' : 'Not active'}</span>`}</div><button type="button" class="o" data-pa="edit">✎ Edit Profile</button></section>
      ${card('🏪 Business Information', `<div class="biz"><div class="lgo">${logoHtml(p, 'lg', 'pv-logo')}<label>⟳ Change<input type="file" accept="image/*" data-pf="logo"></label></div><div style="flex:1">${row('Your Name', 'full_name', p.full_name, 'required id="pf-name"')}${row('Shop Name', 'shop_name', p.shop_name, 'required')}
        <label class="r">Shop Type<select name="shop_type">${types.map((t) => `<option${t === p.shop_type ? ' selected' : ''}>${esc(t)}</option>`).join('')}</select></label><label class="r">Country<select name="country" id="pf-country" required>${SL.optionsHtml(p.country)}</select></label></div></div>`)}
      ${card('📍 Contact &amp; Location', `<div class="r">WhatsApp Number<span class="wa"><span class="dial" id="pf-dial">+${esc(dial)}</span><input name="whatsapp" id="pf-phone" type="tel" required value="${esc(cn ? SL.split(p.whatsapp, cn.dial) : p.whatsapp || '')}" aria-label="WhatsApp number"></span></div><span id="pf-hint" hidden></span>
        ${row('Email Buyers Can Use', 'email', p.email, 'type="email" required')}${row('Business Location', 'location', p.location, 'maxlength="80"')}${row('Nearest Landmark', 'landmark', p.landmark, 'maxlength="80"')}${row('Currency Symbol or Code', 'currency', curOf(p), 'maxlength="8" id="pf-cur"')}
        <p class="ferr" id="profile-err" role="alert"></p><button type="submit" class="big gold" id="savebtn">💾 Save Changes</button>`)}
    </form>
    <form data-form="password" id="pf-pass">${card('🔒 Account Security', `${pw('New Password', 'password')}${pw('Confirm Password', 'again')}<p class="ferr" id="pw-msg" role="alert"></p><button type="submit" class="big navy">Update Password</button>`)}</form>
    ${card('🔗 Your Shop Link', `<div class="url">${esc(link)}</div><div class="duo"><button type="button" data-act="copyShopLink">Copy Link</button><a target="_blank" rel="noopener" href="https://wa.me/?text=${encodeURIComponent('Visit my shop on ShopLink: ' + link)}">Share on WhatsApp</a></div>`)}
    <button type="button" class="out" data-pa="out">Log Out</button></main>`;
  };
  document.addEventListener('change', (e) => { const k = e.target.dataset && e.target.dataset.pref; if (!k) return; const p = load('pref', {}); p[k] = !e.target.checked; save('pref', p); });
  document.addEventListener('click', (e) => {
    if (e.target.closest('#seg button')) return;
    const b = e.target.closest('[data-pa]'); if (!b) return;
    const a = b.dataset.pa;
    if (a === 'eye') { const i = b.previousElementSibling; i.type = i.type === 'password' ? 'text' : 'password'; return; }
    if (a === 'edit') { $('pf-name').focus(); $('pf-name').scrollIntoView({block: 'center'}); return; }
    if (a === 'out') { if (b.dataset.sure) sb.auth.signOut().then(() => { location.href = 'start-selling.html'; }); else { b.dataset.sure = '1'; b.textContent = 'Tap again to log out'; setTimeout(() => { delete b.dataset.sure; b.textContent = 'Log Out'; }, 4000); } return; }
    if (a === 'notes') { sub = 'notes'; guard(async () => { await loadMessages(); render(); }); }
    if (a === 'set') sub = 'set';
    if (a === 'back' || a === 'topw') sub = '';
    if (a === 'read') { const r = load('read', []); r.push(b.dataset.id); save('read', r); }
    if (a === 'allread') save('read', notes().map((n) => n.id));
    if (a === 'clear') save('gone', load('gone', []).concat(notes().map((n) => n.id)));
    render();
    if (a === 'topw') $('pf-pass').scrollIntoView();
  });
  /* leaving through the bottom menu closes Settings or Notifications (read the tap before the menu is redrawn) */
  document.addEventListener('click', (e) => { if (e.target.closest('#seg button')) sub = ''; }, true);
  const prev = render;
  render = function () { prev(); document.body.classList.toggle('pfl', !!state.me && state.role !== 'admin' && state.tab === 'profile'); };
  if (state.me && state.role !== 'admin') loadMessages().then(() => render()).catch(() => render());
})();
