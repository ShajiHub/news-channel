// home.js runs on the home page only.

// ---------- Greeting (module 3, day 13: if / else) ----------
function getGreeting(hour) {
    if (hour < 12) {
        return "Good morning";
    } else if (hour < 18) {
        return "Good afternoon";
    } else {
        return "Good evening";
    }
}

const now = new Date();
const today = now.toLocaleDateString("en-CA", { weekday: "long", month: "long", day: "numeric", year: "numeric" });
document.getElementById("greeting").textContent = `${getGreeting(now.getHours())}! Today is ${today}.`;

// In the Django site the news cards are built by the template from the database (module 5, lesson 3).
