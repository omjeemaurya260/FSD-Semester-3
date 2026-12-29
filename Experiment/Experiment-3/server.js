const http = require("http");

const server = http.createServer((req, res) => {
  res.writeHead(200, {
    "Content-Type": "text/plain",
    "X-Experiment": "Experiment-3"
  });
  res.end("Hello World");
});

server.listen(3003, () => {
  console.log("Server running at http://localhost:3003");
});
