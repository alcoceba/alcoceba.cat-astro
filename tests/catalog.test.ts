import { existsSync, statSync } from 'node:fs';
import { join } from 'node:path';
import { describe, expect, it } from 'vitest';
import { CONTENT, LOCALES, getPagePath } from '../src/data/i18n';
import { PAINTINGS } from '../src/data/paintings';
import { GET as getLlmsFull } from '../src/pages/llms-full.txt';
import { GET as getLlms } from '../src/pages/llms.txt';
import { GET as getSitemap } from '../src/pages/sitemap.xml';

const PUBLIC_DIR = join(process.cwd(), 'public');

describe('paintings catalogue integrity', () => {
  it('contains artworks with unique ids and URL-safe slugs', () => {
    expect(PAINTINGS.length).toBeGreaterThan(0);

    const ids = new Set<number>();
    const slugs = new Set<string>();

    for (const painting of PAINTINGS) {
      expect(ids.has(painting.id), `Duplicate id: ${painting.id}`).toBe(false);
      ids.add(painting.id);

      expect(painting.slug).toMatch(/^[a-z0-9-]+$/);
      expect(slugs.has(painting.slug), `Duplicate slug: ${painting.slug}`).toBe(false);
      slugs.add(painting.slug);

      expect(painting.width).toBeGreaterThan(0);
      expect(painting.height).toBeGreaterThan(0);
    }
  });

  it('references existing non-empty thumbnail and full-size images in public/', () => {
    for (const painting of PAINTINGS) {
      for (const relPath of [painting.thumb, painting.full]) {
        const diskPath = join(PUBLIC_DIR, relPath);
        expect(existsSync(diskPath), `Missing image file: ${relPath} (slug: ${painting.slug})`).toBe(true);
        expect(statSync(diskPath).size, `Empty image file: ${relPath}`).toBeGreaterThan(0);
      }
    }
  });

  it('has non-empty translations for all locales on every artwork', () => {
    for (const painting of PAINTINGS) {
      for (const locale of LOCALES) {
        expect(painting.title[locale]?.trim(), `Empty ${locale} title on ${painting.slug}`).toBeTruthy();
        expect(painting.technique[locale]?.trim(), `Empty ${locale} technique on ${painting.slug}`).toBeTruthy();
        if (painting.notes) {
          expect(painting.notes[locale]?.trim(), `Empty ${locale} notes on ${painting.slug}`).toBeTruthy();
        }
      }
    }
  });
});

describe('i18n content & routing parity', () => {
  it('builds canonical localized paths for gallery and biography', () => {
    expect(getPagePath('ca', 'gallery')).toBe('/');
    expect(getPagePath('ca', 'biography')).toBe('/biografia/');
    expect(getPagePath('es', 'gallery')).toBe('/es/');
    expect(getPagePath('es', 'biography')).toBe('/es/biografia/');
    expect(getPagePath('en', 'gallery')).toBe('/en/');
    expect(getPagePath('en', 'biography')).toBe('/en/biografia/');
  });

  it('keeps biography lists synchronized across all locales', () => {
    const base = CONTENT.ca.bioPage;
    for (const locale of LOCALES) {
      const bio = CONTENT[locale].bioPage;
      expect(bio.collectiveExhibitions.items).toHaveLength(base.collectiveExhibitions.items.length);
      expect(bio.soloExhibitions.items).toHaveLength(base.soloExhibitions.items.length);
      expect(bio.awards.items).toHaveLength(base.awards.items.length);
      expect(bio.bibliography.items).toHaveLength(base.bibliography.items.length);
    }
  });
});

describe('generated static endpoints', () => {
  it('generates sitemap.xml with all localized routes', async () => {
    const response = await getSitemap({} as never);
    expect(response.headers.get('Content-Type')).toContain('application/xml');
    const xml = await response.text();

    for (const locale of LOCALES) {
      expect(xml).toContain(`<loc>https://www.alcoceba.cat${getPagePath(locale, 'gallery')}</loc>`);
      expect(xml).toContain(`<loc>https://www.alcoceba.cat${getPagePath(locale, 'biography')}</loc>`);
    }
  });

  it('generates llms.txt and llms-full.txt with all artworks', async () => {
    const llmsRes = await getLlms({} as never);
    expect(await llmsRes.text()).toContain('Alcoceba Serrà');

    const fullRes = await getLlmsFull({} as never);
    const fullText = await fullRes.text();
    for (const painting of PAINTINGS) {
      expect(fullText).toContain(`https://www.alcoceba.cat${painting.full}`);
    }
  });
});
