document.getElementById("loginForm").addEventListener("submit", async (e) => {
    e.preventDefault();

    // Сброс ошибок
    document
        .querySelectorAll(".error-message")
        .forEach((el) => (el.textContent = ""));
    document.getElementById("nonFieldErrors").style.display = "none";
    document.getElementById("message").textContent = "";

    const username = document.getElementById("id_username").value;
    const password = document.getElementById("id_password").value;

    const res = await fetch("/api/auth/login/", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ username, password }),
    });

    const data = await res.json();

    if (res.ok && data.token) {
        localStorage.setItem("auth_token", data.token);
        localStorage.setItem("username", data.username);
        document.getElementById("message").textContent =
            `Добро пожаловать, ${data.username}!`;
        document.getElementById("message").style.color = "green";
        setTimeout(() => (window.location.href = "/"), 1500);
    } else {
        // Обработка ошибок
        if (data.error === "Invalid username or password") {
            document.getElementById("nonFieldErrors").textContent =
                "Неверный логин или пароль";
            document.getElementById("nonFieldErrors").style.display = "block";
        } else if (data.error) {
            document.getElementById("nonFieldErrors").textContent = data.error;
            document.getElementById("nonFieldErrors").style.display = "block";
        }
    }
});
