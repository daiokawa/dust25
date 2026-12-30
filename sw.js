// Android の「共有」で届いた音を受け取り、ページに渡すだけ。ページや音の控えは持たない
const root=new URL('.',self.location).pathname   // dust25.vercel.app なら / 、ahillchan.com なら /dust25/
self.addEventListener('install',()=>self.skipWaiting())
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()))
self.addEventListener('fetch',e=>{
 if(e.request.method!=='POST'||new URL(e.request.url).pathname!==root+'share')return
 e.respondWith((async()=>{
  const files=(await e.request.formData()).getAll('sounds').filter(f=>f.size),box=await caches.open('dust25-in')
  await Promise.all(files.map((f,k)=>box.put('/in/'+Date.now()+'-'+k,new Response(f,{headers:{'x-name':encodeURIComponent(f.name)}}))))
  return Response.redirect((root.slice(0,-1)||'/')+'?in=1',303)
 })())
})
