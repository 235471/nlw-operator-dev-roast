# Roast Feature Implementation Plan

> **For agentic workers:** REQUIRED: Use superpowers:subagent-driven-development or superpowers:executing-plans to implement this plan. Steps use checkbox (`- [ ]`) syntax for tracking.

**Goal:** Implement the "roast my code" analysis feature with a smooth UX handling the LLM latency.

**Architecture:** Use a "Redirect-then-Process" flow. `RoastForm` creates a `submission` record and redirects to `/results/[submissionId]`. The results page uses a `Suspense` boundary and `AnalysisContent` (a Client Component using tRPC `useQuery`) to trigger a server-side analysis that uses the Vercel AI SDK (`generateText` with `output: 'object'`) and Google Gemini (`gemini-3.1-flash-lite-preview`) to perform a code analysis based on DRY, SOLID, and Clean Code principles.

**Tech Stack:** Next.js (App Router, Server Actions, Suspense), tRPC v11, TanStack Query, Vercel AI SDK, Zod, Drizzle ORM.

---

## Chunk 1: Database & API Setup

### Task 1: Create Analysis Router and Server Actions

**Files:**
- Create: `src/trpc/routers/analysis.ts`
- Modify: `src/trpc/routers/_app.ts`

- [ ] **Step 1: Define Zod schemas for analysis**
Define `AnalysisIssue` and `AnalysisDiff` schemas for Zod.

- [ ] **Step 2: Implement `createSubmission` Server Action**
- [ ] **Step 3: Implement `performAnalysis` tRPC procedure**
Use `generateText` with `output: 'object'`.

- [ ] **Step 4: Register router in `_app.ts`**

- [ ] **Step 5: Run linter**
Run: `npm run lint`

- [ ] **Step 6: Commit**
```bash
git add src/trpc/routers/analysis.ts src/trpc/routers/_app.ts
git commit -m "feat: add analysis server actions and router"
```

## Chunk 2: Frontend Implementation

### Task 2: Implement Analysis UI

**Files:**
- Modify: `src/components/landing/roast-form.tsx`
- Create: `src/app/results/[submissionId]/page.tsx`
- Create: `src/components/results/analysis-content.tsx`
- Create: `src/components/results/analysis-card.tsx`

- [ ] **Step 1: Update `RoastForm` to redirect to `/results/[submissionId]`**
- [ ] **Step 2: Implement `results/[submissionId]/page.tsx`**
Ensure `Suspense` boundary and `LeaderboardTableSkeleton` usage.

- [ ] **Step 3: Implement `AnalysisContent` client component**
Use `trpc.analysis.performAnalysis.useQuery(submissionId)`.

- [ ] **Step 4: Commit**
```bash
git add src/components/landing/roast-form.tsx src/app/results/[submissionId]/page.tsx src/components/results/analysis-content.tsx src/components/results/analysis-card.tsx
git commit -m "feat: add roast results UI and client-side analysis trigger"
```

## Chunk 3: Verification

- [ ] **Step 1: Test Submission Flow**
- [ ] **Step 2: Test Analysis Processing and Rendering**
- [ ] **Step 3: Verify LLM Output against Zod Schema**
- [ ] **Step 4: Run linter**
Run: `npm run lint`
- [ ] **Step 5: Final Commit**
```bash
git commit -m "feat: complete roast feature implementation"
```
