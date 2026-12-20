NAV_CONTAINER_TEXTS.forEach((text) => {
    text.addEventListener("mouseenter", () => {
        let parent = text.parentElement;
        parent.animate(
            [
                { transform: "scale(1)" },
                { transform: "scale(1.03)" }
            ],
            {
                duration: 400,
                easing: "ease-in-out",
                fill: "forwards"
            }
        );
    })
})

NAV_CONTAINER_TEXTS.forEach((text) => {
    text.addEventListener("mouseleave", () => {
        let parent = text.parentElement;
        parent.animate(
            [
                { transform: "scale(1.03)" },
                { transform: "scale(1)" }
            ],
            {
                duration: 200,
                easing: "ease-out",
                fill: "forwards"
            }
        );
    })
})