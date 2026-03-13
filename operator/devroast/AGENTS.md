# 🤖 DevRoast - Agent Directives (AGENTS.md)

Este documento contém os padrões globais e diretrizes de stack do projeto **DevRoast**. Qualquer agente de IA ou desenvolvedor deve seguir estas regras ao contribuir.

## 🛠 Tech Stack
- **Framework:** Next.js 16 (App Router)
- **Linguagem:** TypeScript
- **Estilização:** Tailwind CSS (Custom Color System, e utilitários customizados no `globals.css`)
- **Variantes de Componentes:** `tailwind-variants` (TV)
- **Linter e Formatter:** Biome (🚨 **Sempre rode `npm run lint` e `npm run format` antes de commitar**)
- **Gerenciador de Pacotes:** `npm`

## 🏗 Arquitetura & Padrões
- **Server Components by Default:** Minimize o uso de `"use client"`. Use apenas em componentes de folha que precisem de estados (useState) ou interatividade imediata no DOM.
- **Composition Pattern para UI:** Componentes complexos da pasta `src/components/ui/` (como `AnalysisCard`, `CodeBlock`, `LeaderboardEntryCard`) usam o padrão de composição (`<Component.Root>`, `<Component.Title>`, etc.) em vez de receberem excesso de props. Siga este padrão para novos componentes reutilizáveis baseados em slots.
- **SOLID e Clean Code:** Cada componente deve ter uma única responsabilidade. Funções lógicas complexas devem residir em `/lib` ou `/hooks`.

## 📁 Estrutura de Diretórios
- `/src/app`: Rotas e páginas (App Router).
- `/src/components/ui`: Componentes base, botões, modais, cartões (reutilizáveis).
- `/src/components/[features]`: Componentes específicos de domínio (ex: `/landing`, `/leaderboard`, `/results`).
- `/src/lib`: Funções auxiliares, mock data e tokens.
