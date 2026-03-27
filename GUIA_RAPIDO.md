# Guia Rápido: Bistro QR

Como as ferramentas automáticas demoraram, aqui estão os comandos manuais para você terminar a atividade.

## 1. Enviar para o GitHub
1. Crie um repositório# Conectar ao seu GitHub (URL específica fornecida)

No seu terminal (dentro da pasta `unifor`), rode os comandos:
```bash
# Caso o remote ainda não tenha sido adicionado:
git remote add origin git@github:Ezequias-Sousa/UNIFOR---Universidade-de-Fortaleza.git

# Enviar para o GitHub
git push -u origin main
```

## 3. Executar SEM permissão de Administrador (Nuvem)

Como você não tem permissão de administrador, a melhor forma de rodar e testar é usando o **GitHub Codespaces**:

1. Entre no seu repositório no site do **GitHub**.
2. Clique no botão verde **"< > Code"**.
3. Escolha a aba **"Codespaces"** e clique em **"Create codespace on main"**.
4. Vai abrir um editor no seu navegador com tudo instalado!
5. No terminal lá embaixo, você **PRECISA** entrar em cada pasta:

   **Para o Front-end:**
   ```bash
   cd front
   npm install
   npm run dev
   ```

   **Para o Back-end (em um novo terminal):**
   ```bash
   cd server
   npm install
   npx prisma generate
   npm start
   ```

Isso vai gerar um link para você ver o sistema funcionando direto na nuvem! ☁️✨
