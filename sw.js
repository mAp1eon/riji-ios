// This cache contains only the static files listed by the build. All GitHub,
// DeepSeek, images, user files and data stay outside this handler.
const cacheRoot='riji-iphone-shell:'+self.registration.scope+'@'
const cacheName=cacheRoot+'bc82c8b56d3ca915837b7b8c'
const files=["app.js","apple-touch-icon.png","icon-192.png","icon-512.png","index.html","manifest.webmanifest","mark.svg","notice.txt","recorder.js","screen.css"].map(name=>new URL(name,self.registration.scope).href)
const allowed=new Set(files)
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  await cache.addAll(files.map(url=>new Request(url,{cache:'reload',credentials:'omit',redirect:'error'})))
})()))
self.addEventListener('activate',e=>e.waitUntil((async()=>{
  for(const name of await caches.keys())if(name.startsWith(cacheRoot)&&name!==cacheName)await caches.delete(name)
  await self.clients.claim()
})()))
self.addEventListener('fetch',e=>{
  if(e.request.method!=='GET')return
  const url=new URL(e.request.url)
  url.hash=''
  if(e.request.mode==='navigate')url.search=''
  if(url.href===self.registration.scope)url.pathname+='index.html'
  if(!allowed.has(url.href))return
  e.respondWith((async()=>{
    const cache=await caches.open(cacheName)
    return await cache.match(url.href)||fetch(e.request)
  })())
})
