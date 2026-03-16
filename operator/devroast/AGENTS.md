# 🤖 DevRoast - Agent Directives (AGENTS.md)

Este documento contém os padrões globais e diretrizes de stack do projeto **DevRoast**. Qualquer agente de IA ou desenvolvedor deve seguir estas regras ao contribuir.

## 🛠 Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Linguagem:** TypeScript
- **API Cache & State:** tRPC v11 + TanStack Query (Prefetching em RSC, Hooks em Client Components)
- **ORM:** Drizzle ORM (PostgreSQL)
- **Infraestrutura:** Docker & Docker Compose (PostgreSQL 16)
- **Estilização:** Tailwind CSS (Custom Color System, e utilitários customizados no `globals.css`)
- **Variantes de Componentes:** `tailwind-variants` (TV)
- **Linter e Formatter:** Biome (🚨 **Sempre rode `npm run lint` e `npm run format` antes de commitar**)
- **Gerenciador de Pacotes:** `npm`

## 🏗 Arquitetura & Padrões
- **Server Components by Default:** Minimize o uso de `"use client"`.
- **tRPC Data Fetching:**
  - **RSC:** Use o `serverApi` (caller direto) ou `queryClient.prefetchQuery` com `HydrateClient`.
  - **Client:** Use os hooks gerados pelo tRPC (ex: `trpc.metrics.getStats.useQuery()`).
- **Database (Drizzle):** Todas as alterações de esquema devem ser feitas em `src/lib/db/schema.ts`. Gere e aplique migrações usando os scripts `db:generate` e `db:push`.
- **Composition Pattern para UI:** Componentes complexos da pasta `src/components/ui/` (como `AnalysisCard`, `CodeBlock`, `LeaderboardEntryCard`) usam o padrão de composição (`<Component.Root>`, `<Component.Title>`, etc.).
- **SOLID e Clean Code:** Cada componente deve ter uma única responsabilidade. Funções lógicas complexas devem residir em `/lib` ou `/hooks`.

## 📁 Estrutura de Diretórios
- `/src/app`: Rotas, páginas e API Route Handlers.
- `/src/trpc`: Configuração do tRPC, routers e callers (Server/Client).
- `/src/components/ui`: Componentes base reutilizáveis.
- `/src/components/[features]`: Componentes de domínio (ex: `/landing`, `/leaderboard`).
- `/src/lib/db`: Configuração do banco, esquema e migrations.
- `/src/lib`: Helpers e mock data.
- `/planner`: Documentação de especificações e decisões técnicas.
- `/docker-compose.yml`: Definição de serviços de infra local.
