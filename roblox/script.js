const html = document.querySelector("html");
const btnTema = document.getElementById("btn-tema");
const principal = document.getElementById("principal");
const topicos = document.querySelectorAll("#topicos a");
const Pergunta = document.getElementById("Pergunta");
const Alternativas = document.querySelectorAll(".Alternativas input");
const Respostas = document.querySelectorAll(".Alternativas span");
const form = document.querySelector("form");
const Revelar = document.getElementById("Revelar");

btnTema.addEventListener("click", () => {
    html.classList.toggle("temaclaro");
    html.classList.toggle("temaescuro");
});

topicos.forEach((topico) => {
    topico.addEventListener("click", (event) => {
        event.preventDefault();
        event.stopPropagation();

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

Dados = 
{
  "perguntas": [
    {
      "pergunta": "O que é o Roblox?",
      "alternativas": [
        "Um programa exclusivo para edição de vídeos",
        "Uma plataforma de jogos imersiva com experiências multiplayer online",
        "Um sistema operacional para computadores",
        "Uma rede social exclusivamente de mensagens",
        "Uma linguagem de programação"
      ],
      "resposta": 1
    },
    {
      "pergunta": "Qual é o nome da moeda virtual utilizada no Roblox?",
      "alternativas": [
        "Coins",
        "Roblox Points",
        "Diamonds",
        "Robux",
        "Tokens"
      ],
      "resposta": 3
    },
    {
      "pergunta": "Qual é a principal característica dos jogos do tipo Roleplay (RP)?",
      "alternativas": [
        "Resolver cálculos matemáticos",
        "Construir máquinas industriais",
        "Criar ou assumir personagens e interagir em histórias",
        "Participar exclusivamente de corridas",
        "Sobreviver a desastres naturais"
      ],
      "resposta": 2
    },
    {
      "pergunta": "Qual é a função principal dos avatares no Roblox?",
      "alternativas": [
        "Representar a identidade digital dos usuários",
        "Controlar os servidores dos jogos",
        "Criar automaticamente novos mapas",
        "Administrar as contas dos desenvolvedores",
        "Substituir a moeda virtual"
      ],
      "resposta": 0
    },
    {
      "pergunta": "Qual dos componentes do avatar permite que seus membros se articulem e se movimentem?",
      "alternativas": [
        "Geometria",
        "Malhas de gaiola",
        "Pontos de anexo",
        "Texturas",
        "Estrutura de rigging"
      ],
      "resposta": 4
    },
    {
      "pergunta": "Em que ano o Roblox foi oficialmente lançado para o público?",
      "alternativas": [
        "2004",
        "2005",
        "2006",
        "2007",
        "2011"
      ],
      "resposta": 2
    },
    {
      "pergunta": "Qual era o nome inicial do Roblox durante sua versão beta?",
      "alternativas": [
        "Block World",
        "Dynablocks.beta",
        "Roblox Classic",
        "Roblox Points",
        "Bloxcon"
      ],
      "resposta": 1
    },
    {
      "pergunta": "Qual software é utilizado para criar jogos e mundos no Roblox?",
      "alternativas": [
        "Unity",
        "Blender",
        "Visual Studio",
        "Roblox Studio",
        "Unreal Engine"
      ],
      "resposta": 3
    },
    {
      "pergunta": "Qual linguagem de programação é utilizada para desenvolver a lógica dos jogos no Roblox Studio?",
      "alternativas": [
        "Python",
        "Java",
        "C#",
        "JavaScript",
        "Luau"
      ],
      "resposta": 4
    },
    {
      "pergunta": "Qual das alternativas apresenta uma funcionalidade do modo de teste do Roblox Studio?",
      "alternativas": [
        "Experimentar multiplayer, câmera, física e iluminação",
        "Converter automaticamente jogos em vídeos",
        "Comprar Robux gratuitamente",
        "Publicar jogos sem necessidade de desenvolvimento",
        "Alterar o sistema operacional do computador"
      ],
      "resposta": 0
    }
  ]
}

const num_pergunta = Math.floor(Math.random() * Dados["perguntas"].length);

Pergunta.textContent = Dados["perguntas"][num_pergunta]["pergunta"];

Respostas.forEach((resposta, index) => {
    resposta.textContent = Dados["perguntas"][num_pergunta]["alternativas"][index];
})



Revelar.addEventListener("submit", (event) => {
    
})

form.addEventListener("submit", (event) => {
    event.preventDefault();
    event.stopPropagation();

    const selecionado = document.querySelector('.Alternativas input:checked').nextElementSibling;

    if (`resposta${Dados["perguntas"][num_pergunta]["resposta"]}` === selecionado.id) {
        selecionado.classList.add("Certo");
    } else {
        selecionado.classList.add("Errado");
        const correto = document.getElementById(`resposta${Dados["perguntas"][num_pergunta]["resposta"]}`);

        correto?.classList.add("Certo");
    }
})