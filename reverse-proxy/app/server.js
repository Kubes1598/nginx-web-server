const http = require('http');
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({
    message: 'Hello from backend',
    forwarded_for: req.headers['x-forwarded-for'],
    host: req.headers['host'],
  }));
}).listen(3000);
console.log('Backend listening on :3000');
