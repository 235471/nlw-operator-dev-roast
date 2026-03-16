import "server-only";
import { createTRPCContext } from "./init";
import { appRouter } from "./routers/_app";

// Direct server caller (bypass HTTP and cache)
export const serverApi = appRouter.createCaller(createTRPCContext);
