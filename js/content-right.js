let hasReachedBottom = false;
let hasReachedTop = false;


window.addEventListener("scroll", () => {
    const pageBottom = window.scrollY + window.innerHeight;
    const documentHeight = document.documentElement.scrollHeight;

    if (pageBottom >= documentHeight && !hasReachedBottom) {
        hasReachedBottom = true;
        hasReachedTop = false;

        const RIGHT = CONTENT_RIGHT.getBoundingClientRect();
        const RECT = RECTANGLE.getBoundingClientRect();

        const targetY = RECT.bottom - RIGHT.height;

        CONTENT_RIGHT.animate(
            [
                { transform: "translateY(0)" },
                { transform: `translateY(${targetY - RIGHT.top}px)` }
            ],
            {
                duration: 500,
                easing: "ease-out",
                fill: "forwards"
            }
        );
    }
});


window.addEventListener("scroll", () => {
    const pageTop = window.scrollY;
    const documentHeight = document.documentElement.scrollHeight;

    if (pageTop <= 0 && !hasReachedTop) {
        hasReachedTop = true;
        hasReachedBottom = false;

        const RIGHT = CONTENT_RIGHT.getBoundingClientRect();
        const RECT = RECTANGLE.getBoundingClientRect();

        const targetY = RECT.bottom - RIGHT.height;

        CONTENT_RIGHT.animate(
            [
                { transform: getComputedStyle(CONTENT_RIGHT).transform },
                { transform: "translateY(0)" }
            ],
            {
                duration: 500,
                easing: "ease-out",
                fill: "forwards"
            }
        );
    }
});


