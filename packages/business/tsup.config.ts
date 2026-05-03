import { defineConfig } from "tsup";

export default defineConfig({
  clean: true,
  dts: true,
  entry: [
    "src/domain/entities/index.ts",
    "src/domain/dtos/index.ts",
    "src/infrastructure/ports/index.ts",
    "src/infrastructure/adapters/in-memory/index.ts",
    "src/application/usecases/message/index.ts",
    "src/application/usecases/keyword-response/index.ts",
  ],
  format: ["esm"],
  sourcemap: true,
  target: "esnext",
  outDir: "dist",
});
