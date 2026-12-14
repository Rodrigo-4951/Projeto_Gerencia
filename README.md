# Jogos Onlines

Projeto desenvolvido para a disciplina de **Gerência de Configuração e Mudanças** do IFPB. O objetivo é praticar o trabalho colaborativo com Git e Git Flow por meio da criação de um site que apresenta diferentes estilos de jogos online.

O site reúne páginas sobre jogos competitivos, casuais e mistos, com foco em League of Legends, Minecraft e Roblox.

## Acesso ao site

O projeto está publicado no GitHub Pages e pode ser acessado pelo link:

**[https://rodrigo-4951.github.io/Projeto_Gerencia/index.html](https://rodrigo-4951.github.io/Projeto_Gerencia/index.html)**

## Conteúdo

- [Objetivo do projeto](#objetivo-do-projeto)
- [Páginas disponíveis](#paginas-disponiveis)
- [Tecnologias utilizadas](#tecnologias-utilizadas)
- [Estrutura do projeto](#estrutura-do-projeto)
- [Como executar](#como-executar)
- [Contribuidores](#contribuidores)
- [Links úteis](#links-uteis)

## Objetivo do projeto

Este repositório foi criado para a segunda atividade da disciplina e tem como finalidade:

- aplicar o controle de versões com Git;
- utilizar fluxos de trabalho colaborativos, como branches e pull requests;
- organizar a contribuição de três desenvolvedores;
- construir uma página web estática responsiva;
- integrar HTML, CSS e JavaScript em módulos independentes.

## Páginas disponíveis

| Página | Conteúdo |
| --- | --- |
| [Página inicial](index.html) | Apresenta os três tipos de jogos e os botões de acesso. |
| [League of Legends](competitivo/competitivo.html) | Guia visual sobre o gênero competitivo, partidas, mapas e ranques. |
| [Minecraft](Minecraft-site/Minecraft.html) | Busca e filtro dos modos Aventura, Criativo e Sobrevivência. |
| [Roblox](roblox/index.html) | Informações sobre a plataforma, personalização de avatares e um quiz interativo. |

> A página inicial contém os links principais do projeto. O projeto também pode ser aberto diretamente por meio de cada arquivo HTML listado acima.

## Tecnologias utilizadas

- **HTML5**: estrutura semântica das páginas.
- **CSS3**: layout, temas claro/escuro, responsividade e animações.
- **JavaScript**: interação, filtros, quiz, reprodução de áudio e troca de tema.
- **Git**: controle de versões.
- **GitHub**: hospedagem do código, branches e colaboração.
- **Git Flow**: organização das entregas e das alterações.
- **Arquivos de mídia**: imagens, ícones e músicas utilizadas nas interfaces.

## Estrutura do projeto

```text
Projeto_Gerencia/
├── index.html          # Página inicial
├── style.css           # Estilos da página inicial
├── script.js           # Controle de áudio da página inicial
├── imagens/            # Imagens e ícones compartilhados
├── musica/             # Áudio da página inicial
├── competitivo/
│   ├── competitivo.html
│   ├── style.css
│   ├── script.js
│   ├── imagens/
│   └── musica/
├── Minecraft-site/
│   ├── Minecraft.html
│   ├── mine.css
│   └── mine.js
└── roblox/
    ├── index.html
    ├── style.css
    ├── script.js
    └── src/
```

## Como executar

Não é necessário instalar dependências ou configurar um servidor.

1. Clone o repositório:

   ```bash
   git clone https://github.com/Rodrigo-4951/Projeto_Gerencia.git
   ```

2. Entre na pasta do projeto:

   ```bash
   cd Projeto_Gerencia
   ```

3. Abra o arquivo `index.html` no navegador.

Também é possível executar o projeto com a extensão **Live Server** do VS Code.

## Contribuidores

- **José Miguel Sena Antunes** - [Jmiguelsena156](https://github.com/Jmiguelsena156)
- **Pedro Cartaxo Dantas** - [Pedrocartaxo](https://github.com/pedrocartaxo598-eng)
- **Rodrigo Cardoso Leite** - [Rodrigo-4951](https://github.com/Rodrigo-4951)

Cada participante desenvolveu uma parte da página:

- José Miguel colaborou com o desenvolvimento da página do jogo misto.
- Pedro Cartaxo contribuiu com o desenvolvimento da página do jogo casual.
- Rodrigo Cardoso participou da organização, criação da página do jogo competitivo.

## Links úteis

- [Repositório no GitHub](https://github.com/Rodrigo-4951/Projeto_Gerencia)
- [Documentação do Git](https://git-scm.com/doc)
- [GitHub Flow](https://docs.github.com/pt/get-started/using-github/github-flow)
- [Sobre arquivos README](https://docs.github.com/pt/repositories/managing-your-repositorys-settings-and-features/customizing-your-repository/about-readmes)
- [Referência de HTML](https://developer.mozilla.org/pt-BR/docs/Web/HTML)
- [Referência de CSS](https://developer.mozilla.org/pt-BR/docs/Web/CSS)
- [Referência de JavaScript](https://developer.mozilla.org/pt-BR/docs/Web/JavaScript)
