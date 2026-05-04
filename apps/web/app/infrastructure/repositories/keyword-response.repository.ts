import type {
  CreateKeywordResponseDTO
} from "@chatbot-kata/business/domain/dtos";
import { KeywordResponseEntity } from "@chatbot-kata/business/domain/entities";
import type { KeywordResponseRepositoryInterface } from "@chatbot-kata/business/infrastructure/ports";
import { ApiClient } from "~/lib/api-client";

export class KeywordResponseRepository implements KeywordResponseRepositoryInterface {
  constructor(private readonly apiClient: ApiClient) {}

  async getAll(): Promise<KeywordResponseEntity[]> {
    const response = await this.apiClient.keywordResponses.$get();

    if (!response.ok) {
      throw new Error("Failed to fetch keyword responses");
    }

    const keywordResponses = await response.json();

    return keywordResponses.map((keywordResponse) => new KeywordResponseEntity(keywordResponse));
  }

  async create(data: CreateKeywordResponseDTO): Promise<KeywordResponseEntity> {
    const response = await this.apiClient.keywordResponses.$post({
      json: data,
    });

    if (!response.ok) {
      throw new Error("Failed to create keyword response");
    }

    const keywordResponse = await response.json();

    return new KeywordResponseEntity(keywordResponse);
  }
}
