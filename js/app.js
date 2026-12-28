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
async function loadVideos() {
    if (!window.db) return;

    try {
        const snapshot = await window.db
            .collection("videos")
            .orderBy("createdAt", "desc")
            .limit(20)
            .get();

        console.log("Jumlah dokumen video:", snapshot.size);

        const status = document.getElementById("feedStatus");

        if (status) {
            status.textContent = snapshot.empty
                ? "Belum ada video dari pengguna."
                : "Data video berhasil dibaca dari Firebase.";
        }

    } catch (error) {
        console.error("Gagal membaca video:", error);

        const status = document.getElementById("feedStatus");
        if (status) {
            status.textContent = "Belum dapat memuat data video.";
        }
    }
}

// VIDEO OTOMATIS DIPUTAR
function setupVideos() {
    const videos = document.querySelectorAll(".video-player");

    if (!("IntersectionObserver" in window)) return;

    const observer = new IntersectionObserver(entries => {
        entries.forEach(entry => {
            const video = entry.target;

            if (entry.isIntersecting && entry.intersectionRatio >= 0.7) {
                video.play().catch(() => {});
            } else {
                video.pause();
            }
        });
    }, {
        threshold: [0.7]
    });

    videos.forEach(video => observer.observe(video));
}

// SERVICE WORKER
if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("./sw.js")
            .catch(error => console.log("SW:", error));
    });
}

// JALANKAN
document.addEventListener("DOMContentLoaded", () => {
    checkFirebase();
    loadVideos();
    setupVideos();
});
