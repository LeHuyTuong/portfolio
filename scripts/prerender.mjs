import { readFileSync, writeFileSync, rmSync } from 'node:fs';
import { resolve, dirname } from 'node:path';
import { fileURLToPath, pathToFileURL } from 'node:url';
import { build } from 'vite';

const __dirname = dirname(fileURLToPath(import.meta.url));
const rootDir = resolve(__dirname, '..');
const ssrOutDir = resolve(rootDir, '.prerender-tmp');

const targets = [
  { file: 'dist/freelance.html', lang: 'vi', label: '/freelance' },
  { file: 'dist/freelance-en.html', lang: 'en', label: '/en/freelance' },
];

async function prerender() {
  try {
    await build({
      root: rootDir,
      logLevel: 'silent',
      build: {
        ssr: resolve(rootDir, 'src/entry-server.jsx'),
        outDir: ssrOutDir,
        emptyOutDir: true,
        rollupOptions: {
          output: {
            entryFileNames: 'entry-server.mjs',
          },
        },
      },
    });

    const serverEntryUrl = pathToFileURL(resolve(ssrOutDir, 'entry-server.mjs')).href;
    const { renderFreelance } = await import(serverEntryUrl);

    for (const target of targets) {
      const htmlPath = resolve(rootDir, target.file);
      const appHtml = renderFreelance(target.lang);
      const html = readFileSync(htmlPath, 'utf8');
      const marker = '<div id="root"></div>';
      if (!html.includes(marker)) {
        throw new Error(`Không tìm thấy ${marker} trong ${htmlPath}`);
      }
      writeFileSync(htmlPath, html.replace(marker, `<div id="root">${appHtml}</div>`), 'utf8');
      console.log(`✓ Pre-rendered ${target.label} (${appHtml.length} chars) -> ${target.file}`);
    }
  } finally {
    rmSync(ssrOutDir, { recursive: true, force: true });
  }
}

prerender().catch((err) => {
  console.error('Prerender failed:', err);
  process.exit(1);
});
