import type {
  CreateMessageDTO,
  MessageDTO,
} from "@chatbot-kata/business/domain/dtos";
import { MessageEntity } from "@chatbot-kata/business/domain/entities";
import type { MessageRepositoryInterface } from "@chatbot-kata/business/infrastructure/ports";
import { ApiClient } from "~/lib/api-client";

type ProcessMessageResultDTO = {
  userMessage: MessageDTO;
  botMessage: MessageDTO;
};

export class MessageRepository
  implements MessageRepositoryInterface
{
  constructor(private readonly apiClient: ApiClient) {}

  async create(data: CreateMessageDTO): Promise<MessageEntity> {
    const response = await this.apiClient.messages.$post({
      json: {
        content: data.content,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to create message");
    }

    const result = (await response.json()) as ProcessMessageResultDTO;
    const message =
      data.sender === "user" ? result.userMessage : result.botMessage;

    return new MessageEntity(message);
  }

  async getAll(): Promise<MessageEntity[]> {
    const response = await this.apiClient.messages.$get();

    if (!response.ok) {
      throw new Error("Failed to fetch messages");
    }

    const messages = (await response.json()) as MessageDTO[];

    return messages.map((message) => new MessageEntity(message));
  }

  async send(
    content: string,
  ): Promise<{ userMessage: MessageEntity; botMessage: MessageEntity }> {
    const response = await this.apiClient.messages.$post({
      json: {
        content,
      },
    });

    if (!response.ok) {
      throw new Error("Failed to process message");
    }

    const result = (await response.json()) as ProcessMessageResultDTO;

    return {
      userMessage: new MessageEntity(result.userMessage),
      botMessage: new MessageEntity(result.botMessage),
    };
  }
}
