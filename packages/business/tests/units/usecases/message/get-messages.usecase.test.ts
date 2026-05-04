import { GetMessagesUseCase } from "$/application/usecases/message";
import { InMemoryMessageRepository } from "$/infrastructure/adapters/in-memory";
import { beforeEach, describe, expect, it } from "@jest/globals";

let repository: InMemoryMessageRepository;

beforeEach(() => {
  repository = new InMemoryMessageRepository();
});

describe("GetMessagesUseCase", () => {
  it("should return an empty list when no messages exist", async () => {
    const useCase = new GetMessagesUseCase(repository);
    const result = await useCase.execute();

    expect(result).toEqual([]);
  });

  it("should return all messages", async () => {
    await repository.create({ content: "Hello", sender: "user" });
    await repository.create({ content: "Hi!", sender: "bot" });

    const useCase = new GetMessagesUseCase(repository);
    const result = await useCase.execute();

    expect(result).toHaveLength(2);
    expect(result[0]!.sender).toBe("user");
    expect(result[1]!.sender).toBe("bot");
  });
});
