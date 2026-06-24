import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";

export default defineConfig({
  plugins: [
    react(),
    federation({
      name: "shell",
      filename: "remoteEntry.js",
      exposes: {
        "./store": "./src/store/index.js"
      },
      remotes: {
        surface: "http://localhost:3001/assets/remoteEntry.js",
        validate: "http://localhost:3002/assets/remoteEntry.js"
      },
      shared: ["react", "react-dom", "react-router-dom", "react-redux", "@reduxjs/toolkit"]
    })
  ],
  build: {
    target: "esnext"
  }
});
