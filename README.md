# Bistro QR - Cardápio Digital Inteligente

Projeto final para a disciplina de Desenvolvimento de Software em Nuvem (ADS/IA - Unifor).

## 🚀 Tecnologias Utilizadas

- **Front-end:** React, Vite, Axios, React Router.
- **Back-end:** Node.js, Express, Prisma ORM, JWT, Zod, Winston (Logs).
- **Banco de Dados:** PostgreSQL (Supabase).
- **Infraestrutura:** Docker (API), GitHub Actions (CI/CD).
- **Diferenciais:** Integração com Open-Meteo API (Clima), Feature Flags.

## 📦 Como Rodar o Projeto

### Back-end
1. Entre na pasta `server`.
2. Execute `npm install`.
3. Configure o arquivo `.env` com sua `DATABASE_URL`.
4. Rode `npx prisma migrate dev` para criar as tabelas.
5. Inicie com `npm run dev`.

### Front-end
1. Entre na pasta `front`.
2. Execute `npm install`.
3. Inicie com `npm run dev`.

## 🐳 Docker
Para rodar o back-end em container:
```bash
cd server
docker build -t bistro-api .
docker run -p 3001:3001 bistro-api
```

## 📄 Documentação da API
Após iniciar o servidor, a documentação Swagger estará disponível em:
`http://localhost:3001/api-docs`
