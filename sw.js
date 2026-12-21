/* Service worker : garde l’application en cache pour l’utiliser hors ligne.
   Une nouvelle version s’installe en arrière-plan et n’est activée que lorsque l’utilisateur appuie sur « Mettre à jour ». */
const CACHE='polyglotte-6d880216f5';
const CORE=['./','index.html','packs/co.json','packs/en.json','packs/zh-traits.json','packs/zh.json','manifest.webmanifest','icons/icon-192-violet.png','icons/icon-512-violet.png','icons/icon-maskable-512-violet.png','icons/apple-touch-icon-violet.png'];
self.addEventListener('install',e=>{e.waitUntil(caches.open(CACHE).then(c=>c.addAll(CORE.map(f=>new Request(f,{cache:'reload'})))))});
self.addEventListener('activate',e=>{e.waitUntil(caches.keys().then(ks=>Promise.all(ks.filter(k=>k!==CACHE&&k!=='polyglotte-polices').map(k=>caches.delete(k)))).then(()=>self.clients.claim()))});
self.addEventListener('message',e=>{if(e.data==='skipWaiting')self.skipWaiting()});
self.addEventListener('fetch',e=>{
 const r=e.request;if(r.method!=='GET')return;
 const u=new URL(r.url);
 if(u.origin===location.origin){
  if(r.mode==='navigate'){e.respondWith(caches.match('index.html').then(m=>m||fetch(r)));return}
  e.respondWith(caches.match(r,{ignoreSearch:true}).then(m=>m||fetch(r)));
 }else if(/fonts\.(googleapis|gstatic)\.com$/.test(u.hostname)){
  e.respondWith(caches.open('polyglotte-polices').then(c=>c.match(r).then(m=>m||fetch(r).then(res=>{c.put(r,res.clone());return res}))));
 }
});
