type ChatBubbleProps = {
  content: string;
  sender: "user" | "bot";
  createdAt: string;
};

export function ChatBubble({ content, sender, createdAt }: ChatBubbleProps) {
  const isUser = sender === "user";

  return (
    <div className={`flex ${isUser ? "justify-end" : "justify-start"} mb-3`}>
      <div
        className={`max-w-[75%] rounded-2xl px-4 py-2.5 text-sm leading-relaxed shadow-sm ${
          isUser
            ? "bg-primary text-primary-foreground rounded-br-md"
            : "bg-card text-card-foreground border border-border rounded-bl-md"
        }`}
      >
        <p>{content}</p>
        <p
          className={`text-[10px] mt-1.5 ${
            isUser ? "text-primary-foreground/60" : "text-muted-foreground"
          }`}
        >
          {new Date(createdAt).toLocaleTimeString([], {
            hour: "2-digit",
            minute: "2-digit",
          })}
        </p>
      </div>
    </div>
  );
}
