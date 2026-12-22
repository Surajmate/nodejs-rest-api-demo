// Local run: node server.js  ->  http://localhost:3000/api/items
const http = require("http");
const handler = require("./api/items");

const server = http.createServer((req, res) => {
  let raw = "";
  req.on("data", (c) => (raw += c));
  req.on("end", () => {
    try { req.body = raw ? JSON.parse(raw) : {}; } catch { req.body = {}; }
    res.status = (code) => { res.statusCode = code; return res; };
    res.json = (obj) => {
      res.setHeader("Content-Type", "application/json");
      res.end(JSON.stringify(obj, null, 2));
    };
    if (req.url.startsWith("/api/items")) return handler(req, res);
    res.status(404).json({ error: "NOT_FOUND" });
  });
});
server.listen(3000, () => console.log("Listening on http://localhost:3000"));
