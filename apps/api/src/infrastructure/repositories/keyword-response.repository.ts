import type { CreateKeywordResponseDTO } from "@chatbot-kata/business/domain/dtos/keyword-response";
import { KeywordResponseEntity } from "@chatbot-kata/business/domain/entities";
import type { KeywordResponseRepositoryInterface } from "@chatbot-kata/business/infrastructure/ports";
import { keywordResponseSchema } from "$/db/schemas";
import { D1DBRepository } from "$/infrastructure/repositories/d1-db.repository";

export class KeywordResponseRepository
  extends D1DBRepository
  implements KeywordResponseRepositoryInterface
{
  async getAll(): Promise<KeywordResponseEntity[]> {
    const rows = await this.db.query.keywordResponseSchema.findMany();

    return rows.map(
      (row) =>
        new KeywordResponseEntity({
          id: row.id,
          keywords: JSON.parse(row.keywords) as string[],
          response: row.response,
        })
    );
  }

  async create(data: CreateKeywordResponseDTO): Promise<KeywordResponseEntity> {
    const rows = await this.db
      .insert(keywordResponseSchema)
      .values({
        keywords: JSON.stringify(data.keywords),
        response: data.response,
      })
      .returning();

    const row = rows[0]!;
    return new KeywordResponseEntity({
      id: row.id,
      keywords: JSON.parse(row.keywords) as string[],
      response: row.response,
    });
  }
}
