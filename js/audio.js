// TODO:
// MAJOR REFACTOR, load sounds into a buffer instead of creating
// a new instance every time!

const audioContext = new AudioContext();


// -- BUSES -- //
// Master Bus
const masterBus = audioContext.createGain();
masterBus.connect(audioContext.destination);

// SFX bus
const sfxBus = audioContext.createGain();
sfxBus.connect(masterBus);

// Music bus
const musicBus = audioContext.createGain();
musicBus.connect(masterBus);

const bgMusic = new Audio("./assets/audio/background_music.wav");

bgMusic.loop = true;   
bgMusic.volume = 0.75;  


// -- LISTENERS -- //
ICONS.forEach((icon) => {
        icon.addEventListener("mouseenter", () => {
            playSfx("/assets/audio/hover.wav", 0.5)
    });
});

NAV_CONTAINER_TEXTS.forEach((text) => {
    text.addEventListener("mouseenter", () => {
        playSfx("/assets/audio/hover.wav", 0.5)
    })
})


// userInteractionComplete is a custom dispatch event, defined in birds.js
document.addEventListener("userInteractionComplete", async () => {
    // Resume the audiocontext after a user surely has clicked
    await audioContext.resume();
    // plays and loops main bgm
    bgMusic.play().catch(error => {
        console.error("Playback blocked by browser:", error);
    });
});


// -- HELPERS -- //
function playSfx(audioPath, volume) {
    const audio = new Audio(audioPath);
    const source = audioContext.createMediaElementSource(audio);
    source.connect(sfxBus);
    
    audio.volume = volume;
    
    audio.play();
}