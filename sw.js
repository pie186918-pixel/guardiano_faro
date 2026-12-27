// Permette di giocare offline. Se cambi icone o three.min.js, aumenta il numero di versione.
const CACHE='faro-v1';
const FILES=['./','index.html','three.min.js','manifest.webmanifest','icone/icona-192.png','icone/icona-512.png','icone/icona-maskable-512.png','icone/apple-touch-icon.png','icone/favicon-32.png'];

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(CACHE).then(c=>c.addAll(FILES)).then(()=>self.skipWaiting()));
});
self.addEventListener('activate',e=>{
  // cancella solo le vecchie copie di questo gioco, non quelle di altri siti sullo stesso indirizzo
  e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(n=>n.startsWith('faro-')&&n!==CACHE).map(n=>caches.delete(n)))).then(()=>self.clients.claim()));
});
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET'||new URL(e.request.url).origin!==location.origin)return;
  if(e.request.mode==='navigate'){
    // la pagina: prima internet, così gli aggiornamenti arrivano da soli; offline usa la copia
    e.respondWith(fetch(e.request).then(r=>{if(r.ok){const c=r.clone();e.waitUntil(caches.open(CACHE).then(k=>k.put('./',c)))}return r}).catch(()=>caches.open(CACHE).then(k=>k.match('./'))));
  }else e.respondWith(caches.open(CACHE).then(k=>k.match(e.request)).then(r=>r||fetch(e.request)));
});
