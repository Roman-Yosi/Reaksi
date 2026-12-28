// =====================================
// REAKSI - MAIN JAVASCRIPT
// =====================================

// LIKE VIDEO
function likeVideo(button) {
    const count = button.querySelector("small");
    if (!count) return;

    const liked = button.classList.toggle("liked");
    let number = parseInt(count.textContent) || 0;

    count.textContent = liked
        ? number + 1
        : Math.max(0, number - 1);
}

// KOMENTAR
function showComment() {
    alert("Fitur komentar REAKSI akan segera hadir.");
}

// BAGIKAN VIDEO
async function shareVideo() {
    const data = {
        title: "REAKSI",
        text: "Lihat video menarik di REAKSI!",
        url: window.location.href
    };

    try {
        if (navigator.share) {
            await navigator.share(data);
        } else if (navigator.clipboard) {
            await navigator.clipboard.writeText(data.url);
            alert("Link berhasil disalin!");
        } else {
            alert(data.url);
        }
    } catch (error) {
        console.log("Berbagi dibatalkan:", error);
    }
}

// KONEKSI FIREBASE
function checkFirebase() {
    if (!window.db || !window.auth) {
        console.error("Firebase belum terhubung.");
        return;
    }

    console.log("Firebase REAKSI berhasil terhubung.");

    window.auth.onAuthStateChanged(user => {
        if (user) {
            console.log("Pengguna login:", user.uid);
        } else {
            console.log("Pengguna belum login.");
        }
    });
}

// MEMBACA DATA VIDEO FIRESTORE
// Pemuatan dan penampilan video ditangani oleh index.html.
// Fungsi ini hanya untuk pemeriksaan koneksi.
async function loadVideos() {
    if (!window.db) {
        console.warn("Firestore belum tersedia.");
        return;
    }

    try {
        const snapshot = await window.db
            .collection("videos")
            .where("status", "==", "published")
            .limit(20)
            .get();

        console.log(
            "Jumlah video publik di REAKSI:",
            snapshot.size
        );

    } catch (error) {
        console.error(
            "Gagal membaca data video:",
            error
        );
    }
}

// VIDEO OTOMATIS DIPUTAR
// Tidak membuat observer kedua.
// index.html sudah menangani autoplay video feed.
function setupVideos() {
    console.log(
        "Sistem pemutaran video dikelola oleh halaman."
    );
}

// SERVICE WORKER
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .then(() => {
                console.log("Service Worker REAKSI aktif.");
            })
            .catch(error => {
                console.log("Service Worker:", error);
            });
    });
}

// JALANKAN
document.addEventListener("DOMContentLoaded", () => {

    checkFirebase();

    // Pemeriksaan Firestore hanya di Beranda
    if (document.getElementById("videoFeed")) {
        loadVideos();
    }

    setupVideos();

});

// FUNGSI GLOBAL
window.likeVideo = likeVideo;
window.showComment = showComment;
window.shareVideo = shareVideo;
