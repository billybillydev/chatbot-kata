import type { CreateKeywordResponseDTO } from "$/domain/dtos/keyword-response";
import { KeywordResponseEntity } from "$/domain/entities";
import type { KeywordResponseRepositoryInterface } from "$/infrastructure/ports";

export class InMemoryKeywordResponseRepository implements KeywordResponseRepositoryInterface {
  private store: KeywordResponseEntity[] = [];
  private nextId = 1;

  async getAll(): Promise<KeywordResponseEntity[]> {
    return [...this.store];
  }

  async create(data: CreateKeywordResponseDTO): Promise<KeywordResponseEntity> {
    const entity = new KeywordResponseEntity({
      id: this.nextId++,
      keywords: data.keywords,
      response: data.response,
    });
    this.store.push(entity);
    return entity;
  }
}
