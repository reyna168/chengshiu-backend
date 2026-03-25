require("dotenv").config();
const express = require("express");
const cors = require("cors");
const app = express();

// ===== Cross-domain =====
const corsOptions = {
  credentials: true,
  origin: function (origin, cb) {
    console.log({ origin });
    cb(null, true);
  },
  // 新增 allowedHeaders 以允許 Authorization header
  allowedHeaders: ["Content-Type", "Authorization", "X-Requested-With"],
  exposedHeaders: ["Authorization"],
};
app.use(cors(corsOptions));

// ===== HTML form submissions and JSON format requests =====
app.use(express.json());
app.use(express.urlencoded({ extended: false }));

// ===== use routes =====

// ===== Static folder =====
app.use(express.static("public"));

// ===== Connect to server =====
const port = process.env.WEB_PORT || 3947;
app.server = app.listen(port, "0.0.0.0", () => {
  console.log(`express server 啟動 ${port}`);
});
// 404
app.use((req, res) => {
  res.status(404).send(`
    <!DOCTYPE html>
    <html lang="zh-TW">
    <head>
      <meta charset="UTF-8">
      <meta name="viewport" content="width=device-width, initial-scale=1.0">
      <title>404 - 找不到頁面</title>
      <script src="https://cdn.tailwindcss.com"></script>
    </head>
    <body class="bg-gray-100 flex items-center justify-center h-screen">
      <div class="text-center">
        <h1 class="text-9xl font-extrabold text-gray-300 animate-pulse">404</h1>
        <p class="mt-4 text-2xl text-gray-700">抱歉，找不到這個頁面</p>
        <p class="mt-2 text-gray-500">頁面可能已移動或不存在</p>
        <a href="/" class="mt-6 inline-block px-6 py-3 bg-blue-500 text-white font-semibold rounded-lg shadow-lg hover:bg-blue-600 transition transform hover:scale-105">
          回到首頁
        </a>
      </div>
    </body>
    </html>
  `);
});
