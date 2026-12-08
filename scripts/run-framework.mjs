import { fileURLToPath } from "node:url";
import "./sync-pdf-assets.mjs";

const [command, ...args] = process.argv.slice(2);
if (!["dev", "build"].includes(command)) throw new Error("Expected dev or build.");
if (command === "dev") {
  const { ensureLocalAI } = await import("../desktop/local-ai.mjs");
  await ensureLocalAI(fileURLToPath(new URL("..", import.meta.url)));
}

// Keep the framework in this process so it receives shutdown signals directly.
const cli = new URL("../node_modules/vinext/dist/cli.js", import.meta.url);
process.argv = [process.execPath, fileURLToPath(cli), command,
  ...(command === "dev" ? ["--port", "5173"] : []), ...args];
await import(cli.href);
