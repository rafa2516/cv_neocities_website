// This script controls the music section of the content left div!


// Arrow Down collapses description and player
ARROW_DOWN.forEach((arrow) => {
    arrow.addEventListener('click', (event) => {
        let trackTitle = event.target.parentElement;
        let contentBody = trackTitle.parentElement;

        // The 2 elements we want to remove!
        let description = contentBody.querySelector('p');
        let musicPlayer = contentBody.querySelector('div');
        
        if (description.style.display == "none" && musicPlayer.style.display == "none" ) {
            description.style.display = "";
            musicPlayer.style.display = "";
        } else {
            description.style.display = "none";
            musicPlayer.style.display = "none";
        }
    });
});

// Arrow Down flips when clicked
ARROW_DOWN.forEach((button) => {
    button.addEventListener('click', (event) => {
        event.currentTarget.classList.toggle("flipped");
    });
});


MUSIC_PLAY_BUTTON.forEach((button) => {
    button.src = "./assets/art/play.png"
});


// Controls play and pause visual states
const PLAY_SRC = "./assets/art/play.png";
const PAUSE_SRC = "./assets/art/pause.png";

MUSIC_PLAY_BUTTON.forEach((button) => {
    button.addEventListener("click", () => {
        const shouldPlay = button.getAttribute("src") === PLAY_SRC;
        

        // reset every button to show play.png
        MUSIC_PLAY_BUTTON.forEach((other) => {
            other.setAttribute("src", PLAY_SRC);
            let buttonContainer = other.parentElement;
            let bodyContainer = buttonContainer.parentElement;
            let heading = bodyContainer.querySelector("h2");
            let anchorText = heading.querySelector("a");
            anchorText.style.color = "#8ec6a0";
        });

        if (shouldPlay) {
            button.setAttribute("src", PAUSE_SRC);
            let buttonContainer = button.parentElement;
            let bodyContainer = buttonContainer.parentElement;
            let heading = bodyContainer.querySelector("h2");
            let anchorText = heading.querySelector("a");
            anchorText.style.color = "#e1cece";
        }
    });
});


// Check for when a song ends
window.addEventListener("songEnded", (event) => {
    const endedSongId = event.detail.songId;

    const button = document.querySelector(
        `.music-play-button[data-song="${endedSongId}"]`
    );

    if (button) {
        button.src = PLAY_SRC;
        let buttonContainer = button.parentElement;
        let bodyContainer = buttonContainer.parentElement;
        let heading = bodyContainer.querySelector("h2");
        let anchorText = heading.querySelector("a");

        anchorText.style.color = "#8ec6a0";
    }
});


// Loop through all song sections and check if there is an href attribute to insert the youtube/other link
TRACK_TITLE.forEach((title) => {
    let anchor = title.querySelector("a");
    if (anchor.hasAttribute("href")) {
        const YOUTUBE_ICON = document.createElement("img");

        // Fill in the element's metadata!
        YOUTUBE_ICON.className = "youtube-icon-black";
        YOUTUBE_ICON.src = "./assets/art/icons/youtube_pixel_black.png";
        YOUTUBE_ICON.alt = "";

        title.append(YOUTUBE_ICON);
    }
})


window.addEventListener("pageshow", () => {
    MUSIC_PLAY_BUTTON.forEach((button) => {
        button.setAttribute("src", PLAY_SRC)
    })
});


