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

// VIDEO OTOMATIS DIPUTAR
function setupVideos() {
    const videos = document.querySelectorAll(".video-player");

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
    setupVideos();
});
