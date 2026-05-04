// web/js/registration.js
document
    .getElementById("registrationForm")
    .addEventListener("submit", async (e) => {
        e.preventDefault();

        // Сброс ошибок
        document
            .querySelectorAll(".error-message")
            .forEach((el) => (el.textContent = ""));
        document.getElementById("nonFieldErrors").style.display = "none";
        document.getElementById("message").textContent = "";

        const username = document.getElementById("id_username").value;
        const email = document.getElementById("id_email").value || "";
        const password1 = document.getElementById("id_password1").value;
        const password2 = document.getElementById("id_password2").value;

        let isValid = true;

        // Клиентская валидация
        if (username.length < 3) {
            document.getElementById("usernameError").textContent =
                "Логин должен быть не менее 3 символов";
            isValid = false;
        }
        if (email && !/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(email)) {
            document.getElementById("emailError").textContent =
                "Введите корректный email.";
            isValid = false;
        }
        if (
            password1.length < 6 ||
            password1.length > 20 ||
            password1 !== password2
        ) {
            document.getElementById("password1Error").textContent =
                "Пароли не совпадают или не соответствуют требованиям";
            isValid = false;
        }

        if (!isValid) return;

        // Отправка на API
        const res = await fetch("/api/auth/register/", {
            method: "POST",
            headers: { "Content-Type": "application/json" },
            body: JSON.stringify({ username, password: password1 }),
        });

        const data = await res.json();

        if (res.ok && data.token) {
            localStorage.setItem("auth_token", data.token);
            localStorage.setItem("username", data.username);
            document.getElementById("message").textContent =
                `Аккаунт создан для ${data.username}!`;
            setTimeout(() => (window.location.href = "/"), 1500);
        } else {
            if (data.error === "User already exists") {
                document.getElementById("nonFieldErrors").textContent =
                    "Пользователь с таким логином уже существует";
                document.getElementById("nonFieldErrors").style.display =
                    "block";
            } else if (data.error) {
                document.getElementById("nonFieldErrors").textContent =
                    data.error;
                document.getElementById("nonFieldErrors").style.display =
                    "block";
            }
        }
    });
