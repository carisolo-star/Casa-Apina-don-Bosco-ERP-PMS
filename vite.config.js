import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

export default defineConfig({
  plugins: [react()],
  resolve: {
    alias: {
      "@": "/src"   // ← qui i due punti sono corretti, niente virgole sbagliate
    }
  }
});
