const express = require("express");
const cors = require("cors");

const app = express();

// Let Express trust proxy headers (needed to get real IP behind FCC tester/proxies)
app.set("trust proxy", true);

// CORS so FCC can reach your app
app.use(cors({ optionsSuccessStatus: 200 }));

// Optional root message
app.get("/", (req, res) => {
  res.send("Request Header Parser Microservice");
});

/**
 * /api/whoami
 * Must return:
 * {
 *   ipaddress: <string>,
 *   language: <string>,
 *   software: <string>
 * }
 */
app.get("/api/whoami", (req, res) => {
  // Prefer x-forwarded-for first IP, then req.ip, then socket address
  const forwarded = req.headers["x-forwarded-for"];
  const ip =
    (forwarded && forwarded.split(",")[0].trim()) ||
    req.ip ||
    (req.socket && req.socket.remoteAddress) ||
    "";

  const language = req.headers["accept-language"] || "";
  const software = req.headers["user-agent"] || "";

  res.json({
    ipaddress: ip,
    language,
    software
  });
});

const port = process.env.PORT || 3000;
app.listen(port, () => console.log(`Listening on ${port}`));
