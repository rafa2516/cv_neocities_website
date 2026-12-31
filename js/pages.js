// This script handles the page and url management of the site


// -- VARIABLES -- //
const BIO = document.querySelector(".bio");
const MUSIC = document.querySelector(".music");
const GAMES = document.querySelector(".games");
const FLOWER = document.querySelector(".flower");
const PAGES = [BIO, MUSIC, GAMES, FLOWER];
let currentPage = BIO

const BIO_BUTTON = document.getElementById("bio-button")
const MUSIC_BUTTON = document.getElementById("music-button")
const GAMES_BUTTON = document.getElementById("games-button")
const FLOWER_BUTTON = document.getElementById("flower-button")

const LANDING_PAGE = BIO;

const PAGE_MAP = {
    "#/bio": { page: BIO, button: BIO_BUTTON },
    "#/music": { page: MUSIC, button: MUSIC_BUTTON },
    "#/games": { page: GAMES, button: GAMES_BUTTON },
    "#/flower": { page: FLOWER, button: FLOWER_BUTTON }
};


function updatePage(path, updateUrl = true) {
    const selected = PAGE_MAP[path];

    if (!selected) return;

    PAGES.forEach(page => {
        page.classList.add("hidden");
    });

    Object.values(PAGE_MAP).forEach(({button}) => {
        button.style.color = "#8ec6a0";
    });

    selected.page.classList.remove("hidden");
    selected.button.style.color = "#e1cece";

    currentPage = selected.page;

    if (updateUrl) {
        window.location.hash = path;
    }
}


function handleRoute() {
    const path = window.location.hash || "#/bio";

    if (PAGE_MAP[path]) {
        updatePage(path, false);
    } else {
        updatePage("#/bio", true);
    }
}


// -- Listeners -- //
Object.entries(PAGE_MAP).forEach(([path, { button }]) => {
    button.addEventListener("click", () => {
        updatePage(path);
    });
});

// Initial page load
document.addEventListener("DOMContentLoaded", () => {
    updatePage("#/music", true);
    handleRoute();
})

// User presses back/forward on broswer
window.addEventListener("hashchange", handleRoute);






