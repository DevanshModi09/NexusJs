# NexusJs

Building an Express-like web framework from scratch on top of Node's core `http` module — routing, middleware, request/response helpers, the works.

## Current state

- Basic HTTP server using `node:http`
- Manual request handling (method, URL, headers)
- Reads the request body as a stream and buffers the chunks into a single `Buffer`

## Run it

```bash
node server.js
```

Then hit it with something like:

```bash
curl -X POST http://localhost:8000 -d "hello world"
```

## Roadmap

- [ ] Router (path + method matching)
- [ ] Middleware chain (`use`, `next`)
- [ ] `req`/`res` helpers (`req.body`, `res.json`, `res.send`, etc.)
- [ ] Route params and query string parsing
- [ ] Error handling middleware

## Why

Understanding how frameworks like Express actually work under the hood — streams, buffers, the request/response lifecycle — by building the pieces myself instead of just using them.
