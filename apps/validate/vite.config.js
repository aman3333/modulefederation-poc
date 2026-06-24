import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "validate",
      filename: "remoteEntry.js",
      exposes: {
        "./ValidateApp": "./src/ValidateApp.jsx"
      },
      remotes: {
        shell: "http://localhost:3000/assets/remoteEntry.js"
      },
      shared: ["react", "react-dom", "react-router-dom", "react-redux"]
    })
  ],
  build: {
    target: "esnext"
  }
});
