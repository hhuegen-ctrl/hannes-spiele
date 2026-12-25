// Hannes Spiele: immer zuerst die neueste Version aus dem Internet, ohne Internet die zuletzt geladene
const C='hannes-spiele-1';
self.addEventListener('install',e=>{self.skipWaiting();e.waitUntil(caches.open(C).then(c=>Promise.all(['./','icon-192.png','icon-512.png','manifest.webmanifest'].map(u=>c.add(new Request(u,{cache:'no-cache'})).catch(()=>{})))))});
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('hannes-spiele-')&&x!==C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
self.addEventListener('fetch',e=>{const r=e.request,u=new URL(r.url),base=new URL('./',self.location).pathname;
  if(r.method!=='GET'||u.origin!==location.origin||!u.pathname.startsWith(base)||r.headers.has('range'))return;
  const nav=r.mode==='navigate',key=nav?new URL('./',self.location).href:r;
  e.respondWith((async()=>{const c=await caches.open(C);
    try{const netz=fetch(nav?new Request(r.url,{cache:'no-cache',credentials:'same-origin'}):r).then(async a=>{if(a.ok&&a.type==='basic'&&!a.redirected){const k=a.clone();const u=c.put(key,k).catch(()=>{});try{e.waitUntil(u)}catch(x){}}return a});
      /* antwortet das Internet 6 Sekunden nicht, kommt die gespeicherte Seite */
      const alt=nav&&await c.match(key);if(!alt)return await netz;netz.catch(()=>{});e.waitUntil(netz.then(()=>{},()=>{}));
      return await Promise.race([netz,new Promise(j=>setTimeout(()=>j(alt),6000))])}
    catch(x){const o=await c.match(key);if(o)return o;throw x}})())});
