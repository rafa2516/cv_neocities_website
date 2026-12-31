// Script to handle the bird popup



// Constants and variables
const BIRDS = document.querySelector(".banner-birds");
const animationDuration = 720;
let hasUserInteracted = false;
let hasUserClicked = false;

// Add an interaction lock layer to body
const BLOCKER = document.createElement("div");
BLOCKER.classList.add("interaction-blocker");
document.body.appendChild(BLOCKER);


// Remove banner-birds class and add banner-birds-1 class
BIRDS.classList.remove("banner-birds");
BIRDS.classList.add("banner-birds-1")


// Tween the birds to go back to the original position onclick
BIRDS.addEventListener("click", () => {
    if (hasUserClicked) return
    if (hasUserInteracted) return 

    hasUserClicked = true;
    
    // -- ANIMATIONS -- //
    // Store the bird animation in a variable to get access to its onfinished property
    const animation = BIRDS.animate(
        [
            {
                opacity: 1
            },
            {
                opacity: 0
            }
        ],
        {
            duration: animationDuration,
            easing: "ease-in-out",
            fill: "forwards"
        }
    );
    
    BLOCKER.animate(
        [
            { backdropFilter: "blur(10px)" },
            { backdropFilter: "blur(0px)" }
        ],
        {
            duration: animationDuration - 190, // Make sure this duration is shorter than the animation duration
            easing: "ease-in",
            fill: "forwards"
        }
    );
    
    animation.onfinish = () => {
        BIRDS.classList.remove("banner-birds-1");
        BIRDS.classList.add("banner-birds")
        animation.cancel();
        hasUserInteracted = true
        // Dispatch an event so scripts can listen for it
        document.dispatchEvent(new Event("userInteractionComplete"));
    };
});

// Remove the interaction blocker once interaction is done
document.addEventListener("userInteractionComplete", () => {
    BLOCKER.remove();
    BIRDS_TEXT.remove();
}, {once: true});