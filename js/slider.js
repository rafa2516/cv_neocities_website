
// Script controls the slider movement




function clamp(value, min, max) {
    return Math.min(Math.max(value, min), max);
}


// Music
function handleMusicSliderMove(event) {
    const parent = SLIDER_HEAD_MUSIC.parentElement;
    const parentRect = parent.getBoundingClientRect();

    const sliderHeight = SLIDER_HEAD_MUSIC.offsetHeight;
    const maxY = parentRect.height - sliderHeight;

    // Keep center of the slider head aligned with the pointer
    const y = event.clientY - parentRect.top - (sliderHeight / 2);
    const clampedY = clamp(y, 0, maxY);

    // Convert to percentage of the parent's full height
    const percentage = parentRect.height > 0
        ? (clampedY / parentRect.height) * 100
        : 0;

    SLIDER_HEAD_MUSIC.style.top = `${percentage}%`;
    let volume = 1 - percentage / 100;
    let roundedVolume = Math.round((volume + Number.EPSILON) * 100) / 100;
    setMusicVolume(roundedVolume);
}

SLIDER_HEAD_MUSIC.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    SLIDER_HEAD_MUSIC.setPointerCapture(event.pointerId);

    document.addEventListener("pointermove", handleMusicSliderMove);
});

SLIDER_HEAD_MUSIC.addEventListener("pointerup", () => {
    document.removeEventListener("pointermove", handleMusicSliderMove);
});

SLIDER_HEAD_MUSIC.addEventListener("pointercancel", () => {
    document.removeEventListener("pointermove", handleMusicSliderMove);
});


// SFX
function handleSfxSliderMove(event) {
    const parent = SLIDER_HEAD_SFX.parentElement;
    const parentRect = parent.getBoundingClientRect();

    const sliderHeight = SLIDER_HEAD_SFX.offsetHeight;
    const maxY = parentRect.height - sliderHeight;

    // Keep the center of the slider head aligned with the pointer
    const y = event.clientY - parentRect.top - (sliderHeight / 2);
    const clampedY = clamp(y, 0, maxY);

    // Convert to percentage of the parent's full height
    const percentage = parentRect.height > 0
        ? (clampedY / parentRect.height) * 100
        : 0;

    SLIDER_HEAD_SFX.style.top = `${percentage}%`;
    let volume = 1 - (percentage * 1)/100;
    setSfxVolume(volume);
}

SLIDER_HEAD_SFX.addEventListener("pointerdown", (event) => {
    event.preventDefault();
    SLIDER_HEAD_SFX.setPointerCapture(event.pointerId);

    document.addEventListener("pointermove", handleSfxSliderMove);
});

SLIDER_HEAD_SFX.addEventListener("pointerup", () => {
    document.removeEventListener("pointermove", handleSfxSliderMove);
});

SLIDER_HEAD_SFX.addEventListener("pointercancel", () => {
    document.removeEventListener("pointermove", handleSfxSliderMove);
});


function updateMarquee(speedPxPerSec = 45) {
    const container = document.querySelector('.content-right-below > p.marquee');
    const text = container?.querySelector('.marquee-text');

    if (!container || !text) return;

    container.classList.remove('is-scrolling');

    // Reset previous animation
    text.style.animation = 'none';

    const overflow = text.scrollWidth - container.clientWidth;

    if (overflow > 0) {
        const travelSeconds = overflow / speedPxPerSec;
        const totalSeconds = Math.max(4, travelSeconds / 0.7);

        container.style.setProperty('--scroll-distance', `-${overflow}px`);
        container.style.setProperty('--scroll-duration', `${totalSeconds}s`);

        // Restart animation
        void text.offsetWidth;

        text.style.animation = '';
        container.classList.add('is-scrolling');
    }
}

window.addEventListener('load', () => updateMarquee());
window.addEventListener('resize', () => updateMarquee());