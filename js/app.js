// =====================================
// REAKSI - MAIN JAVASCRIPT
// =====================================


// =====================================
// FIREBASE CONNECTION
// =====================================

function getFirebaseServices() {

    if (typeof firebase === "undefined" || !firebase.apps.length) {
        console.error("Firebase belum diinisialisasi.");
        return null;
    }

    try {

        // Gunakan koneksi yang sudah tersedia.
        window.db = window.db || firebase.firestore();
        window.auth = window.auth || firebase.auth();

        return {
            db: window.db,
            auth: window.auth
        };

    } catch (error) {

        console.error("Gagal mengakses Firebase:", error);
        return null;

    }

}


// =====================================
// LIKE VIDEO
// =====================================

function likeVideo(button) {

    if (!button) return;

    const count = button.querySelector("small");

    if (!count) return;

    const liked = button.classList.toggle("liked");

    let number = parseInt(count.textContent) || 0;

    count.textContent = liked
        ? number + 1
        : Math.max(0, number - 1);

}


// =====================================
// KOMENTAR VIDEO
// =====================================

function showComment() {

    alert("Fitur komentar REAKSI akan segera hadir.");

}


// =====================================
// BAGIKAN VIDEO
// =====================================

async function shareVideo(videoData) {

    const shareUrl = new URL(window.location.href);

    if (videoData && videoData.id) {
        shareUrl.hash = "video-" + videoData.id;
    }

    const data = {

        title: videoData && videoData.title
            ? videoData.title
            : "REAKSI",

        text: "Lihat video menarik di REAKSI!",

        url: shareUrl.href

    };

    try {

        if (navigator.share) {

            await navigator.share(data);

        } else if (navigator.clipboard) {

            await navigator.clipboard.writeText(data.url);

            alert("Link video berhasil disalin!");

        } else {

            window.prompt("Salin link video:", data.url);

        }

    } catch (error) {

        if (error.name !== "AbortError") {
            console.error("Gagal membagikan video:", error);
        }

    }

}


// =====================================
// PEMERIKSAAN FIREBASE
// =====================================

function checkFirebase() {

    const services = getFirebaseServices();

    if (!services) {
        return false;
    }

    console.log("Firebase REAKSI berhasil terhubung.");

    // Jangan memasang listener berulang kali.
    if (window.reaksiAuthListenerStarted) {
        return true;
    }

    window.reaksiAuthListenerStarted = true;

    services.auth.onAuthStateChanged(function(user) {

        if (user) {

            console.log(
                "Pengguna REAKSI masuk:",
                user.uid
            );

        } else {

            console.log("Pengguna belum login.");

        }

    });

    return true;

}


// =====================================
// PEMERIKSAAN FIRESTORE
// =====================================

// Feed video sudah dimuat oleh index.html.
// Fungsi ini hanya memeriksa koneksi Firestore,
// bukan membuat daftar video kedua.

async function loadVideos() {

    const services = getFirebaseServices();

    if (!services) {
        console.warn("Firestore belum tersedia.");
        return;
    }

    try {

        const snapshot = await services.db
            .collection("videos")
            .where("status", "==", "published")
            .limit(20)
            .get();

        console.log(
            "Jumlah video publik REAKSI:",
            snapshot.size
        );

    } catch (error) {

        console.error(
            "Pemeriksaan Firestore gagal:",
            error
        );

    }

}


// =====================================
// SISTEM VIDEO
// =====================================

// Autoplay dan feed dikelola oleh index.html.
// Tidak membuat IntersectionObserver kedua.

function setupVideos() {

    console.log(
        "Sistem video REAKSI siap."
    );

}


// =====================================
// SERVICE WORKER
// =====================================

if ("serviceWorker" in navigator) {

    window.addEventListener("load", function() {

        navigator.serviceWorker.register("./sw.js")

            .then(function(registration) {

                console.log(
                    "Service Worker REAKSI aktif:",
                    registration.scope
                );

            })

            .catch(function(error) {

                console.error(
                    "Service Worker gagal:",
                    error
                );

            });

    });

}


// =====================================
// INISIALISASI
// =====================================

document.addEventListener("DOMContentLoaded", function() {

    checkFirebase();

    // Pemeriksaan tambahan hanya pada halaman Beranda.
    // Tidak menggandakan tampilan feed.

    if (document.getElementById("videoFeed")) {
        loadVideos();
    }

    setupVideos();

});


// =====================================
// FUNGSI GLOBAL
// =====================================

window.likeVideo = likeVideo;
window.showComment = showComment;
window.shareVideo = shareVideo;
window.checkFirebase = checkFirebase;
window.loadVideos = loadVideos;
window.setupVideos = setupVideos;
