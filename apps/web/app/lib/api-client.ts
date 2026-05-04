import { honoClientRPC } from "@chatbot-kata/hono-rpc";

export class ApiClient {
  private readonly honoRPC = honoClientRPC("/api");

  get messages() {
    return this.honoRPC.api.messages;
  }

  get keywordResponses() {
    return this.honoRPC.api["keyword-responses"];
  }
}