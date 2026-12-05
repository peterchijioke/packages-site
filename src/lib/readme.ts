import { readFile } from 'node:fs/promises';
import path from 'node:path';

export interface TocItem {
  id: string;
  text: string;
  depth: 2 | 3;
}

export async function getReadme(slug: string): Promise<string | null> {
  try {
    const raw = await readFile(path.join(process.cwd(), 'content', 'packages', `${slug}.md`), 'utf8');
    // The page header already shows the package name, so drop the README's leading H1.
    return raw.replace(/^\uFEFF?\s*#\s+[^\n]+\n/, '');
  } catch {
    return null;
  }
}

/** Mirrors github-slugger (used by rehype-slug) closely enough for heading anchors. */
function createSlugger() {
  const seen = new Map<string, number>();
  return (text: string) => {
    const base = text
      .toLowerCase()
      .replace(/[^\p{L}\p{N}\p{M}\s_-]/gu, '')
      .replace(/ /g, '-');
    const count = seen.get(base) ?? 0;
    seen.set(base, count + 1);
    return count === 0 ? base : `${base}-${count}`;
  };
}

function toPlainText(markdown: string): string {
  return markdown
    .replace(/!\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/\[([^\]]*)\]\([^)]*\)/g, '$1')
    .replace(/<[^>]+>/g, '')
    .replace(/[`*_~]/g, '')
    .trim();
}

export function extractToc(markdown: string): TocItem[] {
  const slug = createSlugger();
  const items: TocItem[] = [];
  let inFence = false;

  for (const line of markdown.split('\n')) {
    if (/^\s*(```|~~~)/.test(line)) {
      inFence = !inFence;
      continue;
    }
    if (inFence) continue;

    const match = /^(#{1,6})\s+(.+?)\s*#*\s*$/.exec(line);
    if (!match) continue;

    const depth = match[1].length;
    const text = toPlainText(match[2]);
    const id = slug(text); // every heading consumes a slug, just like rehype-slug
    if (depth === 2 || depth === 3) {
      items.push({ id, text, depth });
    }
  }
  return items;
}
