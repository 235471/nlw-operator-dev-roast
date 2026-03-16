# Roast Analysis Flow Design Specification

**Date:** 2026-03-16
**Goal:** Implement the "roast my code" analysis feature with a smooth UX handling the LLM latency.

## Architecture: Redirect-then-Process

### 1. Submission Flow (`RoastForm`)
*   **Trigger**: User clicks "roast_my_code".
*   **Action**: A Server Action (`createSubmission`) will:
    *   Validate code input.
    *   Insert code into `submissions` table.
    *   Return `submissionId`.
*   **Redirect**: The client side navigates immediately to `/results/[submissionId]`.

### 2. Processing Page (`/results/[submissionId]`)
*   **Type**: Server Component.
*   **UX**:
    *   Wraps the core analysis content in a `Suspense` boundary.
    *   Provides a `RoastSkeleton` component (already existing/operational) as fallback.
*   **Processing**:
    *   The page renders a Client Component `AnalysisContent` within the `Suspense` boundary.
    *   `AnalysisContent` uses `trpc.analysis.performAnalysis.useQuery(submissionId)` (following the established tRPC pattern for client components) to fetch the analysis data.
    *   **Logic**:
        *   `performAnalysis` (server-side router procedure) checks for existing record in `analyses` table.
        *   If not present, call Gemini API (`gemini-3.1-flash-lite-preview`) using Vercel AI SDK (`generateText` with `output: 'object'`).
        *   **Prompt Strategy**: Detailed prompt forcing analysis of code based on **DRY**, **SOLID**, and **Clean Code** principles.
        *   **Structured Output**: Force output via JSON schema to exactly match: `score` (0-100), `verdict`, `roastQuote`, `issues` (`AnalysisIssue[]`), and `diff` (`AnalysisDiff`).
        *   Save analysis (including `score`) to `analyses` table.
        *   Return data to the client-side `useQuery` hook.

### 3. Data Schema (Existing)
*   **Submissions**: `submissions` table (code, language).
*   **Analyses**: `analyses` table (submissionId, score, verdict, roastQuote, issues: `AnalysisIssue[]`, diff: `AnalysisDiff`).

### 4. Error Handling
*   Server action will include `try-catch` blocks.
*   UI will display error message with a "Retry" button (triggering `performAnalysis` again).
