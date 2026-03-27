# 🍽️ Bistrô — Sistema de Pedidos via QR Code

Sistema web completo para restaurantes, permitindo que clientes façam pedidos pelo celular escaneando um QR Code na mesa, enquanto a equipe gerencia tudo pelo painel administrativo.

---

## 📸 Telas do Sistema

### Cliente (Mobile)
- Cardápio com categorias (Entradas, Pratos Principais, Bebidas, Sobremesas)
- Carrinho persistente com controle de quantidade
- Tela de confirmação do pedido

### Admin (Desktop)
- Kanban de status dos pedidos (Preparando → Pronto → Entregue)
- Gestão completa do cardápio (CRUD com fotos)
- Configuração de mesas com geração e impressão de QR Codes

---

## 🏗️ Arquitetura

```
Cliente (Mobile)          Admin (Desktop)
     │                         │
     ▼                         ▼
  Vercel (Frontend React)  ──────────
                                │
                         Railway (Backend)
                         Fastify + Prisma
                                │
                         Railway (PostgreSQL)
```

---

## 🛠️ Tecnologias

| Camada | Tecnologia |
|---|---|
| Frontend | React 18 + Vite |
| Roteamento | React Router DOM v6 |
| HTTP | Axios |
| QR Code | qrcode |
| Backend | Fastify + TypeScript |
| ORM | Prisma |
| Banco | PostgreSQL (Railway) |
| Deploy Frontend | Vercel |
| Deploy Backend | Railway |
| CI/CD | GitHub Actions |

---

## 🚀 Como rodar localmente

### Pré-requisitos
- Node.js 18+
- Backend rodando em `http://localhost:3000`

### Instalação

```bash
# 1. Clone o repositório
git clone https://github.com/seu-usuario/bistro-app.git
cd bistro-app/frontend

# 2. Instale as dependências
npm install

# 3. Configure as variáveis de ambiente
cp .env.example .env
# Edite o .env com suas URLs

# 4. Rode o projeto
npm run dev
```

Acesse: `http://localhost:5173`

---

## 🌐 Variáveis de Ambiente

Crie um arquivo `.env` na raiz do frontend:

```env
# URL do backend
VITE_API_URL=http://localhost:3000

# URL do frontend (usada para gerar QR codes)
VITE_FRONTEND_URL=http://localhost:5173
```

Em produção (Vercel), configure:
```env
VITE_API_URL=https://sua-api.up.railway.app
VITE_FRONTEND_URL=https://seu-projeto.vercel.app
```

---

## 📁 Estrutura do Projeto

```
src/
├── App.jsx                    # Raiz da aplicação
├── main.jsx                   # Ponto de entrada
├── routes.jsx                 # Definição de rotas
├── services/
│   └── api.js                 # Centralização das chamadas HTTP
├── context/
│   └── CartContext.jsx        # Estado global do carrinho
├── hooks/
│   └── useCart.js             # Lógica do carrinho
├── pages/
│   ├── CustomerMenu.jsx       # Cardápio do cliente (mobile)
│   ├── Checkout.jsx           # Bandeja / revisão do pedido
│   ├── OrderSuccess.jsx       # Confirmação de pedido enviado
│   └── admin/
│       ├── AdminLayout.jsx    # Layout com sidebar
│       ├── Dashboard.jsx      # Kanban de pedidos
│       ├── MenuManager.jsx    # Gestão do cardápio
│       └── TablesQR.jsx       # Mesas e QR Codes
└── components/
    └── admin/
        └── Sidebar.jsx        # Menu lateral admin
```

---

## 🔗 Rotas da Aplicação

| Rota | Descrição |
|---|---|
| `/?tableId=1` | Cardápio do cliente (Mesa 1) |
| `/checkout` | Bandeja com itens do pedido |
| `/sucesso` | Confirmação após finalizar pedido |
| `/admin/pedidos` | Kanban de status dos pedidos |
| `/admin/cardapio` | Gestão do cardápio |
| `/admin/mesas` | Configuração de mesas e QR Codes |

---

## 🔌 Endpoints esperados do Backend

| Método | Rota | Descrição |
|---|---|---|
| GET | `/products` | Lista todos os produtos |
| POST | `/products` | Cria produto |
| PUT | `/products/:id` | Atualiza produto |
| DELETE | `/products/:id` | Remove produto |
| GET | `/orders` | Lista todos os pedidos |
| POST | `/orders` | Cria pedido |
| PATCH | `/orders/:id` | Atualiza status do pedido |
| GET | `/tables` | Lista mesas |
| POST | `/tables` | Cria mesa |
| PUT | `/tables/:id` | Renomeia mesa |
| DELETE | `/tables/:id` | Remove mesa |

---

## 👥 Equipe

| Papel | Responsável |
|---|---|
| Arquiteta de Software + Dev Backend | [Nome da colega] |
| Dev Frontend + DevOps + Documentação | [Seu nome] |

---

## 📄 Licença

MIT
