// web/js/like_skript.js
document.addEventListener("DOMContentLoaded", function () {
    const likeBtn = document.getElementById("like-btn");
    const dislikeBtn = document.getElementById("dislike-btn");
    const likesCount = document.getElementById("likes-count");
    const dislikesCount = document.getElementById("dislikes-count");
    const userVote = document.getElementById("user-vote");

    if (!likesCount && !dislikesCount && !userVote) return;

    const token = localStorage.getItem("auth_token");
    // Определяем page из URL: /kotiki/ → "kotiki"
    const PAGE = window.location.pathname.split("/")[1] || "index";

    function animateUpdate(element) {
        if (!element) return;
        element.classList.add("count-updated");
        setTimeout(() => element.classList.remove("count-updated"), 500);
    }

    function updateCounts(data) {
        if (likesCount) {
            likesCount.textContent = data.likes;
            animateUpdate(likesCount);
        }
        if (dislikesCount) {
            dislikesCount.textContent = data.dislikes;
            animateUpdate(dislikesCount);
        }
    }

    async function initUserVote() {
        if (!token) return;
        try {
            const res = await fetch(`/api/likes/user-vote/?page=${PAGE}`, {
                headers: { Authorization: "Token " + token },
            });
            if (res.ok) {
                const data = await res.json();
                if (data.user_voted) {
                    userVote.textContent = data.is_like
                        ? "лайк 👍"
                        : "дизлайк 👎";
                    if (likeBtn)
                        likeBtn.style.opacity = data.is_like ? "1" : "0.6";
                    if (dislikeBtn)
                        dislikeBtn.style.opacity = data.is_like ? "0.6" : "1";
                } else {
                    userVote.textContent = "—";
                    if (likeBtn) likeBtn.style.opacity = "1";
                    if (dislikeBtn) dislikeBtn.style.opacity = "1";
                }
            }
        } catch (e) {
            console.error("Ошибка при загрузке голоса:", e);
        }
    }

    async function sendLike(action) {
        if (!token) {
            alert("Войдите, чтобы голосовать");
            window.location.href = "/Login/";
            return;
        }
        try {
            const res = await fetch("/api/likes/toggle/", {
                method: "POST",
                headers: {
                    "Content-Type": "application/json",
                    Authorization: "Token " + token,
                },
                body: JSON.stringify({ page: PAGE, action }),
            });
            if (res.ok) {
                const data = await res.json();
                updateCounts(data);
                userVote.textContent =
                    action === "like" ? "лайк 👍" : "дизлайк 👎";
                if (likeBtn)
                    likeBtn.style.opacity = action === "like" ? "1" : "0.6";
                if (dislikeBtn)
                    dislikeBtn.style.opacity =
                        action === "dislike" ? "1" : "0.6";
            }
        } catch (e) {
            console.error("Ошибка отправки лайка:", e);
        }
    }

    async function pollCounts() {
        try {
            const res = await fetch(`/api/likes/stats/?page=${PAGE}`);
            if (res.ok) {
                const data = await res.json();
                updateCounts(data);
            }
        } catch (e) {
            console.error("Ошибка загрузки счётчиков:", e);
        }
    }

    if (likeBtn) likeBtn.addEventListener("click", () => sendLike("like"));
    if (dislikeBtn)
        dislikeBtn.addEventListener("click", () => sendLike("dislike"));

    pollCounts();
    initUserVote();
    setInterval(pollCounts, 5000);
});
