import fs from 'node:fs';
import path from 'node:path';
import { describe, expect, it } from 'vitest';

const root = path.resolve(__dirname, '../..');

describe('offline picture list', () => {
  it('lists every scene and photo so they work without internet', () => {
    const sw = fs.readFileSync(path.join(root, 'public/sw.js'), 'utf8');
    for (const dir of ['scenes', 'photos']) {
      for (const file of fs.readdirSync(path.join(root, 'public', dir))) {
        expect(sw).toContain(`'/${dir}/${file}'`);
      }
    }
  });

  it('keeps pictures small enough for phones and car rides', () => {
    for (const dir of ['scenes', 'photos']) {
      for (const file of fs.readdirSync(path.join(root, 'public', dir))) {
        const kb = fs.statSync(path.join(root, 'public', dir, file)).size / 1024;
        expect(kb, `${dir}/${file}`).toBeLessThan(350);
      }
    }
  });
});
