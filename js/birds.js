// Script to handle the bird popup

// Add an interaction lock layer to body
const BLOCKER = document.createElement("div");
BLOCKER.classList.add("interaction-blocker");
document.body.appendChild(BLOCKER);

// Remove banner-birds and add banner-birds-1
BIRDS.classList.remove("banner-birds");
BIRDS.classList.add("banner-birds-1")

// Tween the birds to go back to the original position onclick
BIRDS.addEventListener("click", () => {
    if (hasUserInteracted) {
        return 
    }
    
    // -- ANIMATIONS -- //
    // Store the Animatable in a variable to get access to its onfinished property
    const animation = BIRDS.animate(
        [
            { width: "55vh", marginLeft: "25%" },
            { width: "8vh", marginLeft: "-2%", marginTop: "-4%" }
        ],
        {
            duration: 720,
            easing: "ease-in-out",
            fill: "forwards"
        }
    ); 
    
    BIRDS_TEXT.animate(
        [
            { opacity: 1 },
            { opacity: 0, marginTop: "90%", fontSize: "0.2rem" }
        ],
        {
            duration: 700,
            easing: "ease",
            fill: "forwards"
        }
    );
    
    BLOCKER.animate(
        [
            { backdropFilter: "blur(10px)" },
            { backdropFilter: "blur(0px)" }
        ],
        {
            duration: 500,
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
