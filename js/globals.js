// Constants
// Icons
const ICONS = document.querySelectorAll(".icon");

// Bird screen
const BIRDS = document.querySelector(".banner-birds");
const BIRDS_TEXT = document.querySelector(".banner-birds-text")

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

const MIXER_BUTTON_MUSIC = document.getElementById("mixer-button--music");
const MIXER_BUTTON_SFX = document.getElementById("mixer-button--sfx");

const SLIDER_HEAD_MUSIC_WRAPPER = document.getElementById(".slider-head--music-wrapper");
const SLIDER_HEAD_MUSIC = document.getElementById("slider-head--music")
const SLIDER_HEAD_SFX = document.getElementById("slider-head--sfx")

const LOOP_BUTTON = document.getElementById("mixer-button--music-loop")


// Variables
// Controlled by birds.js
let hasUserInteracted = false;

// Controlled by mixer.js
let isBgmPlaying = true;
let isSfxPlaying = true;
let isDraggingMusic = false;