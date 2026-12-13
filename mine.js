const lista = document.querySelector("#lista-temas");
const campoBusca = document.querySelector("#campo-busca");
const filtroArea = document.querySelector("#filtro-area")
const btnLimpar = document.querySelector("#btn-limpar");

function aplicarFiltros() {
    
    const termo = campoBusca.value.trim().toLowerCase();
    const tema = filtroArea.value;

    const cards = lista.querySelectorAll(".card-tema");

    let visivel = 0;

    cards.forEach((card) => {

        const nome = card.querySelector("h2").textContent.toLocaleLowerCase();

        const combinaNome = nome.includes(termo)

        const combinaTema = area === "todos" || card.dataset.area === area;

        const mostrar = combinaNome && combinaTema;

        card.classList.toggle("oculto", !mostrar);

        if (mostrar) {
            visivel++
        }
    });
}

btnLimpar.addEventListener("click", () => {

    campoBusca.value = "";
    filtroArea.value = "todos";
    sessionStorage.removeItem("termoBusca")
    sessionStorage.removeItem("filtroAtual");
    aplicarFiltros();
})

campoBusca.addEventListener("input", aplicarFiltros);

filtroTema.addEventListener("change", aplicarFiltros);