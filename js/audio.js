// This script handles site-wide audio


// -- VARIABLES -- // 
const audioContext = new AudioContext();
const sfxPools = new Map();
const songs = new Map();

let currentSong = null;
let nextSong = null;
let progressAnimation = null;


// -------------- //
// -- BUS INIT -- //
// -------------- //

// Master Bus
const masterBus = audioContext.createGain();
masterBus.connect(audioContext.destination);

// Create 2 buses connected to master.
// Sfx
const sfxBus = audioContext.createGain();
sfxBus.connect(masterBus);

// Music
const musicBus = audioContext.createGain();
musicBus.connect(masterBus); 
musicBus.gain.value = musicVolume;


// --------------------- //
// -- EXTRA VARIABLES -- //
// --------------------- //

// Mixer buttons
const MIXER_BUTTON_MUSIC = document.getElementById("mixer-button--music");
const MIXER_BUTTON_SFX = document.getElementById("mixer-button--sfx");
// Mixer button sprites
const mixerButtonOn = "./assets/art/mixer_button_on.png";
const mixerButtonOff = "./assets/art/mixer_button_off.png";
// Song data
const CURRENT_SONG_TEXT = document.getElementById("current-song-text");

// --------------- //
// -- LISTENERS -- //
// --------------- //

// -- SFX LISTENERS -- //
// #region
// This is where icon hovers, icon clicks and other jazz are handled.

// SECTION 1 - HOVERS
// The top links icons
ICONS.forEach((icon) => {
    icon.addEventListener("mouseenter", () => {
        playSfx("hover");
    });
});

// The navigation heading texts
CONTENT_HEADING.forEach((heading) => {
    let text = heading.querySelector(':scope > a');
    text.addEventListener("mouseenter", () => {
        playSfx("hover");
    });
});


// SECTION 2 - CLICKS
// The mute buttons on the mixer
SLIDER_CONTAINER.forEach((sliderContainer) => {
    let mixerButton = sliderContainer.querySelector(':scope > img');
    mixerButton.addEventListener("click", () => {
        playSfx("click");
    });
});

// The closing arrows on #music for each song
ARROW_DOWN.forEach((arrow) => {
    arrow.addEventListener("click", () => {
        playSfx("click");
    });
});

// The navigation heading texts
CONTENT_HEADING.forEach((heading) => {
    let text = heading.querySelector(':scope > a');
    text.addEventListener("click", () => {
        playSfx("click")
    });
});

// NOTE: Muting functionalities are handled in both the sfx and music listeners.
// The sfx mute button
MIXER_BUTTON_SFX.addEventListener(("click"), () => {
    if (sfxBus.gain.value > 0.0) {
        muteSfx();
        MIXER_BUTTON_SFX.src = mixerButtonOff;
    } else {
        MIXER_BUTTON_SFX.src = mixerButtonOn;
        unmuteSfx();
    }
});

// The music mute button
MIXER_BUTTON_MUSIC.addEventListener(("click"), () => {
    if (musicBus.gain.value > 0.0) {
        muteMusic();
        MIXER_BUTTON_MUSIC.src = mixerButtonOff;
    } else {
        unmuteMusic();
        MIXER_BUTTON_MUSIC.src = mixerButtonOn;
    }
});

// The loop button
LOOP_BUTTON.addEventListener(("click"), () => {
    playSfx("click")
    isLoopEnabled = !isLoopEnabled;

    // NOTE: Looping functionality is also handled here.
    // Apply setting to every registered song
    songs.forEach((audio) => {
        audio.loop = isLoopEnabled;
    });

    // Visual states
    LOOP_BUTTON.src = isLoopEnabled
        ? "./assets/art/loop_on.png"
        : "./assets/art/loop_off.png";
});
// #endregion

// -- MUSIC LISTENERS -- // 
// #region
// SECTION 1 - Global listeners (e.g. document, window)

// Match the correct loop sprite on load
document.addEventListener("DOMContentLoaded", () => {
    songs.forEach((audio) => {
        audio.loop = isLoopEnabled;
    });
    LOOP_BUTTON.src = isLoopEnabled
        ? "./assets/art/loop_on.png"
        : "./assets/art/loop_off.png";
});

