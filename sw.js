const files=["angle.css","angle.js","game.webmanifest","icon192.png","icon512.png","media_simulation_card_spec_v9.html","scan.js","shell.html","media/brand.webp","media/c0.webp","media/c1.webp","media/c2.webp","media/c3.webp","media/c4.webp","media/c5.webp","media/compact.webp","media/cover.webp","media/j0.webp","media/j1.webp","media/j2.webp","media/j3.webp","media/j4.webp","media/j5.webp","media/j6.webp","media/j7.webp","media/j8.webp","media/j9.webp","media/modes.webp","media/n0.webp","media/n1.webp","media/n2.webp","media/n3.webp","media/n4.webp","media/n5.webp","media/n6.webp","media/n7.webp","media/n8.webp","media/n9.webp","media/paper.webp","media/r0.webp","media/r1.webp","media/r10.webp","media/r11.webp","media/r12.webp","media/r13.webp","media/r14.webp","media/r15.webp","media/r16.webp","media/r17.webp","media/r18.webp","media/r19.webp","media/r2.webp","media/r20.webp","media/r21.webp","media/r22.webp","media/r23.webp","media/r24.webp","media/r25.webp","media/r26.webp","media/r27.webp","media/r28.webp","media/r29.webp","media/r3.webp","media/r30.webp","media/r31.webp","media/r32.webp","media/r33.webp","media/r34.webp","media/r35.webp","media/r36.webp","media/r37.webp","media/r38.webp","media/r39.webp","media/r4.webp","media/r5.webp","media/r6.webp","media/r7.webp","media/r8.webp","media/r9.webp","type/BarlowCondensed_700Bold.woff2","type/BebasNeue_400Regular.woff2","type/DMMono_400Regular.woff2","type/DMSans_400Regular.woff2","type/DMSans_700Bold.woff2"],version="angle-9317ec4db881";
self.addEventListener('install',event=>event.waitUntil((async()=>{
 const store=await caches.open(version)
 for(let i=0;i<files.length;i+=8)await store.addAll(files.slice(i,i+8).map(x=>new Request(new URL(x,self.registration.scope),{cache:'reload'})))
 await self.skipWaiting()
})()))
self.addEventListener('activate',event=>event.waitUntil((async()=>{
 await Promise.all((await caches.keys()).filter(k=>k.startsWith('angle-')&&k!==version).map(x=>caches.delete(x)))
 await self.clients.claim()
})()))
self.addEventListener('fetch',event=>{
 const req=event.request,u=new URL(req.url)
 if(req.method!=='GET'||u.origin!==location.origin||u.pathname.includes('/api/')||u.pathname.endsWith('.zip'))return
 event.respondWith((async()=>{
   const cache=await caches.open(version)
   if(req.mode==='navigate'&&u.pathname===new URL(self.registration.scope).pathname)return (await cache.match('shell.html'))||fetch(req)
   return (await cache.match(req))||fetch(req)
 })())
})
