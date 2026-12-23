import { defineConfig } from "vite";

// Relative paths, so it works on GitHub Pages and on its own domain.
export default defineConfig({ base: "./", build: { target: "safari15" } });
