import { createReadStream } from "node:fs";
import { stat } from "node:fs/promises";
import { createServer } from "node:http";
import { extname, join, resolve, sep } from "node:path";
import { fileURLToPath } from "node:url";

const base = fileURLToPath(new URL("../dist/", import.meta.url));
const port = Number(process.env.PORT || 3000);
const host = process.env.WEDDING_PREVIEW_HOST || "127.0.0.1";

const types = {
  ".html": "text/html; charset=utf-8",
  ".css": "text/css; charset=utf-8",
  ".js": "text/javascript; charset=utf-8",
  ".woff2": "font/woff2",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".png": "image/png",
  ".webp": "image/webp",
  ".avif": "image/avif",
  ".gif": "image/gif",
  ".txt": "text/plain; charset=utf-8",
};

createServer(async (request, response) => {
  try {
    const url = new URL(request.url, "http://localhost");
    let path = resolve(base, "." + decodeURIComponent(url.pathname));
    if (path !== resolve(base) && !path.startsWith(resolve(base) + sep)) {
      response.writeHead(403).end();
      return;
    }
    if ((await stat(path)).isDirectory()) {
      if (!url.pathname.endsWith("/")) {
        response.writeHead(301, { Location: url.pathname + "/" + url.search }).end();
        return;
      }
      path = join(path, "index.html");
    }
    const file = await stat(path);
    response.writeHead(200, {
      "Content-Type": types[extname(path).toLowerCase()] || "application/octet-stream",
      "Content-Length": file.size,
    });
    if (request.method === "HEAD") response.end();
    else createReadStream(path).pipe(response);
  } catch {
    response.writeHead(404, { "Content-Type": "text/plain; charset=utf-8" }).end("Page not found");
  }
}).listen(port, host, () => {
  console.log(`Wedding preview listening on http://${host}:${port}`);
});
