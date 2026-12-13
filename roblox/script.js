const html = document.querySelector("html");
const btnTema = document.getElementById("btn-tema");
const principal = document.getElementById("principal");
const topicos = document.querySelectorAll("#topicos a");

btnTema.addEventListener("click", () => {
    html.classList.toggle("temaclaro");
    html.classList.toggle("temaescuro");
});

topicos.forEach((topico) => {
    topico.addEventListener("click", (event) => {
        event.preventDefault();

        const seletor = topico.getAttribute("href");
        if (!seletor || !seletor.startsWith("#")) return;

        const alvo = document.querySelector(seletor);
        if (!alvo) return;

        principal.scrollTo({
            top: alvo.offsetTop - principal.offsetTop,
            behavior: "smooth"
        });

        topicos.forEach((topico_selecionado) => {
            if (topico_selecionado === topico) {
                topico_selecionado.parentElement.classList.add("selecionado");
            } else {
                topico_selecionado.parentElement.classList.remove("selecionado");
            }
        })
    });
});
