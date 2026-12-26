const P='durus-nawaqid-',C=P+'9299000b9127';
const FILES=["./", "assets/app.js", "assets/pwa.js", "assets/style.css", "biographie.html", "fonts/amiri-arabic-400-normal.woff2", "fonts/amiri-arabic-700-normal.woff2", "fonts/eb-garamond-latin-400-italic.woff2", "fonts/eb-garamond-latin-400-normal.woff2", "fonts/eb-garamond-latin-700-normal.woff2", "fonts/eb-garamond-latin-ext-400-italic.woff2", "fonts/eb-garamond-latin-ext-400-normal.woff2", "fonts/eb-garamond-latin-ext-700-normal.woff2", "icons/apple-touch-icon.png", "icons/favicon-32.png", "icons/icon-192.png", "icons/icon-512.png", "icons/maskable-192.png", "icons/maskable-512.png", "index.html", "introduction-preparateur.html", "introduction.html", "lecon-1.html", "lecon-10.html", "lecon-11.html", "lecon-12.html", "lecon-2.html", "lecon-3.html", "lecon-4.html", "lecon-5.html", "lecon-6.html", "lecon-7.html", "lecon-8.html", "lecon-9.html", "manifest.webmanifest", "note-traduction.html", "questions-1.html", "questions-10.html", "questions-12.html", "questions-2.html", "questions-3.html", "questions-4.html", "questions-5.html", "questions-6.html", "questions-7.html", "questions-8.html", "questions-9.html"];
async function clean(r){if(!r.redirected)return r;return new Response(await r.blob(),{status:200,headers:r.headers})}
async function tell(m){(await self.clients.matchAll({includeUncontrolled:true,type:'window'})).forEach(c=>c.postMessage(m))}
let job=null;
function fill(){return job||(job=doFill().finally(()=>{job=null}))}
async function doFill(){const c=await caches.open(C);let done=0;const missing=[],queue=FILES.slice();
async function worker(){while(queue.length){const f=queue.shift();let ok=!!(await c.match(f,{ignoreVary:true}));
for(let i=0;!ok&&i<3;i++){try{const r=await fetch(new Request(f,{cache:'reload'}));if(r.ok){await c.put(f,await clean(r));ok=true}else if(r.status===404)break}catch(e){}}
if(ok)done++;else missing.push(f);await tell({type:'offline',done,total:FILES.length,missing,end:false})}}
await Promise.all([worker(),worker(),worker(),worker()]);
if(!missing.length)for(const n of await caches.keys())if(n.startsWith(P)&&n!==C)await caches.delete(n);
await tell({type:'offline',done,total:FILES.length,missing,end:true})}
self.addEventListener('install',e=>{e.waitUntil(fill().then(()=>self.skipWaiting()))});
self.addEventListener('activate',e=>{e.waitUntil(self.clients.claim())});
self.addEventListener('message',e=>{if(e.data==='sync')e.waitUntil(fill())});
async function answer(req){const o={ignoreSearch:true,ignoreVary:true},c=await caches.open(C);
let r=await c.match(req,o);if(r)return r;
try{r=await fetch(req);if(r.ok&&r.status===200){const k=await clean(r.clone());await c.put(req.url.split(/[?#]/)[0],k)}return req.mode==='navigate'?clean(r):r}
catch(e){r=await caches.match(req,o);if(r)return r;
if(req.mode==='navigate'){const u=new URL(req.url);if(!/\.\w+$|\/$/.test(u.pathname)){r=await caches.match(u.pathname+'.html',o);if(r)return r}r=await caches.match(new URL('index.html',self.registration.scope).href,o);if(r)return r}
return Response.error()}}
self.addEventListener('fetch',e=>{if(e.request.method!=='GET'||!e.request.url.startsWith(self.registration.scope))return;e.respondWith(answer(e.request))});
