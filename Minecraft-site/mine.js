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

        const combinaTema = tema === "todos" || card.dataset.area === tema;

        const mostrar = combinaNome && combinaTema;

        card.classList.toggle("oculto", !mostrar);

        if (mostrar) {
            visivel++
        }
    });
    
    const mensagem = document.querySelector("#mensagem");

    mensagem.textContent = visivel === 0 ? "Nenhum tema encontrado." : `${visivel} tema(s) encontrados.`;
}

btnLimpar.addEventListener("click", () => {

    campoBusca.value = "";
    filtroArea.value = "todos";
    sessionStorage.removeItem("termoBusca")
    sessionStorage.removeItem("filtroAtual");
    aplicarFiltros();


})

campoBusca.addEventListener("input", aplicarFiltros);

filtroArea.addEventListener("change", aplicarFiltros);

lista.addEventListener("click", (event) => {
    
    const btn = event.target.closest("button");

    if (!btn || btn.dataset.acao !== "detalhes") {
        return;
    }

    const cartao = btn.closest(".card-tema");

    if (btn.dataset.acao === "detalhes") {

        const detalhes = cartao.querySelector(".detalhes-ocultos");

        detalhes.classList.toggle("oculto")
        cartao.classList.toggle("expandido");

        btn.textContent = detalhes.classList.contains("oculto")
            ? "Ver detalhes"
            : "Ocultar detalhes";
    }
})