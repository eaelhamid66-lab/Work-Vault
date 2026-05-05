const http = require("http");
const fs = require("fs");
const path = require("path");
const { URL } = require("url");

const PORT = Number(process.env.PORT) || 4173;
const HOST = "127.0.0.1";
const ROOT_DIR = __dirname;

const ROUTES = {
  "/": "index.html",
  "/landing": "index.html",
  "/platform": "platform.html",
  "/app": "app.html"
};

const MIME_TYPES = {
  ".css": "text/css; charset=utf-8",
  ".html": "text/html; charset=utf-8",
  ".ico": "image/x-icon",
  ".jpg": "image/jpeg",
  ".jpeg": "image/jpeg",
  ".js": "application/javascript; charset=utf-8",
  ".json": "application/json; charset=utf-8",
  ".png": "image/png",
  ".svg": "image/svg+xml",
  ".txt": "text/plain; charset=utf-8",
  ".vbs": "text/plain; charset=utf-8",
  ".webp": "image/webp"
};

function sendJson(response, statusCode, payload) {
  response.writeHead(statusCode, {
    "Content-Type": "application/json; charset=utf-8"
  });
  response.end(JSON.stringify(payload));
}

function serveFile(filePath, response) {
  fs.readFile(filePath, (error, fileBuffer) => {
    if (error) {
      if (error.code === "ENOENT") {
        sendJson(response, 404, {
          ok: false,
          message: "The requested file was not found."
        });
        return;
      }

      sendJson(response, 500, {
        ok: false,
        message: "The local server could not read the requested file."
      });
      return;
    }

    const extension = path.extname(filePath).toLowerCase();
    response.writeHead(200, {
      "Content-Type": MIME_TYPES[extension] || "application/octet-stream",
      "Cache-Control": "no-store"
    });
    response.end(fileBuffer);
  });
}

function resolveRequestPath(urlPathname) {
  const cleanPath = decodeURIComponent(urlPathname);
  const mappedPath = ROUTES[cleanPath] || cleanPath.replace(/^\/+/, "");
  const absolutePath = path.resolve(ROOT_DIR, mappedPath);

  if (!absolutePath.startsWith(ROOT_DIR)) {
    return null;
  }

  return absolutePath;
}

const server = http.createServer((request, response) => {
  const requestUrl = new URL(request.url, `http://${request.headers.host}`);

  if (requestUrl.pathname === "/health") {
    sendJson(response, 200, {
      ok: true,
      app: "WorkVault",
      port: PORT,
      time: new Date().toISOString()
    });
    return;
  }

  const resolvedPath = resolveRequestPath(requestUrl.pathname);

  if (!resolvedPath) {
    sendJson(response, 403, {
      ok: false,
      message: "Access to this path is not allowed."
    });
    return;
  }

  fs.stat(resolvedPath, (error, stats) => {
    if (error) {
      sendJson(response, 404, {
        ok: false,
        message: "The requested page was not found."
      });
      return;
    }

    if (stats.isDirectory()) {
      serveFile(path.join(resolvedPath, "index.html"), response);
      return;
    }

    serveFile(resolvedPath, response);
  });
});

server.listen(PORT, HOST, () => {
  console.log(`WorkVault local server is running at http://${HOST}:${PORT}`);
  console.log(`Landing page: http://${HOST}:${PORT}/landing`);
  console.log(`Platform demo: http://${HOST}:${PORT}/platform`);
  console.log(`Application: http://${HOST}:${PORT}/app`);
});

server.on("error", (error) => {
  if (error.code === "EADDRINUSE") {
    console.error(`Port ${PORT} is already in use.`);
    console.error("Close the old WorkVault/node process and run npm start again.");
    return;
  }

  console.error("WorkVault server error:", error.message);
});
