/* నా పని – Share చేసిన స్క్రీన్‌షాట్‌ని ఫోన్‌లోనే దాచి, యాప్ తెరుస్తుంది. నెట్ లేకపోయినా పోదు. */
const SHELL = 'sfx-shell-v2', SHARE = 'sfx-share';
self.addEventListener('install', () => self.skipWaiting());
self.addEventListener('activate', e => e.waitUntil(self.clients.claim()));
self.addEventListener('fetch', e => {
  const u = new URL(e.request.url);
  if (e.request.method === 'POST' && u.pathname.endsWith('/share')) {
    e.respondWith((async () => {
      try {
        const fd = await e.request.formData(), fs = fd.getAll('shot'), c = await caches.open(SHARE);
        let i = 0; const bid = Date.now();   /* ఒకే షేర్ = ఒకే బ్యాచ్ */
        for (const f of fs) {
          if (!f || !f.size) continue;
          await c.put(new Request(new URL('shot/' + bid + '_' + (i++), self.registration.scope).href),
            new Response(f, { headers: { 'content-type': f.type || 'image/jpeg', 'x-lm': String(f.lastModified || Date.now()) } }));
        }
      } catch (err) { /* ఫోటో రాకపోయినా యాప్ తెరుచుకుంటుంది */ }
      return Response.redirect(new URL('./?shared=1', self.registration.scope).href, 303);
    })());
    return;
  }
  if (e.request.method === 'GET' && u.origin === location.origin && !u.pathname.includes('/shot/')) {
    e.respondWith(fetch(e.request).then(r => { const cp = r.clone(); caches.open(SHELL).then(c => c.put(e.request, cp)); return r; }).catch(() => caches.match(e.request, { ignoreSearch: true })));
  }
});
