import { GetMessagesUseCase } from "@chatbot-kata/business/application/usecases/message";
import type { MessageEntity } from "@chatbot-kata/business/domain/entities";
import { useEffect, useState } from "react";
import { MessageRepository } from "~/infrastructure/repositories";
import { ApiClient } from "~/lib/api-client";

const messageRepository = new MessageRepository(new ApiClient());

export function useLoadMessages() {
  const [messages, setMessages] = useState<MessageEntity[]>([]);
  const [error, setError] = useState<string | null>(null);

  useEffect(() => {
    async function loadMessages() {
      try {
        const useCase = new GetMessagesUseCase(messageRepository);
        const data = await useCase.execute();
        setMessages(data);
      } catch {
        setError("Failed to load messages.");
      }
    }
    loadMessages();
  }, []);

  return { messages, setMessages, error, setError };
}
