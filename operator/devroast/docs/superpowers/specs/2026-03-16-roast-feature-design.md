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
    *   The `AnalysisContent` component calls a Server Action `performAnalysis(submissionId)`.
    *   **Logic**:
        *   Check for existing record in `analyses` table.
        *   If not present, use Vercel AI SDK + `@ai-sdk/google` to call Gemini.
        *   LLM generates `verdict`, `roastQuote`, `issues` (list), and `diff`.
        *   Save analysis to `analyses` table.
        *   Return data to client.

### 3. Data Schema (Existing)
*   **Submissions**: `submissions` table (code, language).
*   **Analyses**: `analyses` table (submissionId, score, verdict, roastQuote, issues: `AnalysisIssue[]`, diff: `AnalysisDiff`).

### 4. Error Handling
*   Server action will include `try-catch` blocks.
*   UI will display error message with a "Retry" button (triggering `performAnalysis` again).
