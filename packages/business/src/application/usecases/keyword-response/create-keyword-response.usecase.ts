import type { CreateKeywordResponseDTO } from "$/domain/dtos/keyword-response";
import type { KeywordResponseEntity } from "$/domain/entities";
import type { KeywordResponseRepositoryInterface } from "$/infrastructure/ports";

export class CreateKeywordResponseUseCase {
  constructor(private readonly keywordResponseRepository: KeywordResponseRepositoryInterface) {}

  async execute(data: CreateKeywordResponseDTO): Promise<KeywordResponseEntity> {
    return this.keywordResponseRepository.create(data);
  }
}
