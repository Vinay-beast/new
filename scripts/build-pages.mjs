import { spawnSync } from 'node:child_process';
import { cp, mkdir, rm, writeFile } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.resolve(path.dirname(fileURLToPath(import.meta.url)), '..');
const output = path.join(root, 'dist');
const env = {
    ...process.env,
    VITE_BASE_PATH: process.env.VITE_BASE_PATH || '/new/',
    VITE_API_URL: process.env.VITE_API_URL || 'https://project-backend-zt54.onrender.com/api',
};

if (!/^\/(?:[A-Za-z0-9_-]+\/)*$/.test(env.VITE_BASE_PATH)) {
    throw new Error('VITE_BASE_PATH must be a path such as /new/ or /.');
}
const api = new URL(env.VITE_API_URL);
if (!['http:', 'https:'].includes(api.protocol) || !api.pathname.endsWith('/api')) {
    throw new Error('VITE_API_URL must be an HTTP(S) backend URL ending in /api.');
}

// Call npm through Node directly so Windows paths containing spaces are safe.
const npmCli = process.env.npm_execpath;
if (!npmCli) throw new Error('Run this script with npm run build.');
const result = spawnSync(process.execPath, [npmCli, '--prefix', 'frontend-react', 'run', 'build'], {
    cwd: root,
    env,
    stdio: 'inherit',
});
if (result.error) throw result.error;
if (result.status !== 0) process.exit(result.status || 1);

// Only the generated React build and an explicit list of legacy assets are published.
await rm(output, { recursive: true, force: true });
await cp(path.join(root, 'frontend-react', 'dist'), output, { recursive: true });
const legacy = path.join(output, 'legacy');
await mkdir(legacy, { recursive: true });
for (const name of ['index.html', 'styles.css', 'api.js', 'app.js', 'pdf-reader.js', 'razorpay-integration.js']) {
    await cp(path.join(root, 'frontend', name), path.join(legacy, name));
}
await writeFile(path.join(output, '.nojekyll'), '');
console.log(`Pages build ready: ${env.VITE_BASE_PATH} and ${env.VITE_BASE_PATH}legacy/`);
