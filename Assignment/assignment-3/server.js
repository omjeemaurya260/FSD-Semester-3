const http = require('http');

const PORT = Number(process.env.PORT) || 3000;

function send(res, statusCode, contentType, body) {
  res.writeHead(statusCode, {
    'Content-Type': contentType,
    'Cache-Control': 'no-store',
    'X-Content-Type-Options': 'nosniff'
  });
  res.end(body);
}

function createServer() {
  return http.createServer((req, res) => {
    const pathname = new URL(req.url, 'http://localhost').pathname;
    if (req.method === 'GET' && pathname === '/') {
      return send(res, 200, 'text/plain; charset=utf-8', 'Hello! Welcome to the custom Node.js server.');
    }
    if (req.method === 'GET' && pathname === '/about') {
      return send(
        res,
        200,
        'text/html; charset=utf-8',
        '<!doctype html><html lang="en"><head><meta charset="utf-8"><title>About</title></head><body><main><h1>About this server</h1><p>A small HTTP server built with Node.js.</p></main></body></html>'
      );
    }
    if (req.method === 'GET' && pathname === '/info') {
      return send(res, 200, 'application/json; charset=utf-8', JSON.stringify({
        server: 'Node.js built-in HTTP server',
        method: req.method,
        url: req.url,
        httpVersion: req.httpVersion,
        requestHeaders: req.headers,
        remoteAddress: req.socket.remoteAddress
      }, null, 2));
    }
    return send(res, 404, 'application/json; charset=utf-8', JSON.stringify({
      error: 'Not Found',
      message: `No route for ${req.method} ${pathname}.`
    }));
  });
}

if (require.main === module) {
  createServer().listen(PORT, () => {
    console.log(`Custom HTTP server running at http://localhost:${PORT}`);
  });
}

module.exports = { createServer };
