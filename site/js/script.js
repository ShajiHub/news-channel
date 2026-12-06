// Runs on every page: puts the current year in the footer.
const cYear = document.getElementById("currentYear");
const curYear = new Date(); // date object

if (cYear) {
    cYear.textContent = curYear.getFullYear();
}
