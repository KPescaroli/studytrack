# StudyTrack

Uma plataforma full-stack para organização de estudos e acompanhamento da evolução acadêmica.

> "Organize seus estudos. Acompanhe sua evolução."

StudyTrack é uma aplicação full-stack de ponta a ponta: cadastro de matérias, gerenciamento de tarefas
com prioridade e prazo, sessões de estudo com timer, calendário, metas semanais/mensais e estatísticas calculadas a partir dos dados armazenados no banco.
falsas.

---

## Sobre o projeto

Este projeto nasceu como parte do meu portfólio, para praticar a construção de uma aplicação
full-stack completa: modelagem de banco de dados, API REST autenticada, e uma interface que
realmente reflete o que o back-end calcula (progresso de matérias, sequência de estudos, metas
etc.), uma interface conectada aos dados e regras de negócio do back-end.

A proposta é centralizar tarefas, matérias e sessões de estudo em um único lugar, permitindo acompanhar o progresso ao longo do tempo.
de onde o tempo está indo nem de quanto já evoluiu. 

## Funcionalidades

- **Autenticação real** — cadastro, login e sessão via JWT, com senhas em hash (bcrypt).
- **Matérias** — CRUD completo, com professor, cor e descrição opcionais. Cada matéria mostra
  progresso, total de tarefas, tarefas concluídas e horas estudadas — calculados em tempo real.
- **Tarefas** — CRUD completo com prioridade (baixa/média/alta), status (pendente/em
  andamento/concluída), prazo, categoria opcional, busca, filtros (status, prioridade, matéria,
  atrasadas) e paginação.
- **Sessões de estudo** — registradas via timer (iniciar/pausar/finalizar) ou manualmente,
  vinculadas opcionalmente a uma matéria, com observações.
- **Timer de estudo** — não perde o tempo decorrido em re-renderizações do componente: o cálculo
  é feito a partir de timestamps reais (`Date.now()`), não de um contador incrementado a cada
  tick.
- **Calendário** — visão mensal com tarefas, prazos e sessões de estudo indicados por dia; clicar
  em um dia mostra os detalhes.
- **Metas** — metas semanais ou mensais de horas de estudo ou tarefas concluídas, com progresso
  calculado a partir de dados reais.
- **Dashboard** — horas estudadas na semana, tarefas concluídas/pendentes/atrasadas, progresso
  geral, meta semanal, próximas tarefas, matérias e gráfico dos últimos 7 dias.
- **Progresso** — estatísticas detalhadas: horas por dia (14 dias), tarefas concluídas por semana,
  distribuição de horas por matéria, evolução semanal e sequência de estudos (streak).
- **Tema claro/escuro** — paletas desenhadas separadamente para cada tema (não é apenas uma
  inversão de cores), com opção de seguir a preferência do sistema. A escolha persiste entre
  sessões.
- **Responsivo** — de telas grandes (1920px) a celulares; a barra lateral vira menu, tabelas viram
  cards, e formulários se adaptam.

## Tecnologias

**Frontend:** React 18, TypeScript, Vite, Tailwind CSS, React Router, TanStack Query, React Hook
Form, Zod, Recharts, Lucide React.

**Backend:** Node.js, Express, TypeScript, Prisma ORM, PostgreSQL, JWT, bcrypt, Zod, Swagger/OpenAPI.

**Qualidade:** ESLint, Prettier, Vitest, Supertest.

## Arquitetura

```
Frontend (React)  ──HTTP/JSON──▶  Backend (Express)
                                        │
                              Routes → Controllers → Services → Prisma
                                        │
                                   PostgreSQL
```

- **Routes** cuidam apenas de mapear método + caminho para um controller, aplicando os
  middlewares de autenticação e validação.
- **Controllers** cuidam da comunicação HTTP (ler `req`, montar `res`), sem regra de negócio.
- **Services** concentram as regras de negócio e o acesso ao Prisma. É aqui que vive, por exemplo,
  o cálculo de progresso de uma matéria ou da sequência de estudos.
- **Schemas** (Zod) validam body, params e query antes de chegar ao controller.
- **Middlewares** cuidam de autenticação (JWT) e de um handler de erros centralizado, que nunca
  expõe stack trace para o cliente.

No frontend, cada recurso (matérias, tarefas, sessões, metas, dashboard, estatísticas) tem uma
camada de serviço (`services/*.ts`, chamadas HTTP) e hooks do TanStack Query
(`hooks/use*.ts`) que cuidam de cache e invalidação. As páginas ficam curtas porque a lógica de
formulário, listagem e estado fica em componentes reutilizáveis (`components/ui`, `components/*`).

## Estrutura de pastas

