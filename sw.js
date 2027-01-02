const CACHE = "shoplink-v38";
const SHELL = [
  "./", "index.html", "dashboard.html", "shops.html", "start-selling.html", "privacy.html", "terms.html", "style.css", "app.js", "config.js", "countries.js", "back.js", "nav.js", "dashboard-pro.js", "dashboard-home.js", "dashboard-shop.js", "dashboard-profile.js", "dashboard-report.js", "dashboard-admin.js", "dashboard-menu.js", "dashboard-costs.js", "logo.svg", "manifest.json", "icon-192-2.png", "icon-512-2.png", "icon-maskable-512.png", "shoplink-hero.jpg", "shoplink-founder-banner.webp", "promo-basket.png", "cat-1.jpg", "cat-2.jpg", "cat-3.jpg", "cat-4.jpg", "cat-5.jpg", "cat-6.jpg", "cat-7.jpg", "cat-8.jpg", "cat-9.jpg", "cat-10.jpg", "cat-11.jpg", "cat-12.jpg"
];

self.addEventListener("install", (event) => {
  event.waitUntil(
    caches.open(CACHE).then((cache) =>
      // "reload" skips the phone's old copies, so a new version never saves stale files
      Promise.allSettled(SHELL.map((url) => cache.add(new Request(url, { cache: "reload" }))))
    )
  );
  self.skipWaiting();
});

self.addEventListener("activate", (event) => {
  event.waitUntil(
    caches.keys().then((keys) =>
      Promise.all(keys.filter((key) => key !== CACHE).map((key) => caches.delete(key)))
    )
  );
  self.clients.claim();
});

// Network-first for this site's own files. Supabase and other external services are not cached.
self.addEventListener("fetch", (event) => {
  const request = event.request;
  if (request.method !== "GET" || request.headers.has("range")) return; // music and video go straight to the network
  const url = new URL(request.url);
  if (url.origin !== self.location.origin) return;
  event.respondWith(
    fetch(request, { cache: "no-cache" }).then((response) => {
      if (response && response.status === 200) {
        const copy = response.clone();
        caches.open(CACHE).then((cache) => cache.put(request, copy));
      }
      return response;
    }).catch(async () => {
      const cached = await caches.match(request, { ignoreSearch: request.mode === "navigate" });
      if (cached) return cached;
      if (request.mode === "navigate") return caches.match("index.html");
      return Response.error();
    })
  );
});
