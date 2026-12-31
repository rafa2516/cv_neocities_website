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
const CONTENT_HEADING = document.querySelectorAll(".content-heading")
const TRACK_TITLE = document.querySelectorAll(".track-title")


// Mixer
const SLIDER_CONTAINER = document.querySelectorAll(".slider-container")
const SLIDER_HEAD_MUSIC = document.getElementById("slider-head--music")
const SLIDER_HEAD_SFX = document.getElementById("slider-head--sfx")
const LOOP_BUTTON = document.getElementById("mixer-button--music-loop")


// Volume
let musicVolume = 1;
let sfxVolume = 1;
let isMusicMuted = false;
let isSfxMuted = false;
let isDarkMode = false;

const volumeListeners = new Set();


// -- Helper Functions -- //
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

function setMusicVolume(value) {
    if (value < 0.150) {    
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


function getCSSVariable(variable) {
    return getComputedStyle(document.documentElement)
        .getPropertyValue(variable)
        .trim();
}