# DIO Node Projects

Monorepo com projetos desenvolvidos durante os estudos na escola [DIO (Digital Innovation One)](https://www.dio.me/). Cada módulo é uma API independente em Node.js + TypeScript, gerenciados via npm workspaces.

## Estrutura

```
dio-node-projects/
├── modules/
│   ├── champions/     # API REST de jogadores (Express)
│   ├── formula-1/     # API de F1 (Fastify)
│   └── app-flow/      # API de podcasts (Node.js puro)
├── .env.example
└── package.json
```

## Requisitos

- Node.js v22+
- npm v10+

## Configuração

1. Clone o repositório e instale as dependências:

```bash
npm install
```

2. Crie os arquivos `.env` em cada módulo. Os valores padrão já estão prontos no `.env.example` da raiz.

## Scripts

Execute cada módulo a partir da raiz:

```bash
npm run start:champions   # Champions API na porta 3000
npm run start:formula1    # Formula 1 API na porta 3333
npm run start:appflow     # App Flow API na porta 3000
```

---

## Módulos

### Champions API

API REST para gerenciamento de jogadores, desenvolvida com **Express** e **TypeScript**.

- **Framework:** Express.js
- **Porta padrão:** 3000
- **Fonte:** `modules/champions/`

Endpoints para listar e filtrar jogadores a partir de um repositório em memória.

---

### Formula 1

API para dados de Fórmula 1, desenvolvida com **Fastify** e **TypeScript**.

- **Framework:** Fastify
- **Porta padrão:** 3333
- **Fonte:** `modules/formula-1/`

---

### App Flow

API para gerenciamento e filtragem de episódios de podcasts, desenvolvida com **Node.js puro** (sem framework) e **TypeScript**.

- **Framework:** HTTP nativo do Node.js
- **Porta padrão:** 3000
- **Fonte:** `modules/app-flow/`

Suporta listagem e filtragem de episódios a partir de um arquivo JSON local.
