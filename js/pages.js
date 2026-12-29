// This script handles the page and url management of the site

const BIO = document.querySelector(".bio");
const MUSIC = document.querySelector(".music");
const GAMES = document.querySelector(".games");
const PAGES = [BIO, MUSIC, GAMES];

const BIO_BUTTON = document.getElementById("bio-button")
const MUSIC_BUTTON = document.getElementById("music-button")
const GAMES_BUTTON = document.getElementById("games-button")

const LANDING_PAGE = PAGES[0];
let currentPage = LANDING_PAGE;


function updatePage(activePage, button) {
    if (!PAGES.includes(activePage)) {
        return;
    }

    console.log(activePage)
    console.log(button)

    // Selected button will turn pink
    button.style.color = "#e1cece";
    activePage.classList.remove("hidden");

    const inactivePages = PAGES.filter(page => page !== activePage);
    inactivePages.forEach((page) => {
        // Match the buttons to turn green
        switch (page) {
            case BIO:
                BIO_BUTTON.style.color = "#8ec6a0";
                break;
            case MUSIC:
                MUSIC_BUTTON.style.color = "#8ec6a0";
                break;
            case GAMES:
                GAMES_BUTTON.style.color = "#8ec6a0";
                break;
        }
        page.classList.add("hidden");
    })
}


// Listeners
window.addEventListener("load", () => {
    updatePage(LANDING_PAGE, BIO_BUTTON)
});

BIO_BUTTON.addEventListener("click", () => {
    updatePage(BIO, BIO_BUTTON)
})

MUSIC_BUTTON.addEventListener("click", () => {
    updatePage(MUSIC, MUSIC_BUTTON)
})

GAMES_BUTTON.addEventListener("click", () => {
    updatePage(GAMES, GAMES_BUTTON)
})





