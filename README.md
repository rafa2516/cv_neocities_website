# Abstract
## Reasoning For Project
The reason for the creation of a portfolio site is so that potential clients or anyone interested in working with me, may get an easy overview of my work—notably my music and games. (Ooo em dash this must've been written by AI!)
## Expected Outcomes
A deeper understanding of vanilla **JavaScript** as well as **CSS**. 
# Documentation
## Audio.js
This script handles everything audio-wise within the site. To be more specific, it controls:
1. Registering of SFX pools
2. Registering of song files
3. Playing of sounds
4. Updating progress visuals
5. Automatically playing a chosen song on page load
### Globals
The script contains these **globals**:
```js
const audioContext = new AudioContext();
const sfxPools = new Map();
const songs = new Map();

let currentSong = null;
let progressAnimation = null;
let isLoopEnabled = true;
```
- The `audioContext` variable is an `AudioContext` object, which will provide the API functionalities necessary for managing web audio. 
- `sfxPools` stores **decoded** sound effects and their playback pools. 
- `songs` is a `Map` object which stores a key value collection of song elements and their IDs.
- The three variables, `currentSong`, `progressAnimation` and `isLoopEnabled` maintains global state for each respective element.

### Buses and Audio Routing
```js
// Master Bus
const masterBus = audioContext.createGain();
masterBus.connect(audioContext.destination);

// Sfx bus
const sfxBus = audioContext.createGain();
sfxBus.connect(masterBus);

// Music bus
const musicBus = audioContext.createGain();
musicBus.connect(masterBus); 
musicBus.gain.value = 0.75;
```

# Credits
- Wallpaper Backgrounds - Steve A Johnson on [pexels.com](https://www.pexels.com/@steve/)
- Vogue Font - Vladimir Nikolic on [dafont.com](https://www.dafont.com/vogue.font)