import { GetKeywordResponsesUseCase } from "$/application/usecases/keyword-response";
import { InMemoryKeywordResponseRepository } from "$/infrastructure/adapters/in-memory";
import { beforeEach, describe, expect, it } from "@jest/globals";

let repository: InMemoryKeywordResponseRepository;

beforeEach(() => {
  repository = new InMemoryKeywordResponseRepository();
});

describe("GetKeywordResponsesUseCase", () => {
  it("should return an empty list when no keyword-responses exist", async () => {
    const useCase = new GetKeywordResponsesUseCase(repository);
    const result = await useCase.execute();

    expect(result).toEqual([]);
  });

  it("should return all keyword-responses", async () => {
    await repository.create({ keywords: ["hello"], response: "Hi!" });
    await repository.create({ keywords: ["price"], response: "$9.99" });

    const useCase = new GetKeywordResponsesUseCase(repository);
    const result = await useCase.execute();

    expect(result).toHaveLength(2);
  });
});
