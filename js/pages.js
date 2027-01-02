// DESC:
// This script handles the page and url management of the site. It also handles the tracklist for non looping playback.

// ---------------- //
// -- VARIABLES -- //
// --------------- //

// Getting the pages
const BIO = document.querySelector(".bio");
const MUSIC = document.querySelector(".music");
const GAMES = document.querySelector(".games");
const FLOWER = document.querySelector(".flower");
const PAGES = [BIO, MUSIC, GAMES, FLOWER];

// Getting the page buttons
const BIO_BUTTON = document.getElementById("bio-button")
const MUSIC_BUTTON = document.getElementById("music-button")
const GAMES_BUTTON = document.getElementById("games-button")
const FLOWER_BUTTON = document.getElementById("flower-button")

const PAGE_MAP = {
    "#/bio": { page: BIO, button: BIO_BUTTON, playing: false },
    "#/music": { page: MUSIC, button: MUSIC_BUTTON, playing: false },
    "#/games": { page: GAMES, button: GAMES_BUTTON, playing: false },
    "#/flower": { page: FLOWER, button: FLOWER_BUTTON, playing: false },
};

// Landing page defaults to bio
const LANDING_PAGE = '#/bio';
let currentPage = LANDING_PAGE;

// Tracklist variables
let currentTracklist = [];
let cachedTrackList = [];

// ---------------- //
// -- FUNCTIONS -- //
// --------------- //
// #region Page Functions 

// Route to a page if valid, else route to bio
function handleRoute() {
    const path = window.location.hash || "#/bio";

    // If the path exists in the pages map, update the page to the path, default to bio if not
    if (PAGE_MAP[path]) {
        updatePage(path, false);
    } else {
        updatePage("#/bio", true);
    }
}

// Change to a page, path is a hash url, ex: #/bio
function updatePage(path, updateUrl = true) {
    // Get the page object
    const selected = PAGE_MAP[path];

    if (!selected) return;

    Object.values(PAGE_MAP).forEach(({page}) => {
        page.classList.add("hidden");
    })

    Object.values(PAGE_MAP).forEach(({button}) => {
        button.style.color = "#8ec6a0";
    });

    selected.page.classList.remove("hidden");
    selected.button.style.color = "#e1cece";

    // Get the current page (aka div)
    currentPage = selected.page;
    updateCurrentTracklist(currentPage);
    

    if (updateUrl) {
        window.location.hash = path;
    }
}

function updateCurrentTracklist(page) {
    const players = currentPage.querySelectorAll('[data-song');
    currentTracklist = [];
    players.forEach((player) => {
        currentTracklist.push(player.dataset.song);
    });

    // DEBUG:
    console.log("Current Tracklist:", currentTracklist);
    console.log("Cached Tracklist", cachedTrackList);
}

// #endregion


// --------------- //
// -- LISTENERS -- //
// -------------- //

Object.entries(PAGE_MAP).forEach(([path, { button }]) => {
    button.addEventListener("click", () => {
        updatePage(path);
    });
});

// Initial page load
document.addEventListener("DOMContentLoaded", () => {
    if (isJamMode) {
        updatePage("#/flower", true);
    } else {
        updatePage(LANDING_PAGE, true);
    }
    handleRoute();
});

// User presses back/forward on broswer
window.addEventListener("hashchange", handleRoute);