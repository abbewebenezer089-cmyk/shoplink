const cfg = window.SHOPLINK_CONFIG || {};
const configured = cfg.SUPABASE_URL && !cfg.SUPABASE_URL.startsWith("YOUR_");
const sb = configured ? window.supabase.createClient(cfg.SUPABASE_URL, cfg.SUPABASE_ANON_KEY) : null;

const $ = (id) => document.getElementById(id);
const formIn = $("form-in"), formUp = $("form-up"), formReset = $("form-reset"), formNew = $("form-new");
const tabIn = $("tab-in"), tabUp = $("tab-up"), tabs = $("tabs");

function showTab(signIn) {
  tabs.hidden = false;
  formReset.hidden = true;
  formNew.hidden = true;
  formIn.hidden = !signIn;
  formUp.hidden = signIn;
  ensureCaptcha(signIn ? formIn : formUp);
  tabIn.setAttribute("aria-selected", String(signIn));
  tabUp.setAttribute("aria-selected", String(!signIn));
}
tabIn.addEventListener("click", () => showTab(true));
tabUp.addEventListener("click", () => showTab(false));

function say(el, text, type) {
  el.textContent = text;
  el.className = "msg " + type;
  el.hidden = false;
}

/* ----- captcha (Cloudflare Turnstile): only active when TURNSTILE_SITE_KEY is set in config.js ----- */
const siteKey = cfg.TURNSTILE_SITE_KEY || "";
const captchaTokens = new Map(), captchaWidgets = new Map();
function loadTurnstile() {
  return new Promise((res, rej) => {
    if (window.turnstile) return res();
    const s = document.createElement("script");
    s.src = "https://challenges.cloudflare.com/turnstile/v0/api.js?render=explicit";
    s.async = true; s.onload = res; s.onerror = () => rej(new Error("captcha"));
    document.head.appendChild(s);
  });
}
function ensureCaptcha(form) {
  if (!siteKey || captchaWidgets.has(form)) return;
  captchaWidgets.set(form, null);
  const slot = document.createElement("div");
  slot.style.margin = "10px 0";
  const note = document.createElement("p");
  note.textContent = "Wait for \u201cSuccess!\u201d. There is nothing to tick.";
  note.style.cssText = "margin:0 0 10px;font-size:.78rem;color:#69708c";
  form.querySelector("button[type=submit]").before(slot);
  slot.after(note);
  loadTurnstile().then(() => {
    captchaWidgets.set(form, window.turnstile.render(slot, {
      sitekey: siteKey,
      callback: (t) => {
        captchaTokens.set(form, t);
        const el = document.getElementById(form === formIn ? "msg-in" : form === formUp ? "msg-up" : "msg-reset");
        if (el && /verification|human|Checking/i.test(el.textContent)) el.hidden = true;
      },
      "expired-callback": () => captchaTokens.delete(form),
      "error-callback": () => {
        captchaTokens.delete(form);
        const el = document.getElementById(form === formIn ? "msg-in" : form === formUp ? "msg-up" : "msg-reset");
        if (el) say(el, "The human check could not finish. Check your internet and tap the button again.", "error");
        setTimeout(() => resetCaptcha(form), 1500);
      }
    }));
  }).catch(() => captchaWidgets.delete(form));
}
function captchaToken(form, msgEl) {
  if (!siteKey) return Promise.resolve(undefined);
  const have = captchaTokens.get(form);
  if (have) return Promise.resolve(have);
  if (msgEl) say(msgEl, "Checking that you are human... please wait a few seconds.", "ok");
  // show on the button that something is happening, and stop a second tap
  const btn = msgEl && msgEl.closest("form") && msgEl.closest("form").querySelector("button[type=submit]");
  const label = btn && btn.textContent;
  if (btn) { btn.textContent = "Checking\u2026"; btn.disabled = true; }
  return new Promise((resolve) => {
    const t0 = Date.now();
    const iv = setInterval(() => {
      const t = captchaTokens.get(form);
      if (t || Date.now() - t0 > 15000) {
        clearInterval(iv);
        if (btn) { btn.textContent = label; btn.disabled = false; }
        if (!t) resetCaptcha(form); // a fresh check for the next tap
        if (msgEl && msgEl.textContent.indexOf("Checking") === 0) msgEl.hidden = true;
        resolve(t);
      }
    }, 250);
  });
}
if (siteKey) {
  const pre = document.createElement("link"); pre.rel = "preconnect"; pre.href = "https://challenges.cloudflare.com"; document.head.appendChild(pre);
  loadTurnstile().catch(() => {});
}
function resetCaptcha(form) {
  if (!siteKey) return;
  captchaTokens.delete(form);
  const id = captchaWidgets.get(form);
  if (id !== null && id !== undefined && window.turnstile) window.turnstile.reset(id);
}

function notReady(el) {
  say(el, "The app is not connected yet. Add your Supabase details in config.js.", "error");
}

async function run(form, msgEl, action) {
  const btn = form.querySelector("button[type=submit]");
  msgEl.hidden = true;
  if (!sb) return notReady(msgEl);
  btn.disabled = true;
  try { await action(); }
  catch (err) { say(msgEl, /captcha/i.test(err.message || "") ? "The human check did not finish. Wait until you see \u201cSuccess!\u201d under the form, then tap again." : (err.message || "Something went wrong. Try again."), "error"); }
  resetCaptcha(form);
  btn.disabled = false;
}

