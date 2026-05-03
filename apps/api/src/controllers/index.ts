import { Hono } from "hono";
import type { AppContext } from "$/config";
import { messageApiController } from "$/controllers/message/message.controller";
import { keywordResponseApiController } from "$/controllers/keyword-response/keyword-response.controller";

export const apiController = new Hono<AppContext>()
  .route("/messages", messageApiController)
  .route("/keyword-responses", keywordResponseApiController);
