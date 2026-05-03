import type { CreateMessageDTO } from "$/domain/dtos/message";
import { MessageEntity } from "$/domain/entities";
import type { MessageRepositoryInterface } from "$/infrastructure/ports";

export class InMemoryMessageRepository implements MessageRepositoryInterface {
  private store: MessageEntity[] = [];
  private nextId = 1;

  async create(data: CreateMessageDTO): Promise<MessageEntity> {
    const entity = new MessageEntity({
      id: this.nextId++,
      content: data.content,
      sender: data.sender,
      createdAt: new Date().toISOString(),
    });
    this.store.push(entity);
    return entity;
  }

  async getAll(): Promise<MessageEntity[]> {
    return [...this.store];
  }
}
