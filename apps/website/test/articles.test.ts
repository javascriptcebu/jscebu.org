import { existsSync, readdirSync, readFileSync } from 'node:fs';
import { z } from 'astro/zod';
import { parse } from 'yaml';
import { describe, expect, it } from 'vitest';
import { articleSchema } from '../src/content/schemas.ts';
import { longDate } from '../src/lib/view.ts';

const dir = new URL('../src/content/articles/', import.meta.url);
const files = readdirSync(dir).filter((f) => f.endsWith('.md'));
const read = (file: string) => readFileSync(new URL(file, dir), 'utf8');

describe('articles', () => {
  it('includes the AI workflow mapping write-up', () => {
    expect(files).toContain('how-we-work-with-ai.md');
  });

  it.each(files)('%s has valid details and pictures that exist, each with alt text', (file) => {
    const md = read(file);
    const data = articleSchema({ image: () => z.string() }).parse(parse(md.match(/^---\n([\s\S]*?)\n---/)![1]));
    if (data.shareImage) expect(existsSync(new URL(data.shareImage, dir))).toBe(true);
    for (const [, alt, src] of md.matchAll(/!\[(.*?)\]\((.+?)\)/g)) {
      expect(alt, src).not.toBe('');
      expect(existsSync(new URL(src, dir)), src).toBe(true);
    }
  });

  it('shows the publish date as written, whatever the build machine’s time zone', () => {
    expect(longDate(new Date('2026-12-29'))).toBe('December 29, 2026');
  });
});
