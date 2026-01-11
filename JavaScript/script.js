document.addEventListener("DOMContentLoaded", () => {
    const quote = document.getElementById("fade-quote");
    
    // Simple Fade In Animation
    let opacity = 0;
    const fadeIn = setInterval(() => {
        if (opacity >= 1) {
            clearInterval(fadeIn);
        }
        quote.style.opacity = opacity;
        opacity += 0.05;
    }, 50);
});