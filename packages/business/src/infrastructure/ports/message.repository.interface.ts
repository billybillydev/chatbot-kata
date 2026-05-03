import type { CreateMessageDTO } from "$/domain/dtos/message";
import type { MessageEntity } from "$/domain/entities";

export interface MessageRepositoryInterface {
  create(data: CreateMessageDTO): Promise<MessageEntity>;
  getAll(): Promise<MessageEntity[]>;
}
