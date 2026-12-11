import http from 'node:http';
import fs from 'node:fs';
import path from 'node:path';
import * as esbuild from 'esbuild-wasm';

const PORT = 5173;
const ROOT = process.cwd();

let bundledJs = null;

async function buildBundle() {
  const result = await esbuild.build({
    entryPoints: [path.join(ROOT, 'src/main.jsx')],
    bundle: true,
    write: false,
    format: 'esm',
    jsx: 'automatic',
    loader: { '.js': 'jsx', '.jsx': 'jsx', '.css': 'empty' },
    define: { 'process.env.NODE_ENV': '"development"' },
  });
  bundledJs = result.outputFiles[0].text;
}

await buildBundle();

const server = http.createServer(async (req, res) => {
  const urlPath = (req.url || '/').split('?')[0];

  if (urlPath === '/bundle.js') {
    try {
      await buildBundle();
      res.writeHead(200, { 'Content-Type': 'application/javascript; charset=utf-8' });
      res.end(bundledJs);
    } catch (err) {
      res.writeHead(500, { 'Content-Type': 'text/plain' });
      res.end(String(err));
    }
    return;
  }

  if (urlPath === '/src/index.css') {
    const css = fs.readFileSync(path.join(ROOT, 'src/index.css'), 'utf8');
    res.writeHead(200, { 'Content-Type': 'text/css; charset=utf-8' });
    res.end(css.replace('@import "tailwindcss";', ''));
    return;
  }

  // Serve index.html for all other routes
  let html = fs.readFileSync(path.join(ROOT, 'index.html'), 'utf8');
  html = html.replace('/src/main.jsx', '/bundle.js');
  res.writeHead(200, { 'Content-Type': 'text/html; charset=utf-8' });
  res.end(html);
});

server.listen(PORT, '127.0.0.1', () => {
  console.log(`SkillQuest Connect running at http://localhost:${PORT}/`);
});
