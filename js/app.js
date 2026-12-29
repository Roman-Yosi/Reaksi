// =====================================
// BAGIKAN VIDEO - PANEL REAKSI
// =====================================

function closeSharePanel() {
    const overlay = document.getElementById("reaksiShareOverlay");

    if (overlay) {
        overlay.classList.remove("show");
    }
}

function addShareOption(container, label, icon, extraClass, callback) {
    const button = document.createElement("button");

    button.type = "button";
    button.className = "share-option";

    const iconElement = document.createElement("span");
    iconElement.className = "share-icon " + (extraClass || "");
    iconElement.textContent = icon;

    const text = document.createElement("span");
    text.textContent = label;

    button.appendChild(iconElement);
    button.appendChild(text);

    button.addEventListener("click", callback);

    container.appendChild(button);
}

async function copyShareLink(link) {
    try {
        await navigator.clipboard.writeText(link);
        alert("Link video berhasil disalin!");
    } catch (error) {
        window.prompt("Salin link video berikut:", link);
    }
}

async function shareVideo(videoData) {

    const shareUrl = new URL(window.location.href);

    if (videoData && videoData.id) {
        shareUrl.hash = "video-" + videoData.id;
    }

    const videoLink = shareUrl.href;

    const title = videoData && videoData.title
        ? videoData.title
        : "Video REAKSI";

    let overlay = document.getElementById("reaksiShareOverlay");

    if (!overlay) {

        overlay = document.createElement("div");
        overlay.id = "reaksiShareOverlay";
        overlay.className = "share-overlay";

        const panel = document.createElement("div");
        panel.className = "share-panel";

        panel.innerHTML = `
            <div class="share-header">
                <h3>Bagikan ke</h3>
                <button type="button" class="share-close"
                    aria-label="Tutup">×</button>
            </div>

            <div class="share-grid" id="reaksiShareGrid"></div>

            <div class="share-divider"></div>

            <p class="share-section-title">Bagikan tautan video</p>

            <div class="share-grid" id="reaksiShareActions"></div>
        `;

        overlay.appendChild(panel);
        document.body.appendChild(overlay);

        overlay.addEventListener("click", function(event) {
            if (event.target === overlay) {
                closeSharePanel();
            }
        });

        panel.querySelector(".share-close").addEventListener(
            "click",
            closeSharePanel
        );

    }

    const grid = document.getElementById("reaksiShareGrid");
    const actions = document.getElementById("reaksiShareActions");

    grid.innerHTML = "";
    actions.innerHTML = "";

    addShareOption(grid, "WhatsApp", "W", "whatsapp", function() {
        window.open(
            "https://wa.me/?text=" +
            encodeURIComponent(title + " " + videoLink),
            "_blank"
        );
    });

    addShareOption(grid, "Facebook", "f", "facebook", function() {
        window.open(
            "https://www.facebook.com/sharer/sharer.php?u=" +
            encodeURIComponent(videoLink),
            "_blank"
        );
    });

    addShareOption(grid, "Telegram", "➤", "telegram", function() {
        window.open(
            "https://t.me/share/url?url=" +
            encodeURIComponent(videoLink) +
            "&text=" + encodeURIComponent(title),
            "_blank"
        );
    });

    addShareOption(grid, "X", "𝕏", "xbrand", function() {
        window.open(
            "https://twitter.com/intent/tweet?text=" +
            encodeURIComponent(title) +
            "&url=" + encodeURIComponent(videoLink),
            "_blank"
        );
    });

    addShareOption(grid, "Instagram", "◎", "instagram", async function() {
        await copyShareLink(videoLink);
        window.open("https://www.instagram.com/", "_blank");
    });

    addShareOption(actions, "Salin tautan", "🔗", "", function() {
        copyShareLink(videoLink);
    });

    addShareOption(actions, "Unduh video", "↓", "", function() {

        if (videoData && videoData.videoUrl) {

            const link = document.createElement("a");

            link.href = videoData.videoUrl;
            link.download = "reaksi-video.mp4";
            link.target = "_blank";
            link.rel = "noopener";

            document.body.appendChild(link);
            link.click();
            link.remove();

        } else {
            alert("Alamat video tidak tersedia.");
        }

    });

    addShareOption(actions, "Lainnya", "•••", "", async function() {

        if (navigator.share) {

            try {
                await navigator.share({
                    title: title,
                    text: "Lihat video menarik di REAKSI!",
                    url: videoLink
                });
            } catch (error) {
                if (error.name !== "AbortError") {
                    console.error("Gagal membagikan:", error);
                }
            }

        } else {
            copyShareLink(videoLink);
        }

    });

    overlay.classList.add("show");
}


// =====================================
// TUTUP PANEL DENGAN TOMBOL ESC
// =====================================

document.addEventListener("keydown", function(event) {

    if (event.key === "Escape") {
        closeSharePanel();
    }

});
