# Bistro QR - Cardápio Digital Inteligente

### *Uma solução moderna para restaurantes que querem sair do papel e entrar no futuro.*

<br/>

[![Node.js](https://img.shields.io/badge/Node.js-339933?style=for-the-badge&logo=nodedotjs&logoColor=white)](https://nodejs.org/)
[![TypeScript](https://img.shields.io/badge/TypeScript-7B2FBE?style=for-the-badge&logo=typescript&logoColor=white)](https://www.typescriptlang.org/)
[![React](https://img.shields.io/badge/React-6A0DAD?style=for-the-badge&logo=react&logoColor=white)](https://react.dev/)
[![PostgreSQL](https://img.shields.io/badge/PostgreSQL-8B5CF6?style=for-the-badge&logo=postgresql&logoColor=white)](https://www.postgresql.org/)
[![Docker](https://img.shields.io/badge/Docker-5B21B6?style=for-the-badge&logo=docker&logoColor=white)](https://www.docker.com/)
[![Prisma](https://img.shields.io/badge/Prisma-7C3AED?style=for-the-badge&logo=prisma&logoColor=white)](https://www.prisma.io/)

[![GitHub Actions](https://img.shields.io/badge/CI%2FCD-GitHub_Actions-9333EA?style=for-the-badge&logo=githubactions&logoColor=white)](https://github.com/features/actions)
[![License: MIT](https://img.shields.io/badge/License-MIT-a855f7?style=for-the-badge)](LICENSE)
[![Unifor](https://img.shields.io/badge/Projeto-Unifor%20EAD-6D28D9?style=for-the-badge&logo=graduation-cap)](https://www.unifor.br/)

<br/>

> *Projeto desenvolvido como atividade final da disciplina de **Desenvolvimento de Software em Nuvem** — Curso de Análise e Desenvolvimento de Sistemas / IA, Universidade de Fortaleza (Unifor).*

</div>

---

## 🧠 Sobre o Projeto

A ideia surgiu de uma pergunta simples: **por que ainda usamos papel em 2026?**

O **Cardápio Digital Inteligente** é uma aplicação web fullstack pensada para modernizar o atendimento em bares e restaurantes. O cliente chega à mesa, escaneia um **QR Code**, e já pode ver o cardápio completo, montar o próprio pedido e enviar diretamente para a cozinha — tudo pelo celular, sem precisar chamar o garçom.

Do outro lado, o restaurante tem um **painel de administração completo** para gerenciar pratos, mesas, pedidos e muito mais.

---

## ✨ Funcionalidades

### 👤 Para o Cliente (sem login necessário)
- 📱 Acesso via **QR Code** único por mesa
- 🗂️ Cardápio **organizado por categorias** (Entradas, Pratos, Bebidas, Sobremesas)
- 🛒 **Carrinho de pedidos** com suporte a observações por item (ex: *"sem cebola"*)
- 🌤️ **Sugestões inteligentes** baseadas no clima atual de Fortaleza (integração com Open-Meteo API)

### 🛠️ Para o Administrador (acesso autenticado)
- 🔐 **Login seguro** com JWT e criptografia bcrypt
- 🍕 **CRUD completo** de pratos: criar, editar, ativar/desativar sem deletar
- 📋 **Gerenciamento de mesas** com geração automática de QR Codes
- 📊 **Dashboard de pedidos** com atualização automática a cada 5 segundos
- 💳 **Fechamento de conta** e liberação de mesas
- 🚩 **Feature Flags** via variáveis de ambiente (ative funcionalidades sem re-deploy)

---

## 🏗️ Arquitetura do Sistema

```mermaid
graph TD
    A((Cliente 📱)) -->|QR Code / Browser| B[Front-end React - Vercel]
    C((Admin 💻)) -->|Browser| B
    B -->|HTTPS / REST| D[Back-end Node.js - Docker]

    subgraph "☁️ Nuvem"
        D -->|Prisma ORM| E[(Supabase - PostgreSQL)]
        D --> F[Winston Logs]
        D --> G[Swagger Docs]
    end

    D -->|API Externa| H[Open-Meteo API 🌤️]
    I[GitHub Actions CI/CD] -->|Build & Deploy| D
```

---

## 🧰 Stack Tecnológica

| Camada | Tecnologia | Motivo da Escolha |
|--------|-----------|-------------------|
| **Front-end** | React 18 + Vite | Rápido, moderno e com ecossistema enorme |
| **Back-end** | Node.js + Express + TypeScript | Tipagem forte e performance sólida |
| **Banco de Dados** | PostgreSQL (Supabase) | Serviço gerenciado, gratuito e confiável |
| **ORM** | Prisma | Migrations automáticas e tipagem de queries |
| **Autenticação** | JWT + bcryptjs | Padrão de mercado para APIs REST |
| **Validação** | Zod | Schemas de validação elegantes e seguros |
| **Logs** | Winston | Observabilidade e rastreamento de erros |
| **Docs da API** | Swagger / OpenAPI | Documentação interativa e testável |
| **Containerização** | Docker | Portabilidade e reprodutibilidade do ambiente |
| **CI/CD** | GitHub Actions | Automação de build, testes e deploy |

---

## 📁 Estrutura do Projeto

```
📦 cardapio-digital-inteligente/
├── 📂 server/                  # Back-end da aplicação
│   ├── 📂 src/
│   │   ├── 📂 controllers/     # Lógica de negócio por recurso
│   │   ├── 📂 routes/          # Definição das rotas da API
│   │   ├── 📂 middlewares/     # Autenticação JWT, validações
│   │   └── 📂 services/        # Integrações externas (clima, etc.)
│   ├── 📂 prisma/
│   │   └── schema.prisma       # Mapeamento do banco de dados
│   ├── Dockerfile              # Containerização do back-end
│   └── package.json
│
├── 📂 front/                   # Front-end React
│   ├── 📂 src/
│   │   ├── 📂 pages/           # Telas (cardápio, admin, login)
│   │   ├── 📂 components/      # Componentes reutilizáveis
│   │   └── 📂 context/         # Estado global (carrinho, auth)
│   └── package.json
│
├── 📂 .github/workflows/       # Pipelines de CI/CD
└── README.md
```

---

## 🚀 Como Rodar Localmente

### Pré-requisitos

Antes de começar, você vai precisar ter instalado:
- [Node.js](https://nodejs.org/) (v18 ou superior)
- [Docker](https://www.docker.com/) (opcional, para rodar em container)
- Uma conta no [Supabase](https://supabase.com/) para o banco de dados

### 1️⃣ Clone o repositório

```bash
git clone https://github.com/Ezequias-Sousa/Universidade-Cardapio-Digital-Inteligente.git
cd Universidade-Cardapio-Digital-Inteligente
```

### 2️⃣ Configurando o Back-end

```bash
cd server
npm install
```

Crie o arquivo de variáveis de ambiente:

```bash
# Crie um arquivo .env na pasta server com o conteúdo abaixo
DATABASE_URL="postgresql://SEU_USUARIO:SUA_SENHA@db.supabase.co:5432/postgres"
JWT_SECRET="coloque-uma-chave-secreta-forte-aqui"
PORT=3001
```

Execute as migrations e inicie o servidor:

```bash
npx prisma migrate dev --name init
npm run dev
```

> ✅ O servidor estará rodando em `http://localhost:3001`

### 3️⃣ Configurando o Front-end

```bash
# Em outro terminal, na raiz do projeto
cd front
npm install
npm run dev
```

> ✅ O front estará disponível em `http://localhost:5173`

---

## 🐳 Rodando com Docker

Se preferir não instalar nada, pode usar o Docker para subir o back-end:

```bash
cd server

# Construir a imagem
docker build -t bistro-api .

# Rodar o container
docker run -p 3001:3001 --env-file .env bistro-api
```

---

## 📖 Documentação da API

Após iniciar o servidor, a **documentação interativa** (Swagger UI) estará disponível em:

```
http://localhost:3001/api-docs
```

Lá você encontra todas as rotas documentadas, com exemplos de requisição e resposta. É possível testar os endpoints diretamente pelo navegador — sem precisar de Postman. 😄

### Principais Rotas

| Método | Rota | Descrição | Auth? |
|--------|------|-----------|-------|
| `GET` | `/api/menu` | Lista o cardápio completo | ❌ |
| `GET` | `/api/menu/:tableId` | Cardápio + sugestão climática por mesa | ❌ |
| `POST` | `/api/orders` | Cria um novo pedido | ❌ |
| `POST` | `/api/auth/login` | Autentica o administrador | ❌ |
| `GET` | `/api/orders` | Lista todos os pedidos | ✅ JWT |
| `PUT` | `/api/orders/:id` | Atualiza status do pedido | ✅ JWT |
| `POST` | `/api/items` | Adiciona item ao cardápio | ✅ JWT |
| `PUT` | `/api/items/:id` | Edita item do cardápio | ✅ JWT |
| `DELETE` | `/api/items/:id` | Remove item do cardápio | ✅ JWT |

---

## ⚙️ CI/CD com GitHub Actions

O projeto conta com uma pipeline automatizada que é disparada a cada `push` na branch `main`:

1. **Lint e Build** — verifica se o TypeScript compila sem erros
2. **Testes automatizados** — roda a suite de testes com Jest e Supertest
3. **Build da imagem Docker** — valida se o container é gerado corretamente
4. **Deploy** — envia a nova versão para o serviço de nuvem configurado

---

## 🌟 Diferenciais do Projeto

Alguns extras que foram além do requisito básico da atividade:

- 🌤️ **Sugestões por clima** — A API consulta a temperatura atual de Fortaleza e sugere pratos/bebidas adequados. Faz calor? Refrigerantes em destaque. Dia fresco? Sopas e pratos quentes sobem no ranking.
- ⚡ **Cache em memória** — Respostas da API de clima são cacheadas para evitar chamadas repetidas e reduzir latência.
- 🚩 **Feature Flags** — Funcionalidades como a barra de pesquisa no cardápio podem ser ativadas/desativadas via variável de ambiente, sem precisar fazer um novo deploy.
- 📊 **Logs estruturados com Winston** — Cada requisição e erro é registrado com contexto suficiente para debugar em produção.
- 🧪 **Testes automatizados** — Endpoints críticos cobertos por testes de integração integrados ao CI.

---

## 📌 Status do Projeto

> 🟣 **Em desenvolvimento ativo** — funcionalidades sendo ajustadas e melhoradas continuamente.

---

## 👨‍💻 Autor

Feito com muita curiosidade e algumas xícaras de café por **Ezequias Sousa**.

[![GitHub](https://img.shields.io/badge/GitHub-Ezequias--Sousa-7C3AED?style=for-the-badge&logo=github)](https://github.com/Ezequias-Sousa)

---

<div align="center">

*Projeto desenvolvido para a disciplina de **Desenvolvimento de Software em Nuvem***
*Universidade de Fortaleza — Unifor EAD · 2025*

</div>
