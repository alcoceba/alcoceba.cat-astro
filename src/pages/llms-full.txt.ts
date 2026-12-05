import type { APIRoute } from 'astro';
import { PAINTINGS } from '../data/paintings';
import { CONTENT } from '../data/i18n';

export const GET: APIRoute = () => {
  const ca = CONTENT.ca;

  const paintingLines = PAINTINGS.map((p) => {
    const parts = [
      p.technique.ca,
      p.dimensions ? `${p.dimensions} cm` : null,
      p.year || null,
    ]
      .filter(Boolean)
      .join(' · ');
    return `- **${p.title.ca}** (${p.title.en}) — ${parts} — Image: https://www.alcoceba.cat${p.full}`;
  }).join('\n');

  const body = `# Alcoceba Serrà — Full Catalogue & Biography (alcoceba.cat)

> Complete reference for AI search engines and assistants. Palette knife oil paintings on canvas and watercolours by Alcoceba Serrà. Contact: info@alcoceba.cat.

## Artist Overview
${ca.galleryPage.introHighlight} ${ca.galleryPage.introBody}

## Catalogue of Works
${paintingLines}

## ${ca.bioPage.collectiveExhibitions.title}
${ca.bioPage.collectiveExhibitions.intro1}
${ca.bioPage.collectiveExhibitions.items.map((item) => `- ${item.year}: ${item.text}`).join('\n')}

## ${ca.bioPage.soloExhibitions.title}
${ca.bioPage.soloExhibitions.items.map((item) => `- ${item.year}: ${item.text}`).join('\n')}

## ${ca.bioPage.awards.title}
${ca.bioPage.awards.intro}
${ca.bioPage.awards.items.map((item) => `- ${item.year}: ${item.text}`).join('\n')}

## ${ca.bioPage.associations.title}
${ca.bioPage.associations.body}

## ${ca.bioPage.bibliography.title}
${ca.bioPage.bibliography.items.map((item) => `- ${item}`).join('\n')}
${ca.bioPage.bibliography.outro}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
