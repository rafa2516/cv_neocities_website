// This script handles any logic relating to the icons section below the header
// I will surely not regret implementing links this way HAHA
ICONS.forEach((icon, index) => {
   icon.addEventListener("click", () => {
    switch (index) {
        case 0:
            window.location.href = "https://github.com/rafa2516";
            break;
        case 1:
            window.location.href = "https://www.youtube.com/@mecil5";
            break;
        case 2:
            window.location.href = "https://soundcloud.com/mecil5";
            break;
        case 3:
            window.location.href = "https://m3cil.itch.io/";
            break;
        case 4:
            window.location.href = "https://www.last.fm/user/Dubiousmandem";
            break;
        case 5:
            window.location.href = "https://discord.com/users/489934304449921025";
        default:
            break;
    }
   });
});