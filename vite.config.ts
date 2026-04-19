import { nitro } from "nitro/vite";
import { defineConfig } from "vite-plus";
import react from "@vitejs/plugin-react";

const isTest = process.env.VITEST === "true";

export default defineConfig({
  staged: {
    "*": "vp check --fix",
  },
  plugins: [react(), !isTest && nitro()].filter(Boolean),
  test: {
    environment: "jsdom",
    include: ["tests/**/*.test.ts", "tests/**/*.test.tsx"],
    setupFiles: ["./tests/setup.ts"],
  },
  fmt: {},
  lint: { options: { typeAware: true, typeCheck: true } },
});
