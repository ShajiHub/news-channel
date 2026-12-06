// script.js runs on every page.
// It sets the footer year, remembers the light or dark theme, and opens the login modal.

// ---------- Footer year (module 3, day 12) ----------
const cYear = document.getElementById("currentYear");
const curYear = new Date(); // date object

if (cYear) {
    cYear.textContent = curYear.getFullYear();
}

// ---------- Light / dark theme with localStorage (module 3, day 14) ----------
const themeButton = document.getElementById("themeToggle");

function applyTheme(theme) {
    const isDark = theme === "dark";
    document.body.classList.toggle("dark-theme", isDark);
    if (themeButton) {
        themeButton.innerHTML = isDark ? '<i class="bi bi-sun-fill"></i>' : '<i class="bi bi-moon-fill"></i>';
        themeButton.setAttribute("aria-label", isDark ? "Switch to light theme" : "Switch to dark theme");
    }
}

// use the theme saved last time, or light if there is none
applyTheme(localStorage.getItem("nbTheme") || "light");

if (themeButton) {
    themeButton.addEventListener("click", () => {
        const newTheme = document.body.classList.contains("dark-theme") ? "light" : "dark";
        localStorage.setItem("nbTheme", newTheme);
        applyTheme(newTheme);
    });
}

// ---------- Login modal (module 3, day 15) ----------
// The modal is built with JavaScript, so every page gets it without copying the HTML.
const loginLink = document.getElementById("loginLink");

if (loginLink) {
    const overlay = document.createElement("div");
    overlay.id = "loginModal";
    overlay.className = "modalOverlay";
    overlay.innerHTML = `
        <div class="modalBox" role="dialog" aria-modal="true" aria-labelledby="loginTitle">
            <button type="button" class="modalClose" aria-label="Close">&times;</button>
            <h2 id="loginTitle" class="stitle text-center mb-3">LOGIN</h2>
            <form id="loginForm" novalidate>
                <label for="loginEmail">Email</label>
                <input type="email" id="loginEmail" class="form-control mb-3">
                <label for="loginPwd">Password</label>
                <input type="password" id="loginPwd" class="form-control mb-3">
                <button type="submit" class="btn btn-dark w-100">Login</button>
                <p id="loginMsg" class="loginMsg mt-3 mb-0" aria-live="polite"></p>
            </form>
            <p class="mt-3 mb-0 small">No account yet? <a href="signup.html">Sign up</a></p>
        </div>`;
    document.body.appendChild(overlay);

    const openModal = () => {
        overlay.classList.add("show");
        document.getElementById("loginEmail").focus();
    };
    const closeModal = () => overlay.classList.remove("show");

    loginLink.addEventListener("click", (event) => {
        event.preventDefault(); // stop the link from jumping to the top of the page
        openModal();
    });
    overlay.querySelector(".modalClose").addEventListener("click", closeModal);

    // clicking the dark area outside the box closes it
    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
            closeModal();
        }
    });

    // so does the Escape key
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
        }
    });

    document.getElementById("loginForm").addEventListener("submit", (event) => {
        event.preventDefault();
        const email = document.getElementById("loginEmail").value.trim();
        const pwd = document.getElementById("loginPwd").value;
        const msg = document.getElementById("loginMsg");

        if (email === "" || pwd === "") {
            msg.textContent = "Please enter your email and password.";
            msg.className = "loginMsg mt-3 mb-0 text-danger";
        } else {
            // There is no server yet. In module 6 Django checks the account.
            msg.textContent = `Welcome back, ${email}!`;
            msg.className = "loginMsg mt-3 mb-0 text-success";
        }
    });
}
