import { CreateMessageUseCase } from "$/application/usecases/message";
import { InMemoryMessageRepository } from "$/infrastructure/adapters/in-memory";
import { beforeEach, describe, expect, it } from "@jest/globals";

let repository: InMemoryMessageRepository;

beforeEach(() => {
  repository = new InMemoryMessageRepository();
});

describe("CreateMessageUseCase", () => {
  it("should create a user message", async () => {
    const useCase = new CreateMessageUseCase(repository);
    const result = await useCase.execute({ content: "Hello", sender: "user" });

    expect(result.content).toBe("Hello");
    expect(result.sender).toBe("user");
    expect(result.id).toBe(1);
    expect(result.createdAt).toBeDefined();
  });

  it("should create a bot message", async () => {
    const useCase = new CreateMessageUseCase(repository);
    const result = await useCase.execute({ content: "Hi there!", sender: "bot" });

    expect(result.content).toBe("Hi there!");
    expect(result.sender).toBe("bot");
  });
});
