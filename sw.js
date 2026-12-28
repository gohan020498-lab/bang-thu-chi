self.addEventListener('fetch',e=>{const r=e.request;if(r.method!=='GET'||!r.url.startsWith(self.location.origin))return;
e.respondWith(fetch(r).then(res=>{if(res.ok){const c=res.clone();caches.open('thuchi').then(x=>x.put(r,c))}return res}).catch(()=>caches.match(r)))});
