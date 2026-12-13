const btnTema = document.getElementById("btn-tema");
const btnMusica = document.getElementById("btn-musica");
const musica = document.getElementById("musica");

    // Trocar tema
btnTema.addEventListener("click", () => {
    document.body.classList.toggle("tema-claro");
    const claro = document.body.classList.contains("tema-claro");
    btnTema.textContent = claro ? "Tema claro" : "Tema escuro";
});

    // Mutar / desmutar música
btnMusica.addEventListener("click", () => {
    musica.play();                 // garante que está tocando
    musica.muted = !musica.muted;  // alterna o mudo
    btnMusica.textContent = musica.muted ? "🔇 Música" : "🔊 Música";
});