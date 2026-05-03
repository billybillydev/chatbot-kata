import type { CreateKeywordResponseDTO } from "$/domain/dtos/keyword-response";
import type { KeywordResponseEntity } from "$/domain/entities";

export interface KeywordResponseRepositoryInterface {
  getAll(): Promise<KeywordResponseEntity[]>;
  create(data: CreateKeywordResponseDTO): Promise<KeywordResponseEntity>;
}
