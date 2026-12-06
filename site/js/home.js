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

// ---------- News cards from an array (module 3, day 14: arrays, loops, the DOM) ----------
const cardRow = document.getElementById("newsCards");

for (const story of stories) {
    const col = document.createElement("div");
    col.className = "col-12 col-sm-6 col-lg-3";
    col.innerHTML = `
        <div class="card h-100 newsCard">
            <img src="${story.image}" class="card-img-top" alt="${story.category} news photo">
            <div class="card-body">
                <h5 class="card-title">${story.category.toUpperCase()}</h5>
                <p class="card-text fw-bold">${story.title}</p>
                <p class="card-text">${story.summary}</p>
                <a href="#" class="btn btn-dark btn-sm">Read more</a>
            </div>
        </div>`;
    cardRow.appendChild(col);
}
