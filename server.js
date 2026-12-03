const http = require('http');
const fs = require('fs');
const path = require('path');

const PORT = process.env.PORT || 3000;
const INDEX_PATH = path.join(__dirname, 'index.html');

const server = http.createServer((req, res) => {
  const requestPath = (req.url || '/').split('?')[0];
  if (requestPath === '/lk-config.js') {
    const accountsUrl = String(process.env.LK_ACCOUNTS_URL || '').trim().replace(/\/$/, '');
    res.writeHead(200, {
      'Content-Type': 'application/javascript; charset=utf-8',
      'Cache-Control': 'no-store'
    });
    res.end(`window.LK_ACCOUNTS_URL=${JSON.stringify(accountsUrl)};`);
    return;
  }
  if (requestPath === '/lk-account.js') {
    fs.readFile(path.join(__dirname, 'lk-account.js'), (err, data) => {
      if (err) {
        res.writeHead(404, { 'Content-Type': 'text/plain; charset=utf-8' });
        res.end('Not found');
        return;
      }
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      res.end(data);
    });
    return;
  }

  fs.readFile(INDEX_PATH, (err, data) => {
    if (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain; charset=utf-8' });
      res.end('Error loading index.html');
      return;
    }

    res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
    res.end(data);
  });
});

server.listen(PORT, () => {
  console.log(`LINGO page running on port ${PORT}`);
});
