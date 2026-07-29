import { defineConfig } from "astro/config";

export default defineConfig({
  output: "static",
  site: "https://gerasimosg.github.io",
  vite: {
    preview: {
      allowedHosts: [".lhr.life"],
    },
  },
});
