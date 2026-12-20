// This script controls the initialization and updating of the overflown rectangle.


// -- FUNCTIONS -- //
function initializeRectanglePosition() {
    // Initializes the position of the rectangle to the coordinates of content-right.
    const RECT = CONTENT_RIGHT.getBoundingClientRect();
    const LEFT_RECT = CONTENT_LEFT.getBoundingClientRect();
    
    RECTANGLE.style.left = `${RECT.left + window.scrollX}px`;
    RECTANGLE.style.top = `${LEFT_RECT.top + window.scrollY}px`;
    RECTANGLE.style.width = `${RECT.width}px`;
}


// -- OBSERVERS -- //
const observer = new ResizeObserver(() => {
    // Updates the height of the rectangle as content-left grows, by scrolling down.
    console.log("ResizeObserver triggered");
    RECTANGLE.style.height = `${CONTENT_LEFT.offsetHeight}px`
});


observer.observe(CONTENT_LEFT)
initializeRectanglePosition()
// Pass the function as a callback for the listener.
window.addEventListener("resize", initializeRectanglePosition)