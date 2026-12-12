import fs from 'node:fs';
import path from 'node:path';
import { defineConfig, type Plugin } from 'vite';
import react from '@vitejs/plugin-react';
import { cloudflare } from '@cloudflare/vite-plugin';

const isVitest = Boolean(
  (globalThis as { process?: { env?: Record<string, string | undefined> } }).process?.env?.VITEST,
);

/**
 * On Windows Dropbox folders, Cloud Filter tags files in `public/` with ReparsePoint,
 * which `copyFileSync` preserves and Cloudflare's build validator mistakes for symlinks.
 * Rewriting copied static assets as fresh byte buffers clears the Dropbox reparse tag.
 */
function stripDropboxReparsePoints(): Plugin {
  return {
    name: 'strip-dropbox-reparse-points',
    apply: 'build',
    enforce: 'post',
    closeBundle() {
      const assetsDir = path.resolve('.cloudflare/output/v1/workers/default/assets');
      if (!fs.existsSync(assetsDir)) return;

      const walk = (dir: string) => {
        for (const entry of fs.readdirSync(dir, { withFileTypes: true })) {
          const full = path.join(dir, entry.name);
          const lstat = fs.lstatSync(full);
          if (lstat.isDirectory() && !lstat.isSymbolicLink()) {
            walk(full);
          } else {
            const bytes = fs.readFileSync(full);
            fs.unlinkSync(full);
            fs.writeFileSync(full, bytes);
          }
        }
      };

      walk(assetsDir);
    },
  };
}

export default defineConfig({
  plugins: isVitest
    ? [react()]
    : [react(), cloudflare(), stripDropboxReparsePoints()],
});
