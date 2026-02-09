#!/usr/bin/env node
const fs = require('fs');
const path = require('path');
const http = require('http');
const { buildEmails } = require('./build');

const DIST_DIR = path.join(__dirname, '..', 'dist');
const WATCH_DIRS = ['templates', 'partials', 'data'].map((dir) => path.join(__dirname, '..', dir));

function serve() {
  const server = http.createServer((req, res) => {
    const sanitized = req.url === '/' ? '/index.html' : req.url;
    const filePath = path.join(DIST_DIR, sanitized);
    fs.readFile(filePath, (err, data) => {
      if (err) {
        res.writeHead(404);
        res.end('Not found');
        return;
      }
      const ext = path.extname(filePath);
      const map = { '.html': 'text/html', '.json': 'application/json' };
      res.setHeader('Content-Type', map[ext] || 'text/plain');
      res.end(data);
    });
  });

  const port = process.env.EMAIL_LAB_PORT || 4178;
  server.listen(port, () => {
    console.log(`Email Lab preview on http://localhost:${port}`);
  });
}

function watch() {
  WATCH_DIRS.forEach((dir) => {
    fs.watch(dir, { recursive: true }, debounce(() => {
      try {
        buildEmails();
      } catch (error) {
        console.error('Rebuild failed', error);
      }
    }, 150));
  });
}

function debounce(fn, delay) {
  let timeout;
  return () => {
    clearTimeout(timeout);
    timeout = setTimeout(fn, delay);
  };
}

function main() {
  buildEmails();
  watch();
  serve();
}

main();
