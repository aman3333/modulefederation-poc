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
        name: "validate",
        filename: "remoteEntry.js",
        exposes: {
          "./ValidateApp": "./src/ValidateApp.jsx"
        },
        remotes: isDev
          ? {}
          : {
              shell: "http://localhost:3000/assets/remoteEntry.js"
            },
        shared: ["react", "react-dom", "react-router-dom", "react-redux"]
      })
    ],
    resolve: {
      alias: isDev
        ? {
            "shell/store": path.resolve(__dirname, "../shell/src/store/index.js")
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
