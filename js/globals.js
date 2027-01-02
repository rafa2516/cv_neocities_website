
// ---------------- //
// -- VARIABLES -- //
// --------------- //

// SECTION 1 - CONSTANTS
// Icons
const ICONS = document.querySelectorAll(".icon");

// Main Layout
const CONTENT_LEFT = document.querySelector(".content-left");
const CONTENT_RIGHT = document.querySelector(".content-right");
const RECTANGLE = document.querySelector(".overflown-rectangle");

// Content
const NAV_CONTAINER_TEXTS = document.querySelectorAll(".navigation-panel--text");
// music section
const ARROW_DOWN = document.querySelectorAll(".arrow-down");
const ARROW_LEFT = document.querySelectorAll(".arrow-left");
const ARROW_RIGHT = document.querySelectorAll(".arrow-right");
const MUSIC_PLAY_BUTTON = document.querySelectorAll(".music-play-button");
const CONTENT_HEADING = document.querySelectorAll(".content-heading");
const TRACK_TITLE = document.querySelectorAll(".track-title");

// Mixer
const SLIDER_CONTAINER = document.querySelectorAll(".slider-container");
const SLIDER_HEAD_MUSIC = document.getElementById("slider-head--music");
const SLIDER_HEAD_SFX = document.getElementById("slider-head--sfx");
const LOOP_BUTTON = document.getElementById("mixer-button--music-loop");

// Settings
const LIGHT_MODE_SETTING = document.getElementById("light-mode");

// Misc
const volumeListeners = new Set();

// SECTION 2 - VARIABLES
// Volume
// NOTE: Mutes set volumes to 0, whilst dragging the slider down sets it to a tiny non-zero number.
let musicVolume = 1;
let sfxVolume = 1;
let isMusicMuted = false;
let isSfxMuted = false;

// Settings
let isLoopEnabled = true;
let isMusicOnStart = true;
let isDarkMode = true;
let isStartingUrlContainsHash = false;
let isTutorialPlaying = false;
let isJamMode = true;

console.log("Dark Mode Enabled: ", isDarkMode)

// Settings listeners
document.addEventListener("DOMContentLoaded", () => {
    if (isJamMode) {
        isMusicOnStart = false;
        isLoopEnabled = false;
        console.log("Music On Start Enabled:", isMusicOnStart)
        console.log("Loop Mode Enabled: ", isLoopEnabled)
    }
})

// ---------------------- //
// -- HELPER FUNCTIONS -- //
// ---------------------- //

function getCSSVariable(variable) {
    return getComputedStyle(document.documentElement).getPropertyValue(variable).trim();
}

function setMusicVolume(value) {
    if (value < 0.150) {   
        // NOTE: This is effectively mute, but I used a non zero number to prevent conflicts with "muting" logic. 
        value = 0.00001;
    }
    musicVolume = value;
    notifyVolumeListeners();
}

function setSfxVolume(value) {
    if (value < 0.150) {
        value = 0.00001;
    }
    sfxVolume = value;
    notifyVolumeListeners();
}

function subscribeToVolume(callback) {
    volumeListeners.add(callback);
    return () => volumeListeners.delete(callback);
}

function notifyVolumeListeners() {
    volumeListeners.forEach(callback => callback({
        musicVolume,
        sfxVolume
    }));
}

function stepId(ids, currentId, delta, wrap = true) {
    const index = ids.indexOf(currentId);
    if (index === -1 || ids.length === 0) return null;

    if (wrap) {
        // Adding ids.length keeps negative results positive (e.g. moving back from index 0)
        const nextIndex = (index + delta + ids.length) % ids.length;
        return ids[nextIndex];
    }

    const clampedIndex = Math.min(Math.max(index + delta, 0), ids.length - 1);
    return ids[clampedIndex];
}

function getNextByClass(currentElement, className) {
    const elements = [...document.querySelectorAll(`.${className}`)];
    const currentIndex = elements.indexOf(currentElement);

    // Returns the next element, or null if it's the last one
    return elements[currentIndex + 1] || null;
}
