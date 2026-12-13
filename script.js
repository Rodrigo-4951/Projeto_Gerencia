const musica = document.getElementById("musica");
const btn = document.getElementById("btn-musica");

btn.addEventListener("click", () => {
    if (musica.paused) {
        musica.play();
        btn.textContent = "🔇";
    } else {
        musica.pause();
        btn.textContent = "🔊";
    }
});