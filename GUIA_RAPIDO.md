# Guia Rápido: Bistro QR

Como as ferramentas automáticas demoraram, aqui estão os comandos manuais para você terminar a atividade.

## 1. Enviar para o GitHub
1. Crie um repositório no seu GitHub.
2. No seu terminal (dentro da pasta `unifor`), rode:
```bash
git init
git add .
git commit -m "Projeto Final Unifor"
git branch -M main
git remote add origin https://github.com/SEU_USUARIO/SEU_REPO.git
git push -u origin main
```

## 2. Rodar o Projeto
- **Back-end:** `cd server && npm install && npx prisma generate && npm run dev`
- **Front-end:** `cd front && npm install && npm run dev`

Tudo já está pronto nos arquivos `README.md` e `RELATORIO_TECNICO.md` na sua pasta.
