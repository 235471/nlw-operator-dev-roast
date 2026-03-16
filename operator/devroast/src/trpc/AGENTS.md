r# tRPC Development Standards

This directory contains the tRPC layer. When expanding the API, follow these guidelines:

## 1. Defining Routers
- Sub-routers should be located in `src/trpc/routers/`.
- Always import them into the root `appRouter` in `src/trpc/routers/_app.ts`.
- Use descriptive names for procedures (e.g., `getStats`, `submitCode`).

## 2. Procedures & Validation
- Use `publicProcedure` unless authentication is re-implemented.
- Always use `zod` for input validation (not applicable for queries without inputs, but mandatory for mutations).
- Keep logic inside procedures thin; delegate complex DB queries or logic to `src/lib/`.

## 3. Data Fetching Patterns

### Server Side (RSC)
For direct server calls (no hydration needed) or background tasks:
```tsx
import { serverApi } from "@/trpc/server";
const data = await serverApi.metrics.getStats();
```

### Server Side with Hydration (RSC + Client)
If the data is needed in a client component but should be prefetched:
```tsx
import { getQueryClient, trpc, HydrateClient } from "@/trpc/server";

const queryClient = getQueryClient();
await queryClient.prefetchQuery(trpc.metrics.getStats.queryOptions());

return (
  <HydrateClient>
    <MyClientComponent />
  </HydrateClient>
);
```

### Client Side
Use the hooks derived from the tRPC context:
```tsx
import { useTRPC } from "@/trpc/client";

const stats = trpc.metrics.getStats.useQuery();
```

## 4. Transformers
- We use `superjson` for seamless serialization of Dates, Sets, and Maps. Don't worry about manual serialization in procedures.
