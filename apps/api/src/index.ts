import { Hono } from "hono";
import { cors } from "hono/cors";
import type { AppContext } from "$/config";
import { apiController } from "$/controllers";

const app = new Hono<AppContext>()
  .use("*", cors())
  .route("/api", apiController);

export type ApiRoutes = typeof app;
export default app;
