import { ProcessMessageUseCase } from "$/application/usecases/message";
import { InMemoryKeywordResponseRepository, InMemoryMessageRepository } from "$/infrastructure/adapters/in-memory";
import { beforeEach, describe, expect, it } from "@jest/globals";

let messageRepository: InMemoryMessageRepository;
let keywordResponseRepository: InMemoryKeywordResponseRepository;

beforeEach(() => {
  messageRepository = new InMemoryMessageRepository();
  keywordResponseRepository = new InMemoryKeywordResponseRepository();
});

describe("ProcessMessageUseCase", () => {
  it("should return a matching bot response when a keyword is found", async () => {
    await keywordResponseRepository.create({
      keywords: ["hello", "hi", "hey"],
      response: "Hello! How can I assist you today?",
    });

    const useCase = new ProcessMessageUseCase(messageRepository, keywordResponseRepository);
    const result = await useCase.execute("hello there");

    expect(result.userMessage.content).toBe("hello there");
    expect(result.userMessage.sender).toBe("user");
    expect(result.botMessage.content).toBe("Hello! How can I assist you today?");
    expect(result.botMessage.sender).toBe("bot");
  });

  it("should return a default response when no keyword matches", async () => {
    await keywordResponseRepository.create({
      keywords: ["hello", "hi"],
      response: "Hello!",
    });

    const useCase = new ProcessMessageUseCase(messageRepository, keywordResponseRepository);
    const result = await useCase.execute("random text");

    expect(result.botMessage.content).toBe(
      "I'm sorry, I don't understand. Could you try rephrasing your question?"
    );
  });

  it("should store both user and bot messages", async () => {
    await keywordResponseRepository.create({
      keywords: ["price"],
      response: "Our pricing starts at $9.99/month",
    });

    const useCase = new ProcessMessageUseCase(messageRepository, keywordResponseRepository);
    await useCase.execute("What is the price?");

    const allMessages = await messageRepository.getAll();
    expect(allMessages).toHaveLength(2);
    expect(allMessages[0]!.sender).toBe("user");
    expect(allMessages[1]!.sender).toBe("bot");
  });

  it("should match keywords case-insensitively", async () => {
    await keywordResponseRepository.create({
      keywords: ["help"],
      response: "I'm here to help!",
    });

    const useCase = new ProcessMessageUseCase(messageRepository, keywordResponseRepository);
    const result = await useCase.execute("I need HELP please");

    expect(result.botMessage.content).toBe("I'm here to help!");
  });
});
