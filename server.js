const http = require('node:http');

const server = http.createServer((req, res) => {});

server.on('request', (req, res) => {
  console.log(req.method);
  console.log(req.url);
  console.log('=========');

  const chunks = [];

  req.on('data', (chunk) => {
    chunks.push(chunk);
  });

  req.on('end', () => {
    const body = Buffer.concat(chunks);
    console.log(body.toString());
    console.log(body.length);

    res.writeHead(200, { 'Content-Type': 'text/plain' });
    res.end(`Received ${body.length} bytes`);
  });
});

server.listen(8000, () => {
  console.log('Server listening on http://localhost:8000');
});