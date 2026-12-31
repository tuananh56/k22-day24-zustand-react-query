
import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import tailwindcss from "@tailwindcss/vite";

export default defineConfig({
    base: "/k22-day24-zustand-react-query/",
  plugins: [react(), tailwindcss()],
});
