import type { CreateMessageDTO } from "$/domain/dtos/message";
import type { MessageEntity } from "$/domain/entities";
import type { MessageRepositoryInterface } from "$/infrastructure/ports";

export class CreateMessageUseCase {
  constructor(private readonly messageRepository: MessageRepositoryInterface) {}

  async execute(data: CreateMessageDTO): Promise<MessageEntity> {
    return this.messageRepository.create(data);
  }
}
