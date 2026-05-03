import type { MessageEntity } from "$/domain/entities";
import type { MessageRepositoryInterface } from "$/infrastructure/ports";

export class GetMessagesUseCase {
  constructor(private readonly messageRepository: MessageRepositoryInterface) {}

  async execute(): Promise<MessageEntity[]> {
    return this.messageRepository.getAll();
  }
}
