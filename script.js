const playButton = document.querySelector(".play");
const progress = document.querySelector(".progress");

let playing = false;

playButton.addEventListener("click", () => {

    playing = !playing;

    playButton.textContent = playing
        ? "Ⅱ"
        : "▶";

    document.body.classList.toggle(
        "music-playing",
        playing
    );
});


const heart = document.querySelector(".heart");

heart.addEventListener("click", () => {

    heart.textContent =
        heart.textContent === "♡"
            ? "♥"
            : "♡";

});