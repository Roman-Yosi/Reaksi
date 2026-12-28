const CACHE_NAME = "reaksi-v2";

const FILES = [
    "./",
    "./index.html",
    "./profile.html",
    "./upload.html",
    "./search.html",
    "./messages.html",
    "./css/style.css",
    "./js/app.js",
    "./manifest.json"
];

// INSTALL SERVICE WORKER
self.addEventListener("install", event => {

    event.waitUntil(
        caches.open(CACHE_NAME)
            .then(cache => cache.addAll(FILES))
    );

    self.skipWaiting();
});

// HAPUS CACHE VERSI LAMA
self.addEventListener("activate", event => {

    event.waitUntil(
        caches.keys().then(keys => {

            return Promise.all(
                keys
                    .filter(key => key !== CACHE_NAME)
                    .map(key => caches.delete(key))
            );

        }).then(() => self.clients.claim())
    );

});

// AMBIL HALAMAN TERBARU
self.addEventListener("fetch", event => {

    if (event.request.method !== "GET") {
        return;
    }

    // HTML: UTAMAKAN SERVER / GITHUB PAGES
    if (event.request.mode === "navigate") {

        event.respondWith(

            fetch(event.request, {
                cache: "no-cache"
            }).then(response => {

                if (response && response.ok) {

                    const copy = response.clone();

                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, copy);
                    });

                }

                return response;

            }).catch(() => {

                return caches.match(event.request)
                    .then(cached => {

                        return cached || caches.match("./index.html");

                    });

            })

        );

        return;
    }

    // FILE LAIN: CACHE TERLEBIH DAHULU
    event.respondWith(

        caches.match(event.request).then(cached => {

            if (cached) {
                return cached;
            }

            return fetch(event.request).then(response => {

                if (response && response.ok) {

                    const copy = response.clone();

                    caches.open(CACHE_NAME).then(cache => {
                        cache.put(event.request, copy);
                    });

                }

                return response;

            });

        })

    );

});
