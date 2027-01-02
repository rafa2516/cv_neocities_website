// Script handles the settings bar on the left

// --------------- //
// -- VARIABLES -- // 
// --------------- //
const LIGHT_MODE = document.getElementById("light-mode");


// --------------- //
// -- LISTENERS -- //
// --------------- //
document.addEventListener("DOMContentLoaded", () => {
    if (isDarkMode) {
        let p = LIGHT_MODE.querySelector("p");
        p.textContent = "Dark Theme";
        document.documentElement.classList.add("dark-mode"); 
    } 
});

// Handles the light mode button
LIGHT_MODE.addEventListener(("click"), () => {
    let p = LIGHT_MODE.querySelector("p");
    if (!isDarkMode) {
        p.textContent = "Dark Theme";
        document.documentElement.classList.add("dark-mode"); 
    } else {
       p.textContent = "Light Theme"
       document.documentElement.classList.remove("dark-mode"); 
    }
    isDarkMode = !isDarkMode
    
    // Handle music buttons
    // Change the heading color to match the current theme
    MUSIC_PLAY_BUTTON.forEach((button) => {
        const heading = button.parentElement.parentElement.querySelector("h2 a");
        
        if (!heading) return;
        const color = getCSSVariable("--col-track-title");
        heading.style.color = color;
    })

    // Progress bar
    document.querySelectorAll(".music-progress-canvas").forEach((canvas) => {
        const progress = Number(canvas.dataset.progress || 0);
        drawProgress(canvas, progress);
    });
});
