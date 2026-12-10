const knap = document.getElementById("bmo-knap");
const svarBoks = document.getElementById("svar-boks");

knap.addEventListener("click", function () {
    if (svarBoks.classList.contains("skjult")) {
        svarBoks.classList.remove("skjult");
    } else {
        svarBoks.classList.add("skjult");
    }
});