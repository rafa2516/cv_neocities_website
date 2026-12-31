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
            anchorText.style.color = isDarkMode ? "#8ec6a0" : "#43c6ca"; 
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

        anchorText.style.color = isDarkMode ? "#8ec6a0" : "#43c6ca"; 
    }
});


// Loop through all song sections and check if there a youtube/sc data to insert the youtube/sc link
const youtubeDict = {
    gardens_of_babylon: "https://youtu.be/QuEJeABd4L4",
    speed_limit: "https://youtu.be/aS2n0q43PwY",
    sunset_valley: "https://youtu.be/xeEXalSey7s",
    guessing_game: "https://youtu.be/F53q8fNqGOk",
    persona: "https://youtu.be/RveanZMbuwk",
}

const soundcloudDict = {
    // TODO
}

const itchDict = {
    // TODO
}

// Returns an object of platform and urls
function findYoutubeUrl(trackTitle) {
    trackTitle = trackTitle.trimEnd();
    trackTitle = trackTitle.toLowerCase();
    // Replaces all white space with dashes
    trackTitle = trackTitle.replace(/\s+/g, "_");
    // Removes all special chars, includes dashes
    trackTitle = trackTitle.replace(/[^a-zA-Z0-9\_]/g, "");
    
    let result = "";

    for (const [key, value] of Object.entries(youtubeDict)) {
        if (trackTitle === key) {
            result = value;
        }
    }
    return result;
}

TRACK_TITLE.forEach((title) => {
    let anchor = title.querySelector("a");
    if (anchor.hasAttribute("data-youtube")) {
        const YOUTUBE_ICON = createYoutubeIcon()
        title.append(YOUTUBE_ICON);
        YOUTUBE_ICON.href = findYoutubeUrl(anchor.text);
    }
})

// Creates the black youtube icon
function createYoutubeIcon() {
    const ANCHOR_WRAPPER = document.createElement("a");
    const YOUTUBE_ICON = document.createElement("img");
    
    YOUTUBE_ICON.className = "youtube-icon-black";
    YOUTUBE_ICON.src = "./assets/art/icons/youtube_pixel_black.png";
    YOUTUBE_ICON.alt = "";

    ANCHOR_WRAPPER.appendChild(YOUTUBE_ICON)

    return ANCHOR_WRAPPER
}


// Revert to the play button when a page show event is triggered
window.addEventListener("pageshow", () => {
    MUSIC_PLAY_BUTTON.forEach((button) => {
        button.setAttribute("src", PLAY_SRC)
    })
});


