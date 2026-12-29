// מטמון הדרך: שומר את המשחק בטלפון, כדי שייפתח גם בלי קליטה. גרסת בנייה: 8d35bd5451
const C='matmon-8d35bd5451',SHELL=['./','/a/game.d3d5984e34.css','/a/game.81c391bfe0.js','manifest.webmanifest','icon-192.png','icon-512.png','icon-180.png'],WAIT=3000;
const shell=()=>caches.match(new URL('./',self.registration.scope).href,{ignoreSearch:true});
self.addEventListener('install',e=>e.waitUntil(caches.open(C).then(c=>c.addAll(SHELL.map(u=>new Request(u,{cache:'no-cache'})))).then(()=>self.skipWaiting())));
self.addEventListener('activate',e=>e.waitUntil(caches.keys().then(k=>Promise.all(k.filter(x=>x.startsWith('matmon-')&&x!=C).map(x=>caches.delete(x)))).then(()=>self.clients.claim())));
// דף: קודם הרשת (בקשה קטנה כשאין שינוי), ואם היא לא עונה בתוך שלוש שניות, או שאין קליטה, העותק השמור. הרשת ממשיכה ברקע ומעדכנת אותו
const nav=e=>{const r=e.request,k=new URL(r.url);k.search='';k.hash='';
  const net=fetch(r.url,{cache:'no-cache'}).then(async s=>{if(!s.ok)throw 0;const b=await s.blob(),h={'Content-Type':s.headers.get('Content-Type')||'text/html; charset=utf-8'};
    await caches.open(C).then(c=>c.put(k.href,new Response(b,{headers:h})));return new Response(b,{headers:h})});
  const old=()=>caches.match(k.href).then(x=>x||shell());
  e.waitUntil(net.catch(()=>{}));
  return Promise.race([net,new Promise((z,n)=>setTimeout(n,WAIT))]).catch(()=>old().then(x=>x||net)).catch(()=>fetch(r))};
self.addEventListener('fetch',e=>{const r=e.request;if(r.method!='GET')return;const u=new URL(r.url);if(u.origin!=location.origin)return;
  if(r.mode=='navigate'){e.respondWith(nav(e));return}
  // קבצי המשחק נשמרים גם כשהם מגיעים מהרשת, כדי שדף חדש לא יישאר בלי הקוד שלו כשאין קליטה
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(h=>h||fetch(r).then(s=>{if(s.ok&&u.pathname.startsWith('/a/')){const k=s.clone();e.waitUntil(caches.open(C).then(c=>c.put(r,k)))}return s})))});
