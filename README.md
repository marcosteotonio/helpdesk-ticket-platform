# Helpdesk Ticket Platform

Helpdesk Ticket Platform é um projeto full stack em Português para demonstrar arquitetura, produto e entrega pronta para produção no domínio de operações de suporte B2B.

## Problema

Organizações de operações de suporte B2B precisam de uma aplicação clara, auditável e fácil de operar. Este repositório transforma essa dor em um produto B2B com frontend responsivo, API REST, banco relacional, autenticação e documentação objetiva.

## Diferenciais técnicos

- Fila por prioridade
- SLA calculado
- Comentários internos
- Painel administrativo
- PostgreSQL com Prisma ORM
- Docker Compose para ambiente local
- API REST com Express, Helmet, CORS e Zod
- Estrutura preparada para JWT e RBAC

## Stack

React, TypeScript, Vite, Express, Prisma, PostgreSQL, Docker e Zod.

## Como rodar localmente

```bash
cp .env.example .env
docker compose up -d
npm install
npx prisma migrate dev --name init
npm run seed
npm run api
npm run dev
```

Frontend: http://localhost:5173
API: http://localhost:3333/api/health

## Arquitetura

- `src/App.tsx`: interface operacional
- `src/server`: API REST e regras de domínio
- `prisma/schema.prisma`: modelagem relacional
- `prisma/seed.ts`: massa inicial para demonstração

## Entidades principais

- Tickets
- SLAs
- Clientes
- Comentários

## Endpoints iniciais

- `GET /api/health`
- `GET /api/tickets`
- `POST /api/auth/demo-token`

## Roadmap

- Testes automatizados de API e interface
- Deploy em Render, Railway ou Fly.io
- Observabilidade com logs estruturados
- OAuth com provedor externo

## Licença

MIT
