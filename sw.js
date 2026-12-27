// The HTML is refreshed online. A verified shell and complete local chunks work offline.
const release='435f7bf032ea', scopeURL=new URL('./',self.location.href);
const shell='cuihu-shell-'+release,assets=["app-f7cb94c2db9d.js", "cover-f5a5ed5f655c.webp", "mark.svg"];
const paths=new Set(assets.map(f=>new URL(f,scopeURL).pathname));
const start=new URL('index.html',scopeURL).href;
self.addEventListener('install',event=>event.waitUntil((async()=>{
  const cache=await caches.open(shell);
  const page=await fetch(start,{cache:'reload'});
  if(!page.ok||!(await page.clone().text()).includes(release))throw Error('Waiting for the matching viewer');
  await cache.put(start,page);
  await Promise.all(assets.map(async f=>{
    const url=new URL(f,scopeURL),r=await fetch(url,{cache:'force-cache'});
    if(!r.ok)throw Error('incomplete viewer');
    await cache.put(url,r);
  }));
  await self.skipWaiting();
})()));
self.addEventListener('activate',event=>event.waitUntil((async()=>{
  await self.clients.claim();
  const keys=await caches.keys();
  for(const key of keys){
    if((key.startsWith('cuihu-shell-')&&key!==shell)||key==='cuihu-parts-v2'||key==='cuihu-scenes'||
       (key.startsWith('cuihu-v3-scene-')&&key!=='cuihu-v3-scene-5a266d58b14f0e')) await caches.delete(key);
  }
})()));
self.addEventListener('fetch',e=>{
  const u=new URL(e.request.url);
  if(e.request.method!=='GET'||u.origin!==scopeURL.origin||!u.pathname.startsWith(scopeURL.pathname))return;
  if(e.request.mode==='navigate'&&(u.pathname===scopeURL.pathname||u.pathname===new URL(start).pathname)){
    e.respondWith((async()=>{
      const cache=await caches.open(shell);
      try{
        const response=await fetch(e.request,{cache:'no-cache',signal:AbortSignal.timeout(4500)});
        if(response.ok)return response;
      }catch{}
      return await cache.match(start)||fetch(e.request)
    })());return;
  }
  if(paths.has(u.pathname))e.respondWith((async()=>{
    const cache=await caches.open(shell);
    return await cache.match(e.request,{ignoreSearch:true})||fetch(e.request)
  })());
});

