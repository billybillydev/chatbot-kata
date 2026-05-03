import { honoClientRPC } from "@chatbot-kata/hono-rpc";

export const api = honoClientRPC(
  typeof window !== "undefined" ? window.location.origin : "http://localhost:8787"
);
