/* Keeps the whole music book on the iPad so it opens with no internet. Every file is served from that
   copy. When this file changes, the browser fetches a complete new copy in the background, the new
   worker takes over, and the open page reloads into it (see the end of book.js).
   V names the copy. The publish workflow replaces "dev" with the commit, so every push to main is a
   new version without anyone editing this line. */
var V = "musicbook-96f97570";
var FILES = ["./", "index.html", "art.js", "book.js", "manifest.webmanifest", "icon-180.png", "icon-512.png"]
  .concat(["waltz", "spring", "celloprelude", "morning", "festival", "harp", "mountainking", "italian", "fifth", "menuetto", "moonlight", "egmont", "eroica3", "eroica", "figaro", "sonata", "fluteconcerto", "symphony40", "nachtmusik", "goodnight", "summer", "storm", "autumn", "winter", "fireside", "ncmarch", "sugarplum", "trepak", "reedflutes", "flowers", "newworld", "largo", "polonaise", "raindrop", "nocturne"].map(function (a) { return "sounds/" + a + ".mp3"; }));
self.addEventListener("install", function (e) {
  // cache: "reload" skips the browser's own cache, which could hand back last version's files
  e.waitUntil(caches.open(V).then(function (c) { return c.addAll(FILES.map(function (f) { return new Request(f, { cache: "reload" }); })); }).then(function () { return self.skipWaiting(); }));
});
self.addEventListener("activate", function (e) {
  e.waitUntil(caches.keys().then(function (ks) { return Promise.all(ks.map(function (k) { return k.indexOf("musicbook-") === 0 && k !== V ? caches.delete(k) : null; })); })
    .then(function () { return self.clients.claim(); }));
});
self.addEventListener("fetch", function (e) {
  if (e.request.method !== "GET") return;
  e.respondWith(caches.match(e.request, { ignoreSearch: true }).then(function (hit) { return hit || fetch(e.request); }));
});
