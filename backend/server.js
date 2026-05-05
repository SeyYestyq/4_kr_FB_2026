const express = require("express");

const app = express();
const PORT = process.env.PORT || 3000;
const SERVER_NAME = process.env.SERVER_NAME || `Server-${PORT}`;

app.use(express.json());

app.get("/", (req, res) => {
  res.json({
    message: "Response from backend server",
    server: SERVER_NAME,
    port: PORT,
    timestamp: new Date().toISOString()
  });
});

app.get("/health", (req, res) => {
  res.json({
    status: "OK",
    server: SERVER_NAME,
    port: PORT,
    uptime: process.uptime()
  });
});

app.get("/api/data", (req, res) => {
  res.json({
    server: SERVER_NAME,
    port: PORT,
    data: [
      { id: 1, name: "Продукт 1" },
      { id: 2, name: "Продукт 2" },
      { id: 3, name: "Продукт 3" }
    ]
  });
});

app.get("/slow", (req, res) => {
  setTimeout(() => {
    res.json({
      message: "Slow response",
      server: SERVER_NAME,
      port: PORT
    });
  }, 2000);
});

app.listen(PORT, () => {
  console.log(`✓ ${SERVER_NAME} запущен на порту ${PORT}`);
});
