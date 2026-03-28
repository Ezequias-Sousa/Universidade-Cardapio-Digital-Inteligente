# Relatório Técnico – Atividade Final Unifor-EAD
**Curso:** Análise e Desenvolvimento de Sistemas / Inteligência Artificial  
**Projeto:** Bistro QR - Cardápio Digital em Nuvem

## 1. Visão Geral do Sistema
O sistema visa modernizar o autoatendimento em bares e restaurantes através de uma aplicação web escalável. Utiliza QR Codes em mesas para que clientes realizem pedidos diretamente de seus dispositivos móveis, eliminando a dependência imediata de um garçom e acelerando o giro das mesas.

## 2. Diagrama de Arquitetura em Nuvem
```mermaid
graph TD
    User((Cliente)) -->|Browser| Front[Front-end React - Vercel/Netlify]
    Admin((Equipe Restaurante)) -->|Browser| Front
    Front -->|HTTPS/REST| API[Back-end Node.js - Render/Railway]
    subgraph "Nuvem (Container Docker)"
        API -->|ORM Prisma| DB[(Supabase - PostgreSQL)]
    end
    API -->|Logs| Winston[Winston Logs]
    API -->|Docs| Swagger[OpenAPI/Swagger]
    API -->|Ext API| Weather[Open-Meteo API]
```

## 3. Tecnologias e Serviços Utilizados
- **Front-end:** React 18 com Vite, Axios e Context API para estado global.
- **Back-end:** Node.js (TypeScript) com framework Express.
- **Banco de Dados:** PostgreSQL hospedado no Supabase (Serviço Gerenciado).
- **Segurança:** Autenticação via JWT (JSON Web Tokens) e criptografia de senhas com bcryptjs.
- **Validação:** Uso de Zod para garantir que dados de entrada estejam no formato correto.
- **Docker:** Containerização do back-end para portabilidade.

## 4. Estratégia de Deploy e CI/CD
A estratégia adotada foca em automação total (DevOps):
- **CI (Integração Contínua):** GitHub Actions configurado para rodar o build do projeto e validar a imagem Docker a cada commit.
- **CD (Entrega Contínua):** Deploy automático configurado via Webhooks para serviços de nuvem como Render ou Railway no push para a branch principal.

## 5. Papéis e Contribuições da Equipe (Identidades Sugeridas)
- **Arquiteto de Nuvem:** Definição da estrutura Docker e Banco de Dados.
- **Dev Back-end:** Implementação da API REST, Prisma e Seguranças.
- **Dev Front-end:** Criação da interface responsiva e lógica de carrinho.
- **Engenheiro DevOps:** Configuração de CI/CD e monitoramento.
- **Qualidade/Testes:** Implementação de validações Zod e logs Winston.

## 6. Dificuldades Encontradas e Soluções
- **Dificuldade:** Sincronização em tempo real dos pedidos no Dashboard sem WebSockets.
- **Solução:** Implementação de um polling eficiente no Dashboard administrativo que atualiza a lista de pedidos a cada 5 segundos, garantindo agilidade sem sobrecarregar o servidor.

## 7. Diferenciais Implementados (Bônus)
- **Integração Inteligente:** Uso da API Open-Meteo para sugestões dinâmicas baseadas no clima de Fortaleza.
- **Performance:** Implementação de **Cache em Memória** para reduzir latência e consumo de APIs externas.
- **Configuração Dinâmica:** Suporte a **Feature Flags** (via env) para habilitar funcionalidades como a barra de pesquisa sem re-deploy.
- **Monitoramento:** Logs estruturados com Winston para observabilidade.
- **Automação de QA:** Suite de testes automatizados com Jest/Supertest integrada ao fluxo de CI/CD.
