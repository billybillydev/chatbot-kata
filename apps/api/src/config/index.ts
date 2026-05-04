import type { AppBindings } from "$/config/bindings";
import "dotenv/config";

export const config = {
  allowedHost: process.env.ALLOWED_HOST,
  port: process.env.PORT,
};

export type AppContext = {
  Bindings: AppBindings;
};
