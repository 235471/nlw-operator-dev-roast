import { createTRPCRouter } from "../init";
import { analysisRouter } from "./analysis";
import { metricsRouter } from "./metrics";

export const appRouter = createTRPCRouter({
  analysis: analysisRouter,
  metrics: metricsRouter,
});

export type AppRouter = typeof appRouter;
