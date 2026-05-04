import { Hono } from "hono";
import type { AppContext } from "$/config";
import { messageApiController } from "$/controllers/message/message.controller";
import { keywordResponseApiController } from "$/controllers/keyword-response/keyword-response.controller";
import { cors } from "hono/cors";

export const app = new Hono<AppContext>();

const routes = app
  .use("*", (c, next) => {
    if (c.req.path.startsWith("/api")) {
      return next();
    }
    // SPA redirect to /index.html
    const requestUrl = new URL(c.req.raw.url);
    return c.env.ASSETS.fetch(new URL("/index.html", requestUrl.origin));
  })
  .basePath("/api")
  .use("*", cors())
  .route("/messages", messageApiController)
  .route("/keyword-responses", keywordResponseApiController);

export type ApiRoutes = typeof routes;
