import { createServer } from 'node:http';
import { readFile } from 'node:fs/promises';
import { fileURLToPath } from 'node:url';
import { dirname, join } from 'node:path';
import { summarizeBook } from './book.mjs';

const root = join(dirname(fileURLToPath(import.meta.url)), '..');
const book = JSON.parse(await readFile(join(root, 'data', 'book.json'), 'utf8'));
const routes = new Map([
  ['/', ['public/index.html', 'text/html; charset=utf-8']],
  ['/styles.css', ['public/styles.css', 'text/css; charset=utf-8']],
]);

createServer(async (request, response) => {
  if (request.url === '/api/book') {
    response.writeHead(200, { 'content-type': 'application/json; charset=utf-8' });
    response.end(JSON.stringify(summarizeBook(book)));
    return;
  }

  const route = routes.get(request.url);
  if (!route) {
    response.writeHead(404);
    response.end('Not found');
    return;
  }

  try {
    const [file, contentType] = route;
    response.writeHead(200, { 'content-type': contentType });
    response.end(await readFile(join(root, file)));
  } catch {
    response.writeHead(500);
    response.end('Unable to load page');
  }
}).listen(3000, () => {
  console.log('Market Depth exercise: http://localhost:3000');
});
