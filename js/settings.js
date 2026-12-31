// Script handles the settings bar on the left


// -- VARIABLES -- // 
const LIGHT_MODE = document.getElementById("light-mode");
let isDarkMode = false;


// -- LISTENERS -- //
LIGHT_MODE.addEventListener(("click"), () => {
    let p = LIGHT_MODE.querySelector("p");
    if (!isDarkMode) {
        p.textContent = "Theme: Dark";
        document.documentElement.classList.add("dark-mode"); 
    } else {
       p.textContent = "Theme: Light"
       document.documentElement.classList.remove("dark-mode"); 
    }
    isDarkMode = !isDarkMode
});

