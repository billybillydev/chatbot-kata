import type { AppContext } from "$/config";
import { MessageRepository } from "$/infrastructure/repositories/message.repository";
import { KeywordResponseRepository } from "$/infrastructure/repositories/keyword-response.repository";
import { GetMessagesUseCase, ProcessMessageUseCase } from "@chatbot-kata/business/application/usecases/message";
import { zValidator } from "@hono/zod-validator";
import { Hono } from "hono";
import { z } from "zod";

export const messageApiController = new Hono<AppContext>()
  .get("/", async (ctx) => {
    const repository = new MessageRepository(ctx.env.DB);
    const useCase = new GetMessagesUseCase(repository);

    const messages = await useCase.execute();
    return ctx.json(messages.map((m) => m.transformToDTO()));
  })
  .post(
    "/",
    zValidator(
      "json",
      z.object({
        content: z.string().min(1, "Message content is required"),
      })
    ),
    async (ctx) => {
      const { content } = ctx.req.valid("json");
      const messageRepository = new MessageRepository(ctx.env.DB);
      const keywordResponseRepository = new KeywordResponseRepository(ctx.env.DB);
      const useCase = new ProcessMessageUseCase(messageRepository, keywordResponseRepository);

      try {
        const result = await useCase.execute(content);
        return ctx.json({
          userMessage: result.userMessage.transformToDTO(),
          botMessage: result.botMessage.transformToDTO(),
        });
      } catch (error) {
        return ctx.json({ error: "Failed to process message" }, 500);
      }
    }
  );
