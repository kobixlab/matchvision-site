
const C='mv-members-1',A='https://kwabenaphill.github.io/matchvision-app/members.html',S=self.registration.scope;
self.addEventListener('install',e=>{e.waitUntil(caches.open(C).then(c=>c.addAll(['./','app.html'].map(u=>new Request(u,{cache:'reload'})))));self.skipWaiting();});
self.addEventListener('activate',e=>e.waitUntil(self.clients.claim()));
self.addEventListener('fetch',e=>{
  const r=e.request,u=r.url.split(/[?#]/)[0],k=u===S+'index.html'?S:u;
  if(r.method!=='GET'||![A,S,S+'app.html'].includes(k))return;
  const old=()=>caches.match(k),net=fetch(r);
  e.waitUntil(net.then(x=>{if(x.ok){const y=x.clone();return caches.open(C).then(c=>c.put(k,y));}}).catch(()=>{}));
  e.respondWith(Promise.race([net.then(x=>x.clone()),new Promise(ok=>setTimeout(ok,3000)).then(old).then(x=>x||net)]).catch(()=>old().then(x=>x||Response.error())));
});
