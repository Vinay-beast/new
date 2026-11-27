import { createServer } from 'node:http';
import { readFile, stat } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..', 'dist');
const base = process.env.VITE_BASE_PATH || '/new/';
const port = Number(process.env.PREVIEW_PORT || 4173);
const mime = { '.html': 'text/html; charset=utf-8', '.js': 'text/javascript; charset=utf-8', '.css': 'text/css; charset=utf-8', '.json': 'application/json', '.svg': 'image/svg+xml' };

createServer(async (req, res) => {
    try {
        const url = new URL(req.url, 'http://localhost');
        if (url.pathname === '/') {
            res.writeHead(302, { Location: base });
            return res.end();
        }
        if (!url.pathname.startsWith(base)) throw new Error('Not found');
        let file = path.resolve(root, decodeURIComponent(url.pathname.slice(base.length)) || 'index.html');
        if (file !== root && !file.startsWith(root + path.sep)) throw new Error('Not found');
        if ((await stat(file)).isDirectory()) {
            if (!url.pathname.endsWith('/')) {
                res.writeHead(302, { Location: url.pathname + '/' + url.search });
                return res.end();
            }
            file = path.join(file, 'index.html');
        }
        const body = await readFile(file);
        res.writeHead(200, { 'Content-Type': mime[path.extname(file)] || 'application/octet-stream' });
        res.end(body);
    } catch {
        res.writeHead(404, { 'Content-Type': 'text/plain' });
        res.end('Not found. Run npm run build before previewing.');
    }
}).listen(port, '127.0.0.1', () => console.log(`Preview: http://127.0.0.1:${port}${base}`));
