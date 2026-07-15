import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";

// https://vite.dev/config/
// NOTE: If deploying to GitHub Pages under a repo (e.g. username.github.io/shiv-kirana-store),
// change `base` below to "/shiv-kirana-store/". For Netlify/Vercel or a custom domain, keep it as "/".
export default defineConfig({
  base: "/",
  plugins: [react()],
  server: {
    port: 5173,
    open: true,
  },
  build: {
    outDir: "dist",
    sourcemap: false,
  },
});
