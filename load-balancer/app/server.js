const http = require('http');
const id = process.env.INSTANCE_ID || 'unknown';
http.createServer((req, res) => {
  res.writeHead(200, { 'Content-Type': 'application/json' });
  res.end(JSON.stringify({ instance: id, time: new Date().toISOString() }));
}).listen(3000);
console.log(`Instance ${id} listening on :3000`);
