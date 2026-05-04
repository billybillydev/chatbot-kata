import type { MessageEntity } from "@chatbot-kata/business/domain/entities";
import type { Dispatch, SetStateAction } from "react";
import { useState } from "react";
import { MessageRepository } from "~/infrastructure/repositories";
import { ApiClient } from "~/lib/api-client";

const messageRepository = new MessageRepository(new ApiClient());

export function useSendMessage(
  setMessages: Dispatch<SetStateAction<MessageEntity[]>>,
  setError: Dispatch<SetStateAction<string | null>>,
) {
  const [isLoading, setIsLoading] = useState(false);

  async function handleSend(content: string) {
    setIsLoading(true);
    setError(null);

    try {
      const result = await messageRepository.send(content);
      setMessages((prev) => [...prev, result.userMessage, result.botMessage]);
    } catch {
      setError("Failed to send message. Please try again.");
    } finally {
      setIsLoading(false);
    }
  }

  return { isLoading, handleSend };
}
