const CACHE = 'daybook-v3';
const FONTS = 'daybook-fonts-v1';
const ASSETS = ['./', './index.html', './manifest.webmanifest', './icon.svg', './icon-192.png', './icon-512.png', './icon-maskable-512.png', './apple-touch-icon.png'];

self.addEventListener('install', function (e) {
  // cache each file on its own so one missing file can't break the install
  e.waitUntil(
    caches.open(CACHE).then(function (c) {
      return Promise.all(ASSETS.map(function (a) { return c.add(a).catch(function () {}); }));
    }).then(function () { return self.skipWaiting(); })
  );
});

self.addEventListener('activate', function (e) {
  e.waitUntil(
    caches.keys().then(function (keys) {
      return Promise.all(keys.filter(function (k) { return k !== CACHE && k !== FONTS; }).map(function (k) { return caches.delete(k); }));
    }).then(function () { return self.clients.claim(); })
  );
});

// Serve from cache instantly, and quietly refresh the cached copy for next time.
function staleWhileRevalidate(cacheName, req, key, fallback) {
  return caches.open(cacheName).then(function (cache) {
    return cache.match(key, { ignoreSearch: true }).then(function (hit) {
      var net = fetch(req).then(function (res) {
        if (res && (res.ok || res.type === 'opaque')) cache.put(key, res.clone());
        return res;
      }).catch(function () { return hit || fallback(); });
      return hit || net;
    });
  });
}

self.addEventListener('fetch', function (e) {
  var req = e.request;
  if (req.method !== 'GET') return;
  var url = new URL(req.url);

  // Google Fonts: cache so the typography also works offline
  if (url.hostname === 'fonts.googleapis.com' || url.hostname === 'fonts.gstatic.com') {
    e.respondWith(staleWhileRevalidate(FONTS, req, req, function () { return Response.error(); }));
    return;
  }

  // everything else outside this site (e.g. the visitor counter) goes straight to the network
  if (url.origin !== location.origin) return;

  // page loads (including ?tab=food shortcuts) all use the one cached app page
  var isPage = req.mode === 'navigate';
  var key = isPage ? new Request('./index.html') : req;
  e.respondWith(staleWhileRevalidate(CACHE, req, key, function () {
    return caches.match('./index.html').then(function (r) { return r || Response.error(); });
  }));
});
