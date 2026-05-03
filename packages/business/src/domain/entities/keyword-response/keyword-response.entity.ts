import type { KeywordResponseDTO } from "$/domain/dtos/keyword-response";

export class KeywordResponseEntity {
  readonly id: number;
  readonly keywords: string[];
  readonly response: string;

  constructor(dto: KeywordResponseDTO) {
    this.id = dto.id;
    this.keywords = dto.keywords;
    this.response = dto.response;
  }

  matchesKeyword(input: string): boolean {
    const lowerInput = input.toLowerCase();
    return this.keywords.some((keyword) => lowerInput.includes(keyword.toLowerCase()));
  }

  transformToDTO(): KeywordResponseDTO {
    return {
      id: this.id,
      keywords: this.keywords,
      response: this.response,
    };
  }
}
