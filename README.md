# Car Finder

Aplicação web desenvolvida como **Projeto 1** da disciplina Programação Web Fullstack (AS64A) — UTFPR, Campus Cornélio Procópio.

## Descrição

SPA (Single Page Application) em React.js que busca modelos de carros por marca (e, opcionalmente, por ano), consumindo a API pública NHTSA Vehicle API via AJAX. A interface atualiza sem recarregar a página.

## Tecnologias

- **React.js** — biblioteca principal
- **Vite** — bundler / estrutura do projeto
- **Material UI (MUI)** — biblioteca externa de componentes *(aprovada pelo professor)*
- **NHTSA Vehicle API** — API JSON pública de veículos

## Funcionalidades

- Busca por **marca** (obrigatória) e por **ano** (opcional, endpoint `getmodelsformakeyear`)
- **Validação** antes do envio (marca obrigatória, formato do ano)
- **Mensagens de erro** antes (validação local) e depois (API) do envio
- **Filtro** em tempo real dos modelos
- Estados de **carregando**, **inicial** e **erro** tratados

## Hook utilizado: `useMemo`

Em `src/components/ListaModelos.jsx`, para **filtrar e ordenar** a lista de modelos (centenas de itens). Só recalcula quando a lista ou o filtro mudam.

## Estado global: Context API

`src/contexts/CarContext.jsx` centraliza modelos, carregamento e erros.

## Estrutura

    src/
    ├── components/
    │   ├── BuscaCarro.jsx
    │   ├── CarCard.jsx
    │   ├── EstadoVazio.jsx
    │   ├── Header.jsx
    │   └── ListaModelos.jsx
    └── contexts/
        └── CarContext.jsx

## Como rodar

\`\`\`bash
npm install
npm run dev
npm run build
\`\`\`

## Deploy

https://react-projet-eight.vercel.app

## Autor

Douglas — UTFPR, Campus Cornélio Procópio