// DealHound local server: serves app/ at http://localhost:8080 for
// play-testing and screenshots. Not part of the hand-in (main.ts only
// copies app/ and screenshots/ to /output).
import { createServer } from "node:http";
import { readFileSync, existsSync } from "node:fs";
import { join, extname } from "node:path";

const root = new URL("./app/", import.meta.url).pathname;
const port = Number(process.argv[2] || process.env.PORT || 8080);
const types = { ".html": "text/html", ".css": "text/css", ".js": "text/javascript", ".json": "application/json", ".png": "image/png", ".jpg": "image/jpeg" };

createServer((req, res) => {
  const path = req.url === "/" ? "index.html" : decodeURIComponent(req.url.split("?")[0]).replace(/^\/+/, "");
  const file = join(root, path);
  if (!existsSync(file) || !file.startsWith(root)) { res.writeHead(404); res.end("not found"); return; }
  res.writeHead(200, { "content-type": types[extname(file)] || "application/octet-stream" });
  res.end(readFileSync(file));
}).listen(port, () => console.log(`DealHound at http://localhost:${port}`));
