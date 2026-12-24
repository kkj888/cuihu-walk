const nameV='cuihu-shell-3';
const root=new URL('./',self.location.href);
const files=['campus-v2.js','cover.webp','mark.svg'];
self.addEventListener('install',e=>e.waitUntil(self.skipWaiting()));
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('message',e=>{
 if(e.data!=='warm')return;
 e.waitUntil((async()=>{
  const c=await caches.open(nameV);
  await Promise.allSettled(['./',...files].map(async f=>{
   const u=new URL(f,root);
   if(await c.match(u))return;
   const r=await fetch(u,{cache:'force-cache'});
   if(r.ok&&(f!=='./'||(await r.clone().text()).includes('campus-v2.js')))await c.put(u,r)
  }))
 })())
});
self.addEventListener('fetch',e=>{
 const url=new URL(e.request.url);
 if(e.request.method!=='GET'||url.origin!==root.origin)return;
 const home=[root.pathname,root.pathname+'index.html'].includes(url.pathname);
 if(!home&&!files.some(f=>root.pathname+f===url.pathname))return;
 if(home&&url.search&&url.search!=='?v=df0d695')return;
 const key=home?root:new URL(url.pathname,url.origin);
 const cache=caches.open(nameV);
 const hit=cache.then(c=>c.match(key));
 const update=async()=>{
  const r=await fetch(e.request);
  if(r.ok)(await cache).put(key,r.clone()).catch(()=>{});
  return r
 };
 const response=hit.then(r=>r||update());
 e.respondWith(response);
 if(home)e.waitUntil(hit.then(r=>r?update():null).catch(()=>{}))
});