```
studytrack/
├── backend/
│   ├── src/
│   │   ├── controllers/      # HTTP: recebem req, chamam services, respondem
│   │   ├── services/         # Regras de negócio + acesso ao Prisma
│   │   ├── routes/           # Definição das rotas e middlewares aplicados
│   │   ├── middlewares/      # auth, validate, errorHandler
│   │   ├── schemas/          # Validação com Zod
│   │   ├── docs/             # Documento OpenAPI servido em /api/docs
│   │   ├── utils/            # AppError, JWT, senha, paginação, datas
│   │   ├── lib/prisma.ts     # Instância única do Prisma Client
│   │   ├── config/env.ts     # Leitura e validação das variáveis de ambiente
│   │   ├── app.ts            # Configuração do Express (middlewares globais, rotas)
│   │   └── server.ts         # Ponto de entrada (sobe o servidor HTTP)
│   ├── prisma/
│   │   ├── schema.prisma     # Modelos: User, Subject, Task, StudySession, Goal
│   │   ├── migrations/       # Migração inicial (SQL versionado)
│   │   └── seed.ts           # Popula o banco com o usuário de demonstração
│   └── tests/                # Vitest + Supertest (auth, subjects, tasks, study sessions)
│
├── frontend/
│   └── src/
│       ├── components/       # ui/ (Button, Input, Modal…) + componentes de domínio
│       ├── pages/            # Uma pasta por rota (landing, auth, dashboard, tasks…)
│       ├── layouts/          # DashboardLayout, AuthLayout
│       ├── hooks/            # useTasks, useSubjects, useStudyTimer, etc. (TanStack Query)
│       ├── services/         # Chamadas HTTP por recurso
│       ├── contexts/         # AuthContext, ThemeContext, ToastContext
│       ├── routes/           # ProtectedRoute, PublicOnlyRoute
│       ├── types/            # Tipos TypeScript espelhando a API
│       └── utils/            # Formatação de datas/duração, helpers de calendário
│
├── package.json               # Scripts que orquestram backend + frontend juntos
└── README.md
```

## Banco de dados

PostgreSQL, modelado com Prisma. Cinco modelos principais:

```
User
 ├── Subject[]        (matérias)
 ├── Task[]           (tarefas)
 ├── StudySession[]   (sessões de estudo)
 └── Goal[]           (metas)

Subject
 ├── Task[]
 └── StudySession[]
```

Pontos importantes do schema:

- Toda tabela de dados do usuário tem uma foreign key `userId`, e todo acesso no backend passa
  por um filtro `where: { userId, ... }` — nenhuma query busca um recurso só pelo `id` sem também
  checar o dono. Isso é testado explicitamente (ver seção Testes).
- Excluir uma matéria não apaga as tarefas e sessões vinculadas — elas ficam sem matéria
  (`onDelete: SetNull`), já que a informação da tarefa em si continua válida.
- Excluir um usuário apaga em cascata tudo que é dele (`onDelete: Cascade`).
- `Priority`, `TaskStatus`, `GoalType` e `GoalPeriod` são enums do Postgres, não strings livres.
- Índices em `userId`, `subjectId`, `(userId, status)` e `(userId, dueDate)` para as consultas mais
  comuns (listagem de tarefas, agregações do dashboard).

## API

A API é organizada por recurso, todos os endpoints privados exigem
`Authorization: Bearer <token>`:

```
POST   /api/auth/register
POST   /api/auth/login
POST   /api/auth/forgot-password
GET    /api/auth/me

PUT    /api/users/me
PUT    /api/users/me/password

GET    /api/subjects
POST   /api/subjects
GET    /api/subjects/:id
PUT    /api/subjects/:id
DELETE /api/subjects/:id

GET    /api/tasks              (?status, priority, subjectId, search, dueDate, page, limit…)
POST   /api/tasks
GET    /api/tasks/:id
PUT    /api/tasks/:id
PATCH  /api/tasks/:id/complete
DELETE /api/tasks/:id

GET    /api/study-sessions
POST   /api/study-sessions
DELETE /api/study-sessions/:id

GET    /api/goals
POST   /api/goals
PUT    /api/goals/:id
DELETE /api/goals/:id

GET    /api/dashboard
GET    /api/statistics
```

Respostas seguem sempre o mesmo formato:

```json
{ "success": true, "data": { } }
{ "success": false, "message": "A tarefa precisa ter um título." }
```

Listagens paginadas retornam `{ "success": true, "data": [...], "meta": { "total", "page", "limit", "totalPages" } }`.

A documentação interativa (Swagger UI) fica disponível em **http://localhost:3333/api/docs**
depois de subir o backend.

## Melhorias futuras

- Envio real de email na recuperação de senha (hoje o endpoint existe e responde corretamente,
  mas sem um provedor de email configurado o "envio" só é registrado no log do servidor —
  documentado no código).
- Fluxo completo de redefinição de senha por token (`/reset-password/:token`).
- Notificações de prazos próximos.
- Exportação de relatórios de progresso em PDF.
- Testes E2E (Playwright/Cypress) cobrindo o fluxo completo pela interface.
- Visões de semana e dia no calendário (hoje a visão principal é mensal).

## Autor

Projeto de portfólio desenvolvido por Kauã Pescaroli para praticar arquitetura full-stack, modelagem de dados e
construção de interfaces orientadas a dados reais.
