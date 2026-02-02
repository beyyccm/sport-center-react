import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// If you deploy to GitHub Pages, set base to "/REPO_NAME/"
export default defineConfig({
  plugins: [react()],
});
