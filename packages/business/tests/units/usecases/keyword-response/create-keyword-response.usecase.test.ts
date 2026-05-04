import { CreateKeywordResponseUseCase } from "$/application/usecases/keyword-response";
import { InMemoryKeywordResponseRepository } from "$/infrastructure/adapters/in-memory";
import { beforeEach, describe, expect, it } from "@jest/globals";

let repository: InMemoryKeywordResponseRepository;

beforeEach(() => {
  repository = new InMemoryKeywordResponseRepository();
});

describe("CreateKeywordResponseUseCase", () => {
  it("should create a keyword-response pair", async () => {
    const useCase = new CreateKeywordResponseUseCase(repository);
    const result = await useCase.execute({
      keywords: ["price", "cost", "pricing"],
      response: "Our pricing starts at $9.99/month",
    });

    expect(result.keywords).toEqual(["price", "cost", "pricing"]);
    expect(result.response).toBe("Our pricing starts at $9.99/month");
    expect(result.id).toBe(1);
  });
});
