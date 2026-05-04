import { Hono } from "hono";
import type { AppContext } from "$/config";
import { messageApiController } from "$/controllers/message/message.controller";
import { keywordResponseApiController } from "$/controllers/keyword-response/keyword-response.controller";
import { cors } from "hono/cors";

export const app = new Hono<AppContext>();

const routes = app
  .basePath("/api")
  .use("*", cors())
  .route("/messages", messageApiController)
  .route("/keyword-responses", keywordResponseApiController);

export type ApiRoutes = typeof routes;
