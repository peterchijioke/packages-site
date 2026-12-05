// Copies each package's README.md from its sibling folder into content/packages/<slug>.md.
// Run with: npm run sync
import { copyFile, mkdir, readFile, access } from 'node:fs/promises';
import path from 'node:path';
import { fileURLToPath } from 'node:url';

const root = path.dirname(path.dirname(fileURLToPath(import.meta.url)));
const workspace = path.dirname(root);
const outDir = path.join(root, 'content', 'packages');

const registry = await readFile(path.join(root, 'src', 'data', 'packages.ts'), 'utf8');
const entries = [...registry.matchAll(/slug:\s*'([^']+)'[\s\S]*?sourceDir:\s*'([^']+)'/g)].map(
  ([, slug, sourceDir]) => ({ slug, sourceDir })
);

await mkdir(outDir, { recursive: true });

let copied = 0;
for (const { slug, sourceDir } of entries) {
  const src = path.join(workspace, sourceDir, 'README.md');
  try {
    await access(src);
    await copyFile(src, path.join(outDir, `${slug}.md`));
    copied += 1;
    console.log(`✓ ${slug}`);
  } catch {
    console.warn(`! ${slug}: no README found at ${src} (keeping existing copy, if any)`);
  }
}

console.log(`\nSynced ${copied}/${entries.length} READMEs into content/packages/`);
