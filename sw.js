/* Petits pas · fonctionne hors ligne. Change VERSION à chaque mise en ligne pour que l'appli se mette à jour. */
const VERSION='petits-pas-v6';
const FILES=['./','apple-touch-icon.png','favicon-32.png','favicon-64.png','fonts.css','icon-192.png','icon-512.png','index.html','instrument-serif-latin-400-italic.woff2','instrument-serif-latin-400-normal.woff2','instrument-serif-latin-ext-400-italic.woff2','instrument-serif-latin-ext-400-normal.woff2','jetbrains-mono-latin-400-normal.woff2','jetbrains-mono-latin-500-normal.woff2','jetbrains-mono-latin-ext-400-normal.woff2','jetbrains-mono-latin-ext-500-normal.woff2','manifest.webmanifest','maskable-512.png','newsreader-latin-400-italic.woff2','newsreader-latin-400-normal.woff2','newsreader-latin-ext-400-italic.woff2','newsreader-latin-ext-400-normal.woff2','rascal-pp.woff2'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(VERSION).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n!==VERSION).map(n=>caches.delete(n)))).then(()=>self.clients.claim()))});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return;
  const isPage=e.request.mode==='navigate';
  e.respondWith(isPage
    ? fetch(e.request).then(r=>{const copy=r.clone();caches.open(VERSION).then(c=>c.put('index.html',copy));return r}).catch(()=>caches.match('index.html'))
    : caches.match(e.request).then(hit=>hit||fetch(e.request)));
});
