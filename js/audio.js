// This script handles site-wide audio


// -- Variables and Constants -- // 
const audioContext = new AudioContext();
const sfxPools = new Map();
const songs = new Map();

let currentSong = null;
let progressAnimation = null;
let isLoopEnabled = true;


// -- Bus Init -- //
// Master Bus
const masterBus = audioContext.createGain();
masterBus.connect(audioContext.destination);

// Sfx bus
const sfxBus = audioContext.createGain();
sfxBus.connect(masterBus);

// Music bus
const musicBus = audioContext.createGain();
musicBus.connect(masterBus); 
musicBus.gain.value = musicVolume;


// -- LISTENERS -- //
// Sfx Listeners
ICONS.forEach((icon) => {
    icon.addEventListener("mouseenter", () => {
        playSfx("hover");
    });
});

NAV_CONTAINER_TEXTS.forEach((text) => {
    text.addEventListener("mouseenter", () => {
        playSfx("hover");
    })
})

SLIDER_CONTAINER.forEach((sliderContainer) => {
    let mixerButton = sliderContainer.querySelector(':scope > img');
    mixerButton.addEventListener("click", () => {
        playSfx("click");
    })
})

ARROW_DOWN.forEach((arrow) => {
    arrow.addEventListener("click", () => {
        playSfx("click");
    });
})

CONTENT_HEADING.forEach((heading) => {
    let text = heading.querySelector(':scope > a');
    text.addEventListener("mouseenter", () => {
        playSfx("hover");
    })
})

CONTENT_HEADING.forEach((heading) => {
    let text = heading.querySelector(':scope > a');
    text.addEventListener("click", () => {
        playSfx("click")
    })
})


// MIXER BUTTON'S VISUAL FLIPS ARE HANDLED HERE TOO
const MIXER_BUTTON_MUSIC = document.getElementById("mixer-button--music");
const MIXER_BUTTON_SFX = document.getElementById("mixer-button--sfx");

const mixerButtonOn = "../../assets/art/mixer_button_on.png";
const mixerButtonOff = "../../assets/art/mixer_button_off.png";

MIXER_BUTTON_SFX.addEventListener(("click"), () => {
    if (sfxBus.gain.value > 0.0) {
        muteSfx();
        MIXER_BUTTON_SFX.src = mixerButtonOff;
    } else {
        MIXER_BUTTON_SFX.src = mixerButtonOn;
        unmuteSfx();
    }
})

MIXER_BUTTON_MUSIC.addEventListener(("click"), () => {
    if (musicBus.gain.value > 0.0) {
        muteMusic();
        MIXER_BUTTON_MUSIC.src = mixerButtonOff;
    } else {
        unmuteMusic();
        MIXER_BUTTON_MUSIC.src = mixerButtonOn;
    }
})

LOOP_BUTTON.addEventListener(("click"), () => {
    playSfx("click")
    isLoopEnabled = !isLoopEnabled;

    // Apply setting to every registered song
    songs.forEach((audio) => {
        audio.loop = isLoopEnabled;
    });

    // Visual states
    LOOP_BUTTON.src = isLoopEnabled
        ? "./assets/art/loop_on.png"
        : "./assets/art/loop_off.png";
});


// music
MUSIC_PLAY_BUTTON.forEach((button) => {
    button.addEventListener("click", async (event) => {

        const playerContainer = button.parentElement;   
        const progressWrapper = playerContainer.querySelector("div");
        const canvas = progressWrapper.querySelector("canvas");

        const id = event.currentTarget.dataset.song;

        await toggleMusic(id, canvas);
    });
});


// Time Controls
ARROW_LEFT.forEach((button) => {
    button.addEventListener("click", () => {
        if (currentSong === null) return;
        
        let arrowParent = button.parentElement;
        let progressWrapper = arrowParent.parentElement;
        let musicPlayerContainer = progressWrapper.parentElement;
        let musicPlayButton = musicPlayerContainer.querySelector("img");

        if ( musicPlayButton.dataset.song !== currentSong) return;

        const canvas = musicPlayerContainer.querySelector("canvas");
        if (!canvas) return;

        const audio = songs.get(currentSong);
        if (!audio) return;

        audio.currentTime = Math.max(0, audio.currentTime - 5);

        refreshProgress(canvas);
    });
});

