// script.js runs on every page (Django version of site/js/script.js).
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

// ---------- Login modal (module 3, day 15; Django version, module 6 lesson 5) ----------
// In the Django site the modal HTML is in layout.html and its form posts to Django's login view,
// so this script only opens and closes it. When someone is logged in, there is no modal.
const loginLink = document.getElementById("loginLink");
const overlay = document.getElementById("loginModal");

if (loginLink && overlay) {
    const openModal = () => {
        overlay.classList.add("show");
        document.getElementById("loginEmail").focus();
    };
    const closeModal = () => overlay.classList.remove("show");

    loginLink.addEventListener("click", (event) => {
        event.preventDefault(); // open the modal instead of going to the login page
        openModal();
    });
    overlay.querySelector(".modalClose").addEventListener("click", closeModal);
    overlay.addEventListener("click", (event) => {
        if (event.target === overlay) {
            closeModal();
        }
    });
    document.addEventListener("keydown", (event) => {
        if (event.key === "Escape") {
            closeModal();
        }
    });
}
