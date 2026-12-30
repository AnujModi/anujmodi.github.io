// Serves dist with gzip and 10-minute caching, like GitHub Pages.
import { existsSync, readFileSync, statSync } from 'node:fs';
import { createServer } from 'node:http';
import { extname, join } from 'node:path';
import { gzipSync } from 'node:zlib';

const types = {
  '.html': 'text/html; charset=utf-8', '.css': 'text/css', '.js': 'text/javascript', '.svg': 'image/svg+xml',
  '.xml': 'application/xml', '.txt': 'text/plain', '.woff2': 'font/woff2', '.webp': 'image/webp', '.pdf': 'application/pdf',
};

export function serveDist(dir = 'dist') {
  const server = createServer((request, response) => {
    let file = join(dir, decodeURIComponent(new URL(request.url, 'http://localhost').pathname));
    if (existsSync(file) && statSync(file).isDirectory()) file = join(file, 'index.html');
    const found = existsSync(file);
    if (!found) file = join(dir, '404.html');
    const type = types[extname(file)] ?? 'application/octet-stream';
    const zip = /text|xml|javascript/.test(type);
    const body = readFileSync(file);
    response.writeHead(found ? 200 : 404, { 'content-type': type, 'cache-control': 'max-age=600', ...(zip && { 'content-encoding': 'gzip' }) });
    response.end(zip ? gzipSync(body) : body);
  });
  return new Promise((resolve) => server.listen(0, () => resolve({ server, url: `http://localhost:${server.address().port}` })));
}
