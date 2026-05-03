import type { KeywordResponseEntity } from "$/domain/entities";
import type { KeywordResponseRepositoryInterface } from "$/infrastructure/ports";

export class GetKeywordResponsesUseCase {
  constructor(private readonly keywordResponseRepository: KeywordResponseRepositoryInterface) {}

  async execute(): Promise<KeywordResponseEntity[]> {
    return this.keywordResponseRepository.getAll();
  }
}