// Create a timer counter for each song player
document.querySelectorAll(".progress-wrapper").forEach(progressWrapper => {
    // NOTE: The timer counters should be inserted as the LAST CHILD of .music-time-arrow.
    const musicTimeArrowContainer = progressWrapper.querySelector(".music-time-arrow");
    createMusicTimeDisplay(musicTimeArrowContainer);
});

// Play a song on startup
document.addEventListener("userInteractionComplete", async () => {
    if (!isMusicOnStart) return;

    await audioContext.resume();

    const songId = "the-web"; // Change this

    const canvas = document.querySelector(`.music-play-button[data-song="${songId}"]`)?.parentElement.querySelector(".music-progress-canvas");

    if (!canvas) {
        console.error("Canvas not found for:", songId);
        return;
    }

    await toggleMusic(songId, canvas);

    updatePlayerVisual(songId)
});


// SECTION 2 - Music player controllers (e.g. play buttons, time skips)

// Play button
// Call toggleMusic on for a speciic song, passes the id of the song and the canvas.
MUSIC_PLAY_BUTTON.forEach((button) => {
    button.addEventListener("click", async (event) => {

        const playerContainer = button.parentElement;   
        const progressWrapper = playerContainer.querySelector("div");
        const canvas = progressWrapper.querySelector("canvas");

        const id = event.currentTarget.dataset.song;

        await toggleMusic(id, canvas);
    });
});


// Time controls
ARROW_LEFT.forEach((button) => {
    button.addEventListener("click", () => {
        // Checks if a song is playing
        if (currentSong === null) return;
        
        // Finds the music play button's container
        let arrowParent = button.parentElement;
        let progressWrapper = arrowParent.parentElement;
        let musicPlayerContainer = progressWrapper.parentElement;

        // Finds the music play button
        let musicPlayButton = musicPlayerContainer.querySelector(".music-play-button");

        // Checks if the currentSong id matches that of the player
        if ( musicPlayButton.dataset.song !== currentSong) return;

        // Finds the canvas (where the progress bar will be drawn)
        const canvas = musicPlayerContainer.querySelector("canvas");
        if (!canvas) return;

        // Finds the current song in the songs map
        const audio = songs.get(currentSong);
        if (!audio) return;

        // Subtracts 5 seconds from the current time. Clamps to 0 so nothing goes negative.
        audio.currentTime = Math.max(0, audio.currentTime - 5);

        // Calls refresh progress to redraw the progress bar based on the current new position
        refreshProgress(canvas);
    });
});

// NOTE: Read the comments for ARROW_LEFT, it is practically the same logic
ARROW_RIGHT.forEach((button) => {
    button.addEventListener("click", () => {
        if (currentSong === null) return;
        
        let arrowParent = button.parentElement;
        let progressWrapper = arrowParent.parentElement;
        let musicPlayerContainer = progressWrapper.parentElement;
        let musicPlayButton = musicPlayerContainer.querySelector(".music-play-button");

        if ( musicPlayButton.dataset.song !== currentSong) return;

        const canvas = musicPlayerContainer.querySelector("canvas");
        if (!canvas) return;

        const audio = songs.get(currentSong);
        if (!audio) return;
        
        // Adds 5 seconds from the current time. Clamps to duration so nothing goes past duration.
        audio.currentTime = Math.min(audio.duration, audio.currentTime + 5);

        refreshProgress(canvas);
    });
});

// SFX and MUSIC
// Callback for volume changes
const unsubscribe = subscribeToVolume(({ musicVolume, sfxVolume }) => {
    musicBus.gain.value = isMusicMuted ? 0 : musicVolume;
    sfxBus.gain.value = isSfxMuted ? 0 : sfxVolume;
});
// #endregion


// -------------------- //
// -- MAIN FUNCTIONS -- //
// -------------------- //

// #region Muting functions
function muteMusic() {
    isMusicMuted = true;
    musicBus.gain.value = 0;
}

function unmuteMusic() {
    isMusicMuted = false;
    musicBus.gain.value = musicVolume;
}

