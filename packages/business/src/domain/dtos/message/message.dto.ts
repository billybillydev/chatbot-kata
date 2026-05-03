export type MessageSender = "user" | "bot";

export type MessageDTO = {
  id: number;
  content: string;
  sender: MessageSender;
  createdAt: string;
};

export type CreateMessageDTO = {
  content: string;
  sender: MessageSender;
};
