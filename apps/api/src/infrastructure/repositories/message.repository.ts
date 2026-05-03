import type { CreateMessageDTO } from "@chatbot-kata/business/domain/dtos/message";
import { MessageEntity } from "@chatbot-kata/business/domain/entities";
import type { MessageRepositoryInterface } from "@chatbot-kata/business/infrastructure/ports";
import { messageSchema } from "$/db/schemas";
import { D1DBRepository } from "$/infrastructure/repositories/d1-db.repository";

export class MessageRepository
  extends D1DBRepository
  implements MessageRepositoryInterface
{
  async create(data: CreateMessageDTO): Promise<MessageEntity> {
    const rows = await this.db
      .insert(messageSchema)
      .values({
        content: data.content,
        sender: data.sender,
      })
      .returning();

    const row = rows[0]!;
    return new MessageEntity({
      id: row.id,
      content: row.content,
      sender: row.sender as "user" | "bot",
      createdAt: row.createdAt,
    });
  }

  async getAll(): Promise<MessageEntity[]> {
    const rows = await this.db.query.messageSchema.findMany({
      orderBy: (messages, { asc }) => [asc(messages.id)],
    });

    return rows.map(
      (row) =>
        new MessageEntity({
          id: row.id,
          content: row.content,
          sender: row.sender as "user" | "bot",
          createdAt: row.createdAt,
        })
    );
  }
}
