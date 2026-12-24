/* Hält die Seite „Stimmt das?“ auf dem Gerät vor, damit sie ohne Internet läuft.
 * KENNUNG ist die Prüfsumme der Dateien. Nach jeder Änderung nennt "npm test" den neuen Wert. */
var KENNUNG = "645c077bd2";
var DATEIEN = ["./", "../patzercode.js", "../ortscode.js", "../kontopruefung.js", "../bankliste.js", "../ibanretter.js", "../physikveto.js", "../befundcode.js", "manifest.webmanifest", "icon.svg", "icon-192.png", "icon-512.png"];
var ART = "patzercode-stimmt-", LAGER = ART + KENNUNG;

self.addEventListener("install", function (e) {
  self.skipWaiting();
  e.waitUntil(caches.open(LAGER).then(function (c) { return c.addAll(DATEIEN.map(function (u) { return new Request(u, { cache: "reload" }); })); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (k) {
    return Promise.all(k.filter(function (n) { return n.indexOf(ART) === 0 && n !== LAGER; }).map(function (n) { return caches.delete(n); }));
  }).then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.open(LAGER).then(function (c) {
    return c.match(e.request.mode === "navigate" ? "./" : e.request, { ignoreSearch: true });
  }).then(function (r) { return r || fetch(e.request); }));
});