function muteSfx() {
    isSfxMuted = true;
    sfxBus.gain.value = 0;
}

function unmuteSfx() {
    isSfxMuted = false;
    sfxBus.gain.value = sfxVolume;
}
// #endregion

// #region Music functions
function registerSong(id, path) {
    // Registers each song once to the music bus
    const audio = new Audio(path);

    audio.loop = isLoopEnabled;

    const source = audioContext.createMediaElementSource(audio);
    source.connect(musicBus);

    songs.set(id, audio);

    audio.addEventListener("ended", () => {
        window.dispatchEvent(new CustomEvent("songEnded", {
            detail: {
                songId: id
            }
        }));
    });

    return new Promise((resolve) => {
        audio.addEventListener("loadedmetadata", () => {
            resolve(audio.duration);
        }, { once: true });
    });
}

async function registerSongWithDisplay(id, path) {
    const duration = await registerSong(id, path);

    const songButton = document.querySelector(
        `.music-play-button[data-song="${id}"]`
    );

    if (!songButton) return;

    const playerContainer = songButton.parentElement;
    const progressWrapper = playerContainer.querySelector(".progress-wrapper");

    if (!progressWrapper) return;

    const totalTime = progressWrapper.querySelector(".music-total-time");

    if (totalTime) {
        totalTime.textContent = formatTime(duration);
    }
}

async function toggleMusic(id, canvas) {
    const selectedSong = songs.get(id);

    if (!selectedSong) {
        console.warn(`Song "${id}" not registered!`);
        return;
    }

    // Get the time display from the canvas's parent wrapper
    const progressWrapper = canvas.closest(".progress-wrapper");
    const musicTimeArrowContainer = progressWrapper.querySelector(".music-time-arrow");

    const currentTime = musicTimeArrowContainer.querySelector(".music-current-time");
    const totalTime = musicTimeArrowContainer.querySelector(".music-total-time");

    await audioContext.resume();

    cancelAnimationFrame(progressAnimation);

    if (currentSong === id) {
        // Pausing
        if (!selectedSong.paused) {
            selectedSong.pause();
            refreshProgress(canvas);
            return;
         // Resuming
        } else {
            await selectedSong.play();
            updateProgress(canvas, currentTime, totalTime);
            updatePlayerVisual(id);

            return;
        }
    }

    // Reset previous song
    if (currentSong !== null) {
        const previousSong = songs.get(currentSong);
        previousSong.pause();
        previousSong.currentTime = 0;

        // Reset the songs displayed time
        const previousCanvas = document.querySelector(
            `.music-play-button[data-song="${currentSong}"]`
        )?.parentElement.querySelector(".progress-wrapper");

        if (previousCanvas) {
            previousCanvas.querySelector(".music-current-time").textContent = "0:00";
        }
    }

    // Clear every canvas except the one we're switching to
    document.querySelectorAll(".music-progress-canvas").forEach(otherCanvas => {
        if (otherCanvas !== canvas) {
            otherCanvas.getContext("2d").clearRect(
                0, 0, otherCanvas.width, otherCanvas.height
            );
        }
    });

    currentSong = id;

    // Only ever change cached to current when we play a song
    
    // If page has song change cache
    if (currentTracklist.includes(currentSong)) {
        cachedTrackList = currentTracklist;
    }

    const index = cachedTrackList.indexOf(currentSong);
    if (cachedTrackList[index + 1] !== undefined) {
        nextSong = cachedTrackList[index + 1];
    // WHEN YOU WANT TO IMPLEMENT TRACKLIST LOOPING CHANGE THIS LOGIC
    } else {
        nextSong = null;
    }

    // DEBUG: 
    // console.log("Current Song: ", currentSong);
    // console.log("Next Song: ", nextSong);
    // console.log("Current Cached Tracklist", cachedTrackList);
    
    updateMusicTitle(id);
    updateMarquee();

    // Start a different song
    try {
        await selectedSong.play();
        updateProgress(canvas, currentTime, totalTime);
        updatePlayerVisual(id);
    } catch (error) {
        console.error("Music playback failed:", error);
    }
}


