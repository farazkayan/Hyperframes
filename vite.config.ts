import tailwindcss from '@tailwindcss/vite';
import react from '@vitejs/plugin-react';
import fs from 'fs';
import path from 'path';
import {defineConfig} from 'vite';

export default defineConfig(() => {
  return {
    plugins: [
      react(),
      tailwindcss(),
      // Copies src/assets into dist/ so root-relative URLs like
      // "/src/assets/images/..." (e.g. generate_image output) still resolve
      // in production builds. Do not remove.
      {
        name: 'copy-unbundled-src-assets',
        apply: 'build',
        closeBundle(error?: Error): void {
          if (error) {
            return;
          }
          const distDir = path.resolve(__dirname, 'dist');
          const srcAssets = path.resolve(__dirname, 'src/assets');
          const distAssets = path.resolve(distDir, 'src/assets');
          if (fs.existsSync(distDir) && fs.existsSync(srcAssets)) {
            fs.cpSync(srcAssets, distAssets, {recursive: true, force: true});
          }
        },
      },
      {
        name: 'serve-hyperframes-exports',
        configureServer(server) {
          const exportsDir = path.resolve(__dirname, 'hyperframes-workspace/exports');
          server.middlewares.use((req, res, next) => {
            const rawUrl = req.url || '';
            const parsed = new URL(rawUrl, 'http://localhost');
            if (parsed.pathname === '/api/exports') {
              try {
                const files = fs.existsSync(exportsDir)
                  ? fs
                      .readdirSync(exportsDir)
                      .filter((f) => /^[A-Za-z0-9._-]+\.mp4$/i.test(f))
                      .map((name) => {
                        const stat = fs.statSync(path.join(exportsDir, name));
                        return {name, size: stat.size, mtimeMs: stat.mtimeMs};
                      })
                      .sort((a, b) => b.mtimeMs - a.mtimeMs)
                  : [];
                res.statusCode = 200;
                res.setHeader('Content-Type', 'application/json');
                res.end(JSON.stringify({files}));
              } catch {
                res.statusCode = 500;
                res.end(JSON.stringify({files: []}));
              }
              return;
            }
            if (parsed.pathname.startsWith('/exports/')) {
              const name = decodeURIComponent(parsed.pathname.slice('/exports/'.length));
              if (!/^[A-Za-z0-9._-]+\.mp4$/i.test(name)) {
                res.statusCode = 400;
                res.end('Invalid filename');
                return;
              }
              const fullPath = path.join(exportsDir, name);
              if (!fs.existsSync(fullPath)) {
                res.statusCode = 404;
                res.end('Not found');
                return;
              }
              const stat = fs.statSync(fullPath);
              const total = stat.size;
              const isDownload = parsed.searchParams.get('download') === '1';
              if (isDownload) {
                res.setHeader('Content-Disposition', `attachment; filename="${name}"`);
              }
              res.setHeader('Accept-Ranges', 'bytes');
              res.setHeader('Content-Type', 'video/mp4');
              const range = req.headers.range;
              if (range) {
                const match = /^bytes=(\d*)-(\d*)$/.exec(range);
                if (match) {
                  const start = match[1] ? parseInt(match[1], 10) : 0;
                  const end = match[2] ? parseInt(match[2], 10) : total - 1;
                  if (start < total && end < total && start <= end) {
                    res.statusCode = 206;
                    res.setHeader('Content-Range', `bytes ${start}-${end}/${total}`);
                    res.setHeader('Content-Length', String(end - start + 1));
                    fs.createReadStream(fullPath, {start, end}).pipe(res);
                    return;
                  }
                }
              }
              res.statusCode = 200;
              res.setHeader('Content-Length', String(total));
              fs.createReadStream(fullPath).pipe(res);
              return;
            }
            next();
          });
        },
      },
    ],
    resolve: {
      alias: {
        '@': path.resolve(__dirname, '.'),
      },
    },
    server: {
      // HMR is disabled in AI Studio via DISABLE_HMR env var.
      // Do not modify—file watching is disabled to prevent flickering during agent edits.
      hmr: process.env.DISABLE_HMR !== 'true',
      // Disable file watching when DISABLE_HMR is true to save CPU during agent edits.
      watch: process.env.DISABLE_HMR === 'true' ? null : {},
    },
  };
});
