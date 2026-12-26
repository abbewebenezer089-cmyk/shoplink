/* Modern More menu, and separate actions for the bell and the profile picture */
(function () {
  const st = document.createElement('style');
  st.textContent = `
#overlay .sheet.more{background:#fff;border-radius:1.3rem 1.3rem 0 0;padding:.8rem .8rem calc(.9rem + env(safe-area-inset-bottom,0px));box-shadow:0 -6px 24px rgba(13,27,76,.16)}
.sheet.more .sheet-head{margin-bottom:.6rem}.sheet.more h2{font-size:1.05rem;color:#0d1b4c;margin:0;border-left:4px solid #F5B82E;padding-left:.5rem}
.sheet.more .x{width:2.1rem;height:2.1rem;min-height:0;border-radius:50%;border:0;background:#eef1f8;color:#0d1b4c;font-size:1.1rem}
.mg{display:grid;grid-template-columns:1fr 1fr;gap:.5rem}
.mg button,.mo{font:inherit;cursor:pointer;display:flex;align-items:center;gap:.5rem;border-radius:.85rem;min-width:0}
.mg button{background:#f8f9fd;border:1px solid #e6e9f4;box-shadow:0 1px 4px rgba(13,27,76,.05);padding:.55rem .45rem;text-align:left;color:#0d1b4c}
.mg i{flex:none;width:2.2rem;height:2.2rem;border-radius:.65rem;display:grid;place-items:center}
.mg svg,.mo svg{width:1.25rem;height:1.25rem;fill:none;stroke:currentColor;stroke-width:2;stroke-linecap:round;stroke-linejoin:round}
.mg span{flex:1;min-width:0;font-size:.66rem;color:#69718f;line-height:1.25}.mg b{display:block;font-size:.82rem;color:#0d1b4c}.mg em{font-style:normal;color:#0d1b4c}
.mo{width:100%;justify-content:center;margin-top:.6rem;background:#fff0f1;border:1px solid #f3b8bd;color:#c4202f;font-weight:800;font-size:.85rem;padding:.65rem}`;
  document.head.appendChild(st);
  const svg = (d) => `<svg viewBox="0 0 24 24" aria-hidden="true"><path d="${d}"/></svg>`;
  const item = (attr, bg, fg, d, name, text) => `<button type="button" ${attr}><i style="background:${bg};color:${fg}">${svg(d)}</i><span><b>${name}</b>${text}</span><em>›</em></button>`;
  const prev = render;
  render = function () {
    prev.apply(this, arguments);
    const box = state.sheet && state.sheet.type === 'more' && document.querySelector('#overlay .sheet');
    if (!box) return;
    box.classList.add('more');
    const head = box.querySelector('.sheet-head').outerHTML;
    box.innerHTML = head + '<div class="mg">'
      + item('data-act="goStock"', '#fdf0d0', '#a86b00', 'M21 8l-9-5-9 5 9 5zM3 8v8l9 5 9-5V8M12 13v8', 'Stock', 'Manage your stock')
      + item('data-act="goReturns"', '#dcf5e3', '#0f7a43', 'M9 14l-5-5 5-5M4 9h10a6 6 0 0 1 0 12h-3', 'Returns', 'Handle returns')
      + item('data-act="goMessages"', '#dfe8ff', '#1d44c7', 'M4 5h16v12H9l-5 4z', 'Messages' + (state.newMsg ? ' •' : ''), 'View messages')
      + item('data-go="set"', '#eee3fd', '#6a35b8', 'M12 15a3 3 0 1 0 0-6 3 3 0 0 0 0 6zM12 2v3M12 19v3M2 12h3M19 12h3M5 5l2 2M17 17l2 2M5 19l2-2M17 7l2-2', 'Settings', 'App settings')
      + '</div><button type="button" class="mo" data-act="logout">' + svg('M9 4H4v16h5M15 8l4 4-4 4M19 12H9') + 'Log out</button>';
  };
  /* bell -> Notifications, picture -> account page, Settings -> Settings page */
  document.addEventListener('click', (e) => {
    const b = e.target.closest('[data-go]'); if (!b) return;
    const to = b.dataset.go;
    state.sheet = null; state.tab = 'profile'; render();
    const inner = to === 'account' ? document.querySelector('.pp [data-pa="back"]') : document.querySelector(`.pp [data-pa="${to}"]`);
    if (inner) inner.click();
    window.scrollTo(0, 0);
  });
})();
