# Assignment 3: Static File and Custom Header Server

A small server implemented directly with Node.js `http.createServer()` (no framework or runtime dependency).

## Run

```powershell
npm start
```

The server listens on `http://localhost:3000` by default; set `PORT` to change it.

| Method | Route | Response |
| --- | --- | --- |
| GET | `/` | Plain-text greeting (`200`) |
| GET | `/about` | HTML page (`200`) |
| GET | `/info` | Request and server metadata as JSON (`200`) |
| Any other request | Any other route/method | JSON not-found response (`404`) |

Responses include explicit `Content-Type`, `Cache-Control`, and `X-Content-Type-Options` headers.