/* ----- sign in ----- */
formIn.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(formIn);
  run(formIn, $("msg-in"), async () => {
    const { error } = await sb.auth.signInWithPassword({ email: f.get("email").trim(), password: f.get("password"), options: { captchaToken: await captchaToken(formIn, $("msg-in")) } });
    if (error) throw error;
    location.href = "dashboard.html";
  });
});

/* ----- country and WhatsApp number ----- */
const countrySel = $("country"), dialEl = $("dial"), phoneHint = $("phone-hint");
if (window.SL) {
  countrySel.innerHTML = SL.optionsHtml("");
  const guess = SL.byIso(SL.guess());
  if (guess) countrySel.value = guess.name;
}
function syncCountry() {
  const c = window.SL ? SL.byName(countrySel.value) : null;
  dialEl.textContent = "+" + (c ? c.dial : "");
  phoneHint.textContent = c ? "Type your number without the country code." : "Include your country code in the number.";
}
countrySel.addEventListener("change", syncCountry);
syncCountry();

/* ----- create account ----- */
formUp.addEventListener("submit", (e) => {
  e.preventDefault();
  const f = new FormData(formUp);
  const c = SL.byName(f.get("country"));
  const whatsapp = SL.join(c ? c.dial : "", f.get("whatsapp"));
  if (whatsapp.length < 8) return say($("msg-up"), "Check your WhatsApp number and country.", "error");
  run(formUp, $("msg-up"), async () => {
    const { data, error } = await sb.auth.signUp({
      email: f.get("email").trim(),
      password: f.get("password"),
      options: { data: { full_name: f.get("full_name").trim(), shop_name: f.get("shop_name").trim(), whatsapp, country: String(f.get("country")), currency: c ? c.cur : "" }, captchaToken: await captchaToken(formUp, $("msg-up")) }
    });
    if (error) throw error;
    formUp.reset();
    const confirmFirst = !(data && data.session);
    say($("msg-up"), (confirmFirst ? "Account created. We sent a confirmation link to your email, so open it first. " : "Account created. ") + "Pay the subscription fee, and the admin will activate your account. You can sign in once it is active. Access prices: $2 for 2 months, $3.50 for 4 months, $5 for 6 months, $9 for 12 months.", "ok");
  });
});

/* ----- forgot password: ask for the reset link ----- */
$("forgot").addEventListener("click", () => {
  tabs.hidden = true;
  formIn.hidden = true;
  formUp.hidden = true;
  formReset.hidden = false;
  ensureCaptcha(formReset);
});
$("back").addEventListener("click", () => showTab(true));
ensureCaptcha(formIn);

formReset.addEventListener("submit", (e) => {
  e.preventDefault();
  const email = new FormData(formReset).get("email").trim();
  const redirectTo = location.origin + location.pathname.replace(/index\.html$/, "");
  run(formReset, $("msg-reset"), async () => {
    const { error } = await sb.auth.resetPasswordForEmail(email, { redirectTo, captchaToken: await captchaToken(formReset, $("msg-reset")) });
    if (error) throw error;
    say($("msg-reset"), "If this email has an account, a reset link is on its way. Check your inbox and your spam folder.", "ok");
  });
});

/* ----- forgot password: set the new password (after tapping the email link) ----- */
function showNewPassword() {
  tabs.hidden = true;
  formIn.hidden = true;
  formUp.hidden = true;
  formReset.hidden = true;
  formNew.hidden = false;
}

formNew.addEventListener("submit", (e) => {
  e.preventDefault();
  const password = new FormData(formNew).get("password");
  run(formNew, $("msg-new"), async () => {
    const { error } = await sb.auth.updateUser({ password });
    if (error) throw error;
    await sb.auth.signOut();
    history.replaceState(null, "", location.pathname);
    formNew.reset();
    showTab(true);
    say($("msg-in"), "Password changed. Sign in with your new password.", "ok");
  });
});

if (sb) {
  sb.auth.onAuthStateChange((event) => { if (event === "PASSWORD_RECOVERY") showNewPassword(); });
  if (location.hash.includes("type=recovery")) {
    showNewPassword();
  } else {
    /* signed-in sellers stay on the homepage and use the My shop button */
  }
}

/* ----- install button ----- */
let installEvent = null;
const installBtn = $("install");
window.addEventListener("beforeinstallprompt", (e) => {
  e.preventDefault();
  installEvent = e;
  if (installBtn) installBtn.hidden = false;
});
if (installBtn) {
  installBtn.addEventListener("click", async () => {
    if (!installEvent) return;
    installEvent.prompt();
    await installEvent.userChoice;
    installEvent = null;
    installBtn.hidden = true;
  });
}
window.addEventListener("appinstalled", () => { if (installBtn) installBtn.hidden = true; });

const isIOS = /iphone|ipad|ipod/i.test(navigator.userAgent);
const isInstalled = window.matchMedia("(display-mode: standalone)").matches || navigator.standalone;
if (isIOS && !isInstalled && $("ios-hint")) $("ios-hint").hidden = false;

if ("serviceWorker" in navigator) {
  window.addEventListener("load", () => navigator.serviceWorker.register("sw.js").catch(() => {}));
}
