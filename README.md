# Portfólio · Bruna Maia

Portfólio pessoal com projetos em Power Platform (Power Apps Canvas, SharePoint e Power Automate) inspirados em processos de gestão.

**Site:** https://bruhmaia.github.io/portfolio/

## Projetos documentados

| Projeto | Página |
|---|---|
| Solicitação de Viagens | `viagens.html` |
| Gestão de Contratos | `contratos.html` |
| Gestão Orçamentária | `orcamentaria.html` |
| Apontamento de Horas | `bancohoras.html` |
| Gestão de Treinamentos | `treinamentos.html` |
| Biblioteca Pessoal | `biblioteca.html` |
| Experimentos (2048, Forca, Jogo da Velha, Snake) | `experimentos.html` e `experimentos/` |

Cada página reúne demonstração em vídeo, prints das telas, modelo de dados e as decisões técnicas do app.

## Estrutura

```
index.html              página inicial
*.html                  uma página por projeto
experimentos/           uma página por jogo
src/
  styles/               CSS por seção (home, projetos, sobre mim, contato, rodapé)
  styles/projeto-detalhe/   CSS das páginas de projeto
  javascript/           menu, navegação por seção, visualizador de telas, lightbox e diagrama de dados
  imagens/              prints e imagens
```

## Tecnologias

- HTML, CSS e JavaScript puro, sem framework e sem etapa de build
- Google Fonts (Playfair Display e DM Sans) e Font Awesome
- ScrollReveal para as animações da página inicial (desligadas quando o sistema pede movimento reduzido)
- Web3Forms para o formulário de contato
- Vídeos hospedados no Vimeo
- Publicado no GitHub Pages

Para ver localmente, basta abrir o `index.html` no navegador ou usar uma extensão como o Live Server do VS Code.

## Como este site foi feito

- **Desenvolvimento:** o código foi escrito e reestruturado com o Claude, assistente de IA da Anthropic, responsável por boa parte do HTML, do CSS e do JavaScript.
- **Minha parte:** os apps apresentados, todo o conteúdo e as decisões sobre o que mostrar e como organizar, além da revisão e dos testes de cada página.
- **Origem:** a primeira versão foi feita seguindo um tutorial de [Larissa Kich](https://www.youtube.com/watch?v=8V3mw1w6h0U). Desde então o site foi reescrito; do original ficou o uso do ScrollReveal nas animações.

Os créditos dos tutoriais usados em cada app estão no fim da página de cada projeto.

## Contato

[LinkedIn](https://www.linkedin.com/in/bruna-maia-dos-santos/) · bmaiads@gmail.com
