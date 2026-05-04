import { defineConfig } from "tsup";

export default defineConfig({
  clean: true,
  dts: true,
  entry: [
    "src/domain/**/*.ts",
    "src/infrastructure/**/*.ts",
    "src/application/usecases/**/*.ts",
  ],
  format: ["esm", "cjs"],
  sourcemap: true,
  target: "esnext",
  outDir: "dist",
});
