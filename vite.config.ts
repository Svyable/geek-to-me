import { defineConfig } from "vite";
import react from "@vitejs/plugin-react-swc";
import path from "path";
import { publicExports } from "./src/data/publicExports";

// https://vitejs.dev/config/
export default defineConfig(() => ({
  base: "./",
  build: { outDir: "docs" },
  server: {
    host: "::",
    port: 8080,
    hmr: {
      overlay: false,
    },
  },
  plugins: [react(), {
    name: "mathematical-open-data",
    apply: "build",
    generateBundle() {
      for (const [name, data] of Object.entries(publicExports())) {
        this.emitFile({type:"asset",fileName:"data/"+name,source:JSON.stringify(data,null,2)+"\n"});
      }
    },
  }],
  resolve: {
    alias: {
      "@": path.resolve(__dirname, "./src"),
    },
  },
}));
