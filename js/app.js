function likeVideo(button) {
    const count = button.querySelector("small");
    let liked = button.classList.toggle("liked");

    let number = parseInt(count.textContent) || 0;
    count.textContent = liked ? number + 1 : Math.max(0, number - 1);
}

function showComment() {
    alert("Fitur komentar akan segera hadir di REAKSI.");
}

async function shareVideo() {
    const data = {
        title: "REAKSI",
        text: "Lihat video di REAKSI!",
        url: window.location.href
    };

    if (navigator.share) {
        try {
            await navigator.share(data);
        } catch (error) {}
    } else if (navigator.clipboard) {
        await navigator.clipboard.writeText(data.url);
        alert("Link berhasil disalin!");
    } else {
        alert(data.url);
    }
}

if ("serviceWorker" in navigator) {
    window.addEventListener("load", () => {
        navigator.serviceWorker.register("sw.js")
        .catch(error => console.log("SW:", error));
    });
}
