import type { AppContext } from "$/config";
import { KeywordResponseRepository } from "$/infrastructure/repositories/keyword-response.repository";
import { GetKeywordResponsesUseCase, CreateKeywordResponseUseCase } from "@chatbot-kata/business/application/usecases/keyword-response";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";

export const keywordResponseApiController = new Hono<AppContext>()
  .get("/", async (ctx) => {
    const repository = new KeywordResponseRepository(ctx.env.DB);
    const useCase = new GetKeywordResponsesUseCase(repository);

    const keywordResponses = await useCase.execute();
    return ctx.json(keywordResponses.map((kr) => kr.transformToDTO()));
  })
  .post(
    "/",
    zValidator(
      "json",
      z.object({
        keywords: z.array(z.string().min(1)).min(1, "At least one keyword is required"),
        response: z.string().min(1, "Response is required"),
      })
    ),
    async (ctx) => {
      const data = ctx.req.valid("json");
      const repository = new KeywordResponseRepository(ctx.env.DB);
      const useCase = new CreateKeywordResponseUseCase(repository);

      try {
        const result = await useCase.execute(data);
        return ctx.json(result.transformToDTO(), 201);
      } catch (error) {
        return ctx.json({ error: "Failed to create keyword response" }, 500);
      }
    }
  );
