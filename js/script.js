const boutonTheme = document.querySelector("#bouton-theme");
let themeClair = false;

function changerTheme() {
    document.body.classList.toggle("theme-clair");

    if (themeClair === false) {
        themeClair = true;
        boutonTheme.textContent = "Theme sombre";
    } else {
        themeClair = false;
        boutonTheme.textContent = "Theme clair";
    }
}

boutonTheme.addEventListener("click", changerTheme);