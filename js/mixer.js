// This script controls the mixer located on the right content side


// Adding click event listeners to the mixer buttons
// NOTE: Both of these change the GLOBAL variable for bgm and sfx toggling!
MIXER_BUTTON_MUSIC.addEventListener('click', (event) => {
    console.log("I was clicked!")
        if (isBgmPlaying) {
            event.target.src = "./assets/art/mixer_button_off.png";
        } else {
            event.target.src = "./assets/art/mixer_button_on.png";
        }
        isBgmPlaying = !isBgmPlaying
    })

MIXER_BUTTON_SFX.addEventListener('click', (event) => {
    console.log("I was clicked!")
        if (isSfxPlaying) {
            event.target.src = "./assets/art/mixer_button_off.png";
        } else {
            event.target.src = "./assets/art/mixer_button_on.png";
        }
        isSfxPlaying = !isSfxPlaying
    })


// Slider movement
// get the parent slider container
const MUSIC_SLIDER_CONTAINER = SLIDER_HEAD_MUSIC.parentElement;
const MUSIC_SLIDER_CONTAINER_RECT = MUSIC_SLIDER_CONTAINER.getBoundingClientRect();
const MUSIC_SLIDER_CONTAINER_Y = MUSIC_SLIDER_CONTAINER_RECT.top;
// get the child rect and bounds
const MUSIC_RECT = SLIDER_HEAD_MUSIC.getBoundingClientRect();
const MUSIC_ORIGINAL_WIDTH = SLIDER_HEAD_MUSIC.naturalWidth;
const MUSIC_ORIGINAL_HEIGHT = SLIDER_HEAD_MUSIC.naturalHeight;


const MUSIC_HEIGHT = MUSIC_RECT.height;
const MUSIC_Y = MUSIC_RECT.top - MUSIC_SLIDER_CONTAINER_Y; // the default position the music slider is located on

let highest = 400;
let lowest = 735;

const THRESHOLD = 20;
let new_y = MUSIC_Y;


function handleMouseMovement(event) {
    new_y = event.clientY;
    if (new_y < highest) {
        SLIDER_HEAD_MUSIC.style.top = highest;
        return
    }
    if (new_y > lowest) {
        SLIDER_HEAD_MUSIC.style.top = lowest;
        return
    }
    SLIDER_HEAD_MUSIC.style.top = `${new_y - MUSIC_SLIDER_CONTAINER_Y - 50}px`;
}

SLIDER_HEAD_MUSIC.addEventListener('pointerdown', (downevent) => {
    // Early return if left click and not right click
    if (downevent.button !== 0) {
        return
    }

    isDraggingMusic = true;
    // SLIDER_HEAD_MUSIC.style.transition = "transform 0.2s ease-in-out";
    // SLIDER_HEAD_MUSIC.style.transform = "scale(1.04)";
    document.addEventListener('pointermove', handleMouseMovement);
})

MUSIC_SLIDER_CONTAINER.addEventListener('pointerleave', (event) => {
    isDraggingMusic = false;
    // SLIDER_HEAD_MUSIC.style.transform = "scale(1.0)";
    document.removeEventListener('pointermove', handleMouseMovement);
})

SLIDER_HEAD_MUSIC.addEventListener('pointerup', (upEvent) => {
    isDraggingMusic = false;
    document.removeEventListener('pointermove', handleMouseMovement);
})