ARROW_RIGHT.forEach((button) => {
    button.addEventListener("click", () => {
        if (currentSong === null) return;
        
        let arrowParent = button.parentElement;
        let progressWrapper = arrowParent.parentElement;
        let musicPlayerContainer = progressWrapper.parentElement;
        let musicPlayButton = musicPlayerContainer.querySelector("img");

        if ( musicPlayButton.dataset.song !== currentSong) return;

        const canvas = musicPlayerContainer.querySelector("canvas");
        if (!canvas) return;

        const audio = songs.get(currentSong);
        if (!audio) return;
        
        audio.currentTime = Math.min(
            audio.duration,
            audio.currentTime + 5
        );

        refreshProgress(canvas);
    });
});


// Dictate which song plays on start
document.addEventListener("userInteractionComplete", async () => {
    await audioContext.resume();

    const songId = "the-web"; // Change this

    const canvas = document.querySelector(
        `.music-play-button[data-song="${songId}"]`
    )?.parentElement.querySelector(".music-progress-canvas");

    if (!canvas) {
        console.error("Canvas not found for:", songId);
        return;
    }

    await toggleMusic(songId, canvas);

    updatePlayerVisual(songId)
});


// SFX and MUSIC
// Callback for volume changes
const unsubscribe = subscribeToVolume(({ musicVolume, sfxVolume }) => {
    musicBus.gain.value = isMusicMuted ? 0 : musicVolume;
    sfxBus.gain.value = isSfxMuted ? 0 : sfxVolume;
});


// -- HELPERS -- //

// Muting functions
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


// Music functions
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


async function toggleMusic(id, canvas) {
    const selectedSong = songs.get(id);

    if (!selectedSong) {
        console.warn(`Song "${id}" not registered!`);
        return;
    }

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
            updateProgress(canvas);
            updatePlayerVisual(id);

            return;
        }
    }

    // Reset previous song
    if (currentSong !== null) {
        const previousSong = songs.get(currentSong);

        previousSong.pause();
        previousSong.currentTime = 0;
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

    // Start a different song
    try {
        await selectedSong.play();
        updateProgress(canvas);
        updatePlayerVisual(id);
    } catch (error) {
        console.error("Music playback failed:", error);
    }
}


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

function updateProgress(canvas) {
    if (currentSong === null) return;

    const audio = songs.get(currentSong);

    if (!audio || !Number.isFinite(audio.duration)) return;

    const progress = audio.currentTime / audio.duration;

    drawProgress(canvas, progress);

    if (!audio.paused) {
        progressAnimation = requestAnimationFrame(() => {
            updateProgress(canvas);
        });
    }
}


// Visual helpers
function refreshProgress(canvas) {
    if (currentSong === null) return;

    const audio = songs.get(currentSong);

    if (!audio || !Number.isFinite(audio.duration)) return;

    drawProgress(canvas, audio.currentTime / audio.duration);
}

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


// -- MAIN -- //
// Register sfx pools
const sfxInitialization = Promise.all([
    initSfxPool("hover", "./assets/audio/sfx/hover.wav", 0.5, 3),
    initSfxPool("click", "./assets/audio/sfx/click.wav", 0.45, 3),
]);

// Register songs
registerSong(
    "speed-limit",
    "./assets/audio/speed_limit.mp3"
);

registerSong(
    "autumn-forest", 
    "./assets/audio/autumn_forest.ogg"
);

registerSong(
    "sunset-valley", 
    "./assets/audio/sunset_valley.mp3"
);

registerSong(
    "gardens-of-babylon", 
    "./assets/audio/gardens_of_babylon.ogg"
);

registerSong(
    "jingle", 
    "./assets/audio/jingle.ogg"
);

registerSong(
    "the-web",
    "./assets/audio/the_web.ogg"
)

registerSong(
    "guessing-game",
    "./assets/audio/guessing_game.mp3"
)

registerSong(
    "persona",
    "./assets/audio/persona.mp3"
)

registerSong(
    "adofai",
    "./assets/audio/adofai.mp3"
)

registerSong(
    "anathema",
    "./assets/audio/anathema.mp3"
)

registerSong(
    "shimmertown",
    "./assets/audio/shimmertown.mp3"
)


// Jam Songs
registerSong(
    "jam-1",
    "./assets/audio/jam/jam_1.mp3"
)

registerSong(
    "jam-2",
    "./assets/audio/jam/jam_2.mp3"
)

registerSong(
    "jam-3",
    "./assets/audio/jam/jam_3.mp3"
)

registerSong(
    "jam-4",
    "./assets/audio/jam/jam_4.mp3"
)

registerSong(
    "jam-5",
    "./assets/audio/jam/jam_5.mp3"
)

registerSong(
    "jam-6",
    "./assets/audio/jam/jam_6.mp3"
)




// -- MISC -- //
// Controls the visual sprite of the loop button
LOOP_BUTTON.src = isLoopEnabled
    ? "./assets/art/loop_on.png"
    : "./assets/art/loop_off.png";