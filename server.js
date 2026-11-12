const path = require("path");
const express = require("express");

const PUBLIC_DIR = path.join(__dirname, "public");
// PORT=0 asks the OS for any free port; the real one is printed below.
const PORT = Number(process.env.PORT ?? 3000);
const DEV = process.env.NODE_ENV !== "production";

const app = express();

if (DEV) {
  // Live reload: a websocket server watches public/, and the middleware
  // injects the client script into every HTML response so the browser
  // reloads whenever a file there changes. It must run before
  // express.static, since it works by wrapping the response.
  const livereload = require("livereload");
  const connectLivereload = require("connect-livereload");
  livereload.createServer({ delay: 50 }).watch(PUBLIC_DIR);
  app.use(connectLivereload());
}

app.use(express.static(PUBLIC_DIR));

const server = app.listen(PORT, () => {
  const { port } = server.address();
  // Emacs's my/frontend-preview waits for this exact line to open the page.
  console.log(`Serving ${PUBLIC_DIR} at http://localhost:${port}`);
});