// #endregion

// #region Sfx fnctions
async function initSfxPool(name, audioPath, volume = 0.5, poolSize = 3) {
    const response = await fetch(audioPath);
    const arrayBuffer = await response.arrayBuffer();
    // Loads the sound once
    const buffer = await audioContext.decodeAudioData(arrayBuffer);

    const gain = audioContext.createGain();
    gain.gain.value = volume;
    gain.connect(sfxBus);

    const pool = {
        buffer: buffer,
        gain: gain,

        slots: Array.from({ length: poolSize }, () => ({
            source: null,
            startedAt: 0
        }))
    };

    sfxPools.set(name, pool);

    return pool
}

function playSfx(name) {
    const pool = sfxPools.get(name)

    if (!pool) {
        console.warn(`SFX pool "${name}" not initialized!`);
        return;
    }

    let slot = pool.slots.find(slot => slot.source === null)

    if (!slot) {
        // if all slots occupied, use the oldest
        slot = pool.slots.reduce((oldest, current) =>
            current.startedAt < oldest.startedAt ? current : oldest
        );
    }

    if (slot.source) {
        slot.source.stop();
    }

    const source = audioContext.createBufferSource();

    source.buffer = pool.buffer;
    source.connect(pool.gain);

    slot.source = source;
    slot.startedAt = audioContext.currentTime;

    source.onended = () => {
        if (slot.source === source) {
            slot.source = null;
        }
    };

    source.start();
}
// #endregion

// #region Progress bar functions
function drawProgress(canvas, progress) {
    const ctx = canvas.getContext("2d");

    const width = canvas.width;
    const height = canvas.height;

    document.querySelectorAll(".music-progress-canvas").forEach((otherCanvas) => {
        if (otherCanvas !== canvas) {
            delete otherCanvas.dataset.progress;
        }
    });

    // Store current progress
    canvas.dataset.progress = progress;

    ctx.clearRect(0, 0, width, height);

    // Calculate filled width from percentage
    const filledWidth = width * progress;

    // Style and color the progress bar
    ctx.fillStyle = getCSSVariable("--col-progress");
    ctx.fillRect(0, 0, filledWidth, height);
}

function updateProgress(canvas, currentTimeElement, totalTimeElement) {
    if (currentSong === null) return;

    const audio = songs.get(currentSong);

    if (!audio || !Number.isFinite(audio.duration)) return;

    const progress = audio.currentTime / audio.duration;

    drawProgress(canvas, progress);

    updateMusicTime(audio, currentTimeElement, totalTimeElement);

    if (!audio.paused) {
        progressAnimation = requestAnimationFrame(() => {
            updateProgress(canvas, currentTimeElement, totalTimeElement);
        });
    }
}

function refreshProgress(canvas) {
    if (currentSong === null) return;

    const audio = songs.get(currentSong);

    if (!audio || !Number.isFinite(audio.duration)) return;

    drawProgress(canvas, audio.currentTime / audio.duration);
}
// #endregion


// ---------------------- //
// -- HELPER FUNCTIONS -- //
// ---------------------- //
// #region
// Updates the music play button visual, both the sprite and the color
function updatePlayerVisual(songId) {
    MUSIC_PLAY_BUTTON.forEach((button) => {
        const isSelected = button.dataset.song === songId;

        button.src = isSelected ? PAUSE_SRC : PLAY_SRC;

        const heading = button.parentElement.parentElement.querySelector("h2 a");

        if (heading) {
            const color = getCSSVariable("--col-track-title");
            heading.style.color = isSelected ? "#e1cece" : color;    
            heading.style.color = isSelected ? "#e1cece" : color;
    
        }
    });
}

// Creates the music-time-left div
function createMusicTimeDisplay(container) {
    const timeLeft = document.createElement("div");
    timeLeft.classList.add("music-time-left");

    const currentTime = document.createElement("p");
    currentTime.classList.add("music-current-time");
    currentTime.textContent = "0:00";

    const separator = document.createElement("p");
    separator.textContent = "/";

    const totalTime = document.createElement("p");
    totalTime.classList.add("music-total-time");
    totalTime.textContent = "0:00";

    timeLeft.append(currentTime, separator, totalTime);
    container.appendChild(timeLeft);
}

