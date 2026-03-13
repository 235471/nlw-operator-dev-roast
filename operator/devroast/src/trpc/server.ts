import "server-only";
import { appRouter } from "./routers/_app";
import { createTRPCContext } from "./init";

// Direct server caller (bypass HTTP and cache)
export const serverApi = appRouter.createCaller(createTRPCContext);
