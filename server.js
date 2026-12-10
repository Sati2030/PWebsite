const path = require("path");
const express = require("express");

const PUBLIC_DIR = path.join(__dirname, "public");
const PORT = Number(process.env.PORT ?? 3000);
const DEV = process.env.NODE_ENV !== "production";

const app = express();


if (DEV) {
  const livereload = require("livereload");
  const connectLivereload = require("connect-livereload");
  livereload.createServer({ delay: 50 }).watch(PUBLIC_DIR);
  app.use(connectLivereload());
}

// Use the static public directory
app.use(express.static(PUBLIC_DIR));

// Shaders router for getting the GLSL
const shaderRouter = require("./routes/shaders_router");
app.use("/shaders", shaderRouter);



const server = app.listen(PORT, () => {
  const { port } = server.address();
  console.log(`Serving ${PUBLIC_DIR} at http://localhost:${port}`);
});

