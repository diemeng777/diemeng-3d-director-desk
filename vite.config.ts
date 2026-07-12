import { fileURLToPath } from "node:url";
import { defineConfig } from "vitest/config";
import react from "@vitejs/plugin-react";

const projectRoot = fileURLToPath(new URL(".", import.meta.url));
const modelLibraryRoot = fileURLToPath(
  new URL("../模型库/", import.meta.url),
);

export default defineConfig({
  base: "/",

  assetsInclude: [
    "**/*.fbx",
    "**/*.obj",
    "**/*.glb",
    "**/*.gltf",
  ],

  plugins: [react()],

  server: {
    fs: {
      allow: [
        projectRoot,
        modelLibraryRoot,
      ],
    },
  },

  test: {
    environment: "jsdom",
    globals: true,
    pool: "threads",
    maxWorkers: 1,
    setupFiles: "./src/test/setup.ts",
  },
});
