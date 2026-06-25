import { defineConfig } from "vite";
import react from "@vitejs/plugin-react";
import federation from "@originjs/vite-plugin-federation";
import path from "node:path";

export default defineConfig(({ mode }) => {
  const isDev = mode === "development";

  return {
    plugins: [
      react(),
      federation({
        name: "shell",
        filename: "remoteEntry.js",
        exposes: {
          "./store": "./src/store/index.js"
        },
        remotes: isDev
          ? {}
          : {
              surface: "http://localhost:3001/assets/remoteEntry.js",
              validate: "http://localhost:3002/assets/remoteEntry.js"
            },
        shared: ["react", "react-dom", "react-router-dom", "react-redux", "@reduxjs/toolkit"]
      })
    ],
    resolve: {
      alias: isDev
        ? {
            "surface/SurfaceApp": path.resolve(__dirname, "../surface/src/SurfaceApp.jsx"),
            "validate/ValidateApp": path.resolve(__dirname, "../validate/src/ValidateApp.jsx"),
            "shell/store": path.resolve(__dirname, "./src/store/index.js")
          }
        : {}
    },
    server: {
      fs: {
        allow: [path.resolve(__dirname, "..")]
      }
    },
    build: {
      target: "esnext"
    }
  };
});
