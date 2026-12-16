// This cache contains only the static files listed by the build. All GitHub,
// DeepSeek, images, user files and data stay outside this handler.
const cacheRoot='riji-iphone-shell:'+self.registration.scope+'@'
const cacheName=cacheRoot+'fbf0dd4ac1d4ac52237b47c6'
const manifest={"app.js":"69a1860efe108d00981b7780d7ae4ed3ace5c37c069c44f13deed9adf97b026c","apple-touch-icon.png":"c55899f5108f953f6d0af5dbea16fd34df828cf91935b7dab73e6afdf31ab3e1","guide-answer.png":"b9171a87a159ac30bb328ca4cba33fcdba205efefe0483e453a29b5b186b454c","guide-ask.png":"ab521d576562a1db636db57243ce392441299e7458cb80bbf9e758df2ed2df39","guide-cloud.png":"9346a90cb7f9b79ed588f3ddb34ca07b7c07d6a9f1d5f19a3f617ca8c5719ca3","guide-expand.png":"d04606ef36752d63ed35186f970c526a1fc31b6ec763ca608650055f910ebcc9","guide-graph.png":"47f6edd9ce149f619e18e282144a6caf8f307064bb35b2d3970cfd839986cb40","guide-journal.png":"180baede421a595a0129dc745344c74b535ab1b89e3e280bcce591a4dacecc55","guide-linked.png":"da824d42f51cb31d774c2f4e31f0b67d732fc566fb178fcd76b382c56b81ece5","guide-links.png":"69a7a3afb409aab33642be18c9621a3eb72b74f37fe36d991730d0b61c1da34c","guide-lock.png":"192aebdee2659ec5e625e371687e831df62c11ebd88ef8f64b34ae656b57d718","guide-manage.png":"13f5eba47a651b5c8e32bec8bdb8c4b49397f93d400a980f888af04c930ab0a1","guide-memory.png":"c4681098ebc44d403a3543348635b35dbe35698cdf6c7e3ff5ec424cbebb1850","guide-notes.png":"bda37eab6b0856efa1eec98ab7c4d732b21b4704d955be169e307d7af6186f35","guide-practice.png":"ebe84bad9895f59083a1d51d852521c9c9f1999bae73cb8079f47c2f45f398f5","guide-profile.png":"b56d772055691d846dfb746bac6d57fc224af075b544368ad59db3329dd94133","guide-restore.png":"29f05ba318c623313f420944d60044390e6be2655787374bb27315352f95df56","guide-rubric.png":"bb75f74cecacc1a6e4041582a3c6800b4ae2f2530b41054ab0172065ccaabb8f","guide-schedule.png":"80ee1b441a5403eba37e9e2318a122b3bcf224540edc4b91081f7497cc27d717","guide-select.png":"ccc02b0bb05ee922c2f7bb56faf302c8ddefe32587ab3376796f371136c1be72","guide-stats.png":"5290577ca2f3646c78e5d6b4c3c12e9dee49e6e2a7efef706e12fbad610031a8","guide-story.png":"5f635267695aeae991f29c58abaab9f338c7da08dea8e2b4270b356611fc2cbc","guide-tools.png":"8c11d5eeb917222fd24d0800dfef79a8fb6be15cf06b6874bffde25e27dca68e","guide-usage.png":"249401fdb33b9da4ee0d8fcb13466bdff75ae7bd6c3a1b1480e8f6ede1846cbc","icon-192.png":"278b62f807bd19bf65214db12e21858fe06b7587e4ca829498e2df627d17c2aa","icon-512.png":"a00a1257e8ed79b86783017bbf049c5566f2fbb9e2fe2da6811807f355898a56","index.html":"8a6035d040f7601513f9679cc9a513d9132828c304cee061f6e37519823fa3ff","manifest.webmanifest":"fc5628c378d42b1500f3a1e09e548f91b928764592fd720f0f9d835e2584c6c6","mark.svg":"ebed28a3e33cba25d861908d570d4f3dabf401704d7d209f024a7c7df8bf799e","note-editor.css":"a28c67bfc0458466b6fb1672790bf1fdb3d0ac76d7e6e1ab1a4e2c9a33bc83d3","notice.txt":"b66a7b15e81a1eb07d64c97ffc8c95730e6c280a576a2598d64b8167b04e806b","recorder.js":"8a64c161cc5ef8d647f013e5748f5824eced175dfede6cde2cf559c8666ad60c","screen.css":"221799bb82faf2147cdb9ed2895a9e430507fa48f0b345d299f8b5627f366df3","semantic-license.txt":"b4bba9d0a7ed23dfbb4a4c60a54825c40e55b64af7cab5e9365881e81949fae9","semantic-zh.bin":"89265d4cc2adedbb61970e3385858a9dfb840d3afed81676d1d71a0814410870"}
const urlFor=name=>new URL(name,self.registration.scope).href
const allowed=new Set(Object.keys(manifest).map(urlFor))
// A rolling Pages deployment or a flaky connection can mix two releases.
// Do not activate a new worker unless every static asset matches this build.
async function saveVerified(cache,name){
  const href=urlFor(name)
  const expected=manifest[name]
  for(const url of [href,href+'?rev='+expected.slice(0,16)]){
    const res=await fetch(url,{cache:'reload',credentials:'omit',redirect:'error'})
    if(!res.ok)continue
    const bytes=await res.clone().arrayBuffer()
    const digest=new Uint8Array(await crypto.subtle.digest('SHA-256',bytes))
    if(Array.from(digest,b=>b.toString(16).padStart(2,'0')).join('')===expected){
      await cache.put(href,res)
      return
    }
  }
  throw new Error('Incomplete client download')
}
self.addEventListener('install',e=>e.waitUntil((async()=>{
  const cache=await caches.open(cacheName)
  const pending=Object.keys(manifest)
  const results=await Promise.allSettled(Array.from({length:4},async()=>{
    while(pending.length)await saveVerified(cache,pending.shift())
  }))
  if(results.some(r=>r.status==='rejected')){
    await caches.delete(cacheName)
    throw new Error('Unable to verify application files')
  }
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