// Formats time from seconds to minute:seconds
// Returns a string of the time
function formatTime(seconds) {
    if (!Number.isFinite(seconds)) return "0:00";

    const minutes = Math.floor(seconds / 60);
    const remainingSeconds = Math.floor(seconds % 60);

    return `${minutes}:${String(remainingSeconds).padStart(2, "0")}`;
}

// Update current and total time
function updateMusicTime(audio, currentTimeElement, totalTimeElement) {
    currentTimeElement.textContent = formatTime(audio.currentTime);
    totalTimeElement.textContent = formatTime(audio.duration);
}

function updateMusicTitle(id) {
    const player = document.querySelector(`[data-song="${id}"]`);
    if (!player) {
        console.log("From updateMusicTitle: No music player with ID found!");
    }
    // Find the title from the player
    let playerParent = player.parentElement;
    let contentBody = playerParent.parentElement;
    // Get the track title
    let trackTitle = contentBody.querySelector(".track-title").textContent;
    
    console.log("From updateMusicTitle: The track title retrieved is: ", trackTitle);

    if (!trackTitle) return;

    if (trackTitle === "") {
        trackTitle = "...";
    }

    CURRENT_SONG_TEXT.textContent = trackTitle;
}
// #endregion


// -------------------------------- //
// -- MUSIC AND SFX REGISTRATION -- //
// -------------------------------- //

// #region Register sfx pools
const sfxInitialization = Promise.all([
    initSfxPool("hover", "./assets/audio/sfx/hover.wav", 0.5, 3),
    initSfxPool("click", "./assets/audio/sfx/click.wav", 0.45, 3),
]);
// #endregion

// #region Register songs
// EDM
registerSongWithDisplay("gardens-of-babylon", "./assets/audio/gardens_of_babylon.ogg");
registerSongWithDisplay("the-web", "./assets/audio/the_web.ogg");
registerSongWithDisplay("sunset-valley", "./assets/audio/sunset_valley.mp3");
registerSongWithDisplay("adofai", "./assets/audio/adofai.mp3");

// Jazz Fusion
registerSongWithDisplay("speed-limit", "./assets/audio/speed_limit.mp3");
registerSongWithDisplay("guessing-game", "./assets/audio/guessing_game.mp3");
registerSongWithDisplay("persona", "./assets/audio/persona.mp3");

// VGM
registerSongWithDisplay("autumn-forest", "./assets/audio/autumn_forest.ogg");
registerSongWithDisplay("jingle", "./assets/audio/jingle.ogg");

// Orchestral
registerSongWithDisplay("anathema", "./assets/audio/anathema.mp3");
registerSongWithDisplay("shimmertown", "./assets/audio/shimmertown.mp3");

// Jam Songs
registerSongWithDisplay("jam-1", "./assets/audio/jam/jam_1.mp3");
registerSongWithDisplay("jam-2", "./assets/audio/jam/jam_2.mp3");
registerSongWithDisplay("jam-3", "./assets/audio/jam/jam_3.mp3");
registerSongWithDisplay("jam-4", "./assets/audio/jam/jam_4.mp3");
registerSongWithDisplay("jam-5", "./assets/audio/jam/jam_5.mp3");
registerSongWithDisplay("jam-6", "./assets/audio/jam/jam_6.mp3");

// LISTENERS
// Runs when a song has ended
songs.forEach((song, id) => {
    song.addEventListener("ended", () => {
        let canvas = null;

        if (nextSong === null) return;

        if (!isLoopEnabled) {
            // Find the next canvas object
            const players = document.querySelectorAll("[data-song]");
            players.forEach((player) => {
                if (player.dataset.song !== nextSong) return;

                canvas = player.parentElement;
                canvas = canvas.querySelector(".progress-wrapper");
                canvas = canvas.querySelector(".progress-display");
                canvas = canvas.querySelector("canvas");
            })

            console.log(canvas);
            toggleMusic(nextSong, canvas);
        }
    });
});
// #endregion