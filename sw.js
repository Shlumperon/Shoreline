// Shoreline service worker. The build stamps a version on the shell cache so each deploy gets a fresh shell cache.
const SHELL='shoreline-shell-a301b99c97',TILES='shoreline-tiles',DATA='shoreline-data',MAX_TILES=160
const CORE=['./','./manifest.webmanifest','./icons/icon-192.png','./icons/icon-512.png','./icons/apple-touch-icon.png']

self.addEventListener('install',e=>{
  e.waitUntil(caches.open(SHELL).then(c=>c.addAll(CORE)).then(()=>self.skipWaiting()))
})
self.addEventListener('activate',e=>{
  e.waitUntil(caches.keys().then(keys=>Promise.all(keys.filter(k=>k.startsWith('shoreline-shell-')&&k!==SHELL).map(k=>caches.delete(k)))).then(()=>self.clients.claim()))
})

async function trim(name,max){
  const c=await caches.open(name),keys=await c.keys()
  for(let i=0;i<keys.length-max;i++)await c.delete(keys[i])
}
function timeout(ms){return new Promise((_,no)=>setTimeout(()=>no(new Error('timeout')),ms))}

// Page: try the network so a redeploy shows up at once; fall back to the cached copy when offline or slow.
async function page(req){
  const c=await caches.open(SHELL)
  try{
    const res=await Promise.race([fetch(req),timeout(6000)])
    if(res&&res.ok){c.put('./',res.clone());return res}
    throw new Error('bad')
  }catch(_){return (await c.match('./'))||(await c.match(req))||Response.error()}
}
// Satellite tiles: cache first, keep the most recent few hundred.
async function tile(req){
  const c=await caches.open(TILES),hit=await c.match(req)
  if(hit)return hit
  const res=await fetch(req)
  if(res&&(res.ok||res.type==='opaque')){c.put(req,res.clone()).then(()=>trim(TILES,MAX_TILES))}
  return res
}
// Forecast: always fresh when online; the last answer is kept for offline use.
async function data(req){
  const c=await caches.open(DATA)
  try{const res=await fetch(req);if(res.ok)c.put(req,res.clone());return res}
  catch(err){const hit=await c.match(req,{ignoreSearch:false});if(hit)return hit;throw err}
}
// Other same-origin files (icons, manifest): cached copy first, refreshed in the background.
async function asset(req){
  const c=await caches.open(SHELL),hit=await c.match(req)
  const net=fetch(req).then(res=>{if(res.ok)c.put(req,res.clone());return res}).catch(()=>hit)
  return hit||net
}

self.addEventListener('fetch',e=>{
  const req=e.request
  if(req.method!=='GET')return
  const u=new URL(req.url)
  if(req.mode==='navigate'&&u.origin===location.origin)return e.respondWith(page(req))
  if(/arcgisonline\.com$/.test(u.hostname)&&u.pathname.includes('/tile/'))return e.respondWith(tile(req))
  if(/open-meteo\.com$/.test(u.hostname))return e.respondWith(data(req))
  if(u.origin===location.origin)return e.respondWith(asset(req))
})
