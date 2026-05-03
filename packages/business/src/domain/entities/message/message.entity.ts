import type { MessageDTO, MessageSender } from "$/domain/dtos/message";

export class MessageEntity {
  readonly id: number;
  readonly content: string;
  readonly sender: MessageSender;
  readonly createdAt: string;

  constructor(dto: MessageDTO) {
    this.id = dto.id;
    this.content = dto.content;
    this.sender = dto.sender;
    this.createdAt = dto.createdAt;
  }

  transformToDTO(): MessageDTO {
    return {
      id: this.id,
      content: this.content,
      sender: this.sender,
      createdAt: this.createdAt,
    };
  }
}
