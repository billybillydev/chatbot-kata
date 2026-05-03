import type { MessageEntity } from "$/domain/entities";
import type { KeywordResponseRepositoryInterface, MessageRepositoryInterface } from "$/infrastructure/ports";

const DEFAULT_RESPONSE = "I'm sorry, I don't understand. Could you try rephrasing your question?";

export class ProcessMessageUseCase {
  constructor(
    private readonly messageRepository: MessageRepositoryInterface,
    private readonly keywordResponseRepository: KeywordResponseRepositoryInterface
  ) {}

  async execute(content: string): Promise<{ userMessage: MessageEntity; botMessage: MessageEntity }> {
    const userMessage = await this.messageRepository.create({
      content,
      sender: "user",
    });

    const keywordResponses = await this.keywordResponseRepository.getAll();
    const matched = keywordResponses.find((kr) => kr.matchesKeyword(content));

    const botMessage = await this.messageRepository.create({
      content: matched ? matched.response : DEFAULT_RESPONSE,
      sender: "bot",
    });

    return { userMessage, botMessage };
  }
}
