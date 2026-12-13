const html = document.querySelector("html");
const btnTema = document.getElementById("btn-tema");
const principal = document.getElementById("principal");
const topicos = document.querySelectorAll("#topicos a");

btnTema.addEventListener("click", () => {
    html.classList.toggle("temaclaro");
    html.classList.toggle("temaescuro");
});