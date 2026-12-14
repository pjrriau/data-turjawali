// Service worker sederhana: selalu ambil versi terbaru dari internet,
// dan memakai salinan tersimpan hanya kalau sedang tidak ada koneksi.
var C="turjawali-v1";
self.addEventListener("install",function(e){self.skipWaiting();
  e.waitUntil(caches.open(C).then(function(c){return c.addAll(["./","index.html","manifest.json","icon-192.png"])}).catch(function(){}))});
self.addEventListener("activate",function(e){
  e.waitUntil(caches.keys().then(function(k){return Promise.all(k.filter(function(x){return x!==C}).map(function(x){return caches.delete(x)}))}).then(function(){return self.clients.claim()}))});
self.addEventListener("fetch",function(e){
  var r=e.request;if(r.method!=="GET")return;
  var u=new URL(r.url);
  if(u.origin!==location.origin||/config\.js$/.test(u.pathname)||/sw\.js$/.test(u.pathname))return;
  e.respondWith(fetch(r).then(function(res){var cp=res.clone();caches.open(C).then(function(c){c.put(r,cp)});return res})
    .catch(function(){return caches.match(r).then(function(m){return m||caches.match("index.html")})}))});
