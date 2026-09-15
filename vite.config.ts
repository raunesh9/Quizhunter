import vinext from "vinext";
import { defineConfig } from "vite";
import "./scripts/runtime-env.mjs";

export default defineConfig(async () => {
  // Import after configuring project-local logs and runtime state.
  const { cloudflare } = await import("@cloudflare/vite-plugin");

  return {
    server: {
      // Polling also supports restricted file watchers and network drives.
      watch: { useFsEvents: false, usePolling: true },
    },
    plugins: [
      vinext(),
      cloudflare({
        viteEnvironment: { name: "rsc", childEnvironments: ["ssr"] },
        inspectorPort: false,
        config: {
          main: "vinext/server/fetch-handler",
          compatibility_flags: ["nodejs_compat"],
        },
      }),
    ],
  };
});
