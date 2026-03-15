# Mateus Lins | Backend Developer Portfolio

Portfólio profissional desenvolvido para apresentar Mateus como um backend developer em formação com experiência prática, foco em APIs, integração entre sistemas e evolução arquitetural.

O projeto foi construído com uma interface premium em dark mode, animações sutis, layout responsivo e integração com o GitHub para exibir projetos e estatísticas de forma dinâmica.

## Visão Geral

Este portfólio foi pensado para comunicar:

- posicionamento profissional forte para oportunidades em backend
- experiência prática com contexto real de engenharia
- foco em APIs REST, modelagem de regras de negócio e integração entre sistemas
- cuidado com apresentação visual, performance e clareza técnica

## Principais Recursos

- Hero com identidade visual técnica e composição 3D
- seção "Sobre mim" com fotos pessoais e apresentação profissional
- cards de competências técnicas com logos reais das tecnologias
- vitrine de projetos principais a partir do GitHub
- painel de estatísticas do GitHub com modo de contingência para rate limit
- seção explicando abordagem de desenvolvimento de sistemas
- roadmap de estudos técnicos
- contato profissional com email e LinkedIn

## Stack

- React 19
- TypeScript
- Vite
- Tailwind CSS
- Simple Icons
- CSS customizado para efeitos visuais, glassmorphism e animações

## Execução Local

### Pré-requisitos

- Node.js 18+ recomendado
- npm

### Instalação

```bash
npm install
```

### Ambiente de desenvolvimento

```bash
npm run dev
```

Por padrão, o Vite sobe o projeto em:

```bash
http://localhost:5173
```

## Scripts

```bash
npm run dev
```

Inicia o servidor de desenvolvimento.

```bash
npm run build
```

Gera a versão de produção em `dist/`.

```bash
npm run lint
```

Executa a validação estática com ESLint.

```bash
npm run preview
```

Abre a build de produção localmente para conferência.

## Deploy

O projeto está hospedado em **Cloudflare Pages**.

Configuração recomendada de build no Cloudflare:

- Build command: `npm run build`
- Build output directory: `dist`

Como o projeto é frontend estático com consumo da API pública do GitHub no cliente, não há necessidade de backend dedicado para publicação básica.

## Integração com GitHub

O portfólio consome dados públicos do perfil do GitHub para preencher:

- projetos principais
- estatísticas gerais
- atividade recente
- distribuição de linguagens

Para evitar quebra de experiência quando a API pública do GitHub retorna `403` por rate limit, o projeto possui:

- modo de contingência
- cache local do último carregamento bem-sucedido
- fallback embutido para projetos e estatísticas principais

## Estrutura do Projeto

```text
portfolio/
├── public/
│   └── images/
├── src/
│   ├── components/
│   │   ├── ActivityHeatmap.tsx
│   │   ├── BackgroundFX.tsx
│   │   ├── GitHubRepoCard.tsx
│   │   ├── Hero3D.tsx
│   │   ├── Section.tsx
│   │   └── TechIcon.tsx
│   ├── App.tsx
│   ├── data.ts
│   ├── github.ts
│   ├── main.tsx
│   └── styles.css
├── index.html
├── package.json
└── README.md
```

## Organização Técnica

- `src/App.tsx`
  Composição principal da aplicação e renderização das seções.

- `src/data.ts`
  Conteúdo textual, links, listas técnicas e configuração das seções.

- `src/github.ts`
  Camada de integração com a API do GitHub, cache e fallback.

- `src/components/`
  Componentes visuais reutilizáveis do portfólio.

- `src/styles.css`
  Sistema visual customizado com Tailwind e classes utilitárias próprias.

## Objetivo do Projeto

Mais do que um site pessoal, este projeto foi estruturado para funcionar como uma peça de posicionamento profissional: uma interface que comunica maturidade, potencial técnico e direção clara para engenharia backend.

## Contato
- Mateus de Lima Lins Prestes
- Backend Developer
- GitHub: https://github.com/TeuzLins
- LinkedIn: [https://www.linkedin.com/in/mateus-de-lima-lins-prestes/](https://www.linkedin.com/in/mateus-de-lima-lins-prestes-304a812b7/)

<td align="center"><a href="https://github.com/TeuzLins"><img style="border-radius: 50%;" src="https://github.com/TeuzLins.png" width="100px;" alt=""/><br /><sub><b>Teuz Lins </b></sub></a><br /><a href="https://github.com/russo313" title="Rocketseat"> - Backend Developer</a></td>
                              </tr>
                                    <tr>
