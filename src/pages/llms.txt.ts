import type { APIRoute } from 'astro';
import { CONTENT } from '../data/i18n';

export const GET: APIRoute = () => {
  const ca = CONTENT.ca;
  const body = `# Alcoceba Serrà (alcoceba.cat)

> Official portfolio of Catalan painter Alcoceba Serrà. Palette knife oil paintings on canvas and watercolours: landscapes, rural scenes, mountains, rivers and still lifes across Catalonia (Barcelona, Girona, Tarragona) and Northern Italy.

## Key Information
- **Artist**: Alcoceba Serrà
- **Primary Technique**: Palette knife oil paintings on canvas (*Olis sobre tela pintats a l'espàtula*), watercolours (*Aquarel·les*)
- **Regions Depicted**: Moianès (Moià), Montseny, Montserrat, Pedraforca, Garrotxa, Costa Brava, Girona, Pallars Sobirà, Vall d'Aran, Cerdanya, Balearic Islands, Andalusia
- **Contact**: info@alcoceba.cat
- **Languages**: Catalan (primary), Spanish, English

## Pages
- [Galeria (Català)](https://www.alcoceba.cat/): Main gallery of artworks
- [Biografia (Català)](https://www.alcoceba.cat/biografia/): Exhibitions (1975–2019), awards, associations and bibliography
- [Galería (Español)](https://www.alcoceba.cat/es/): Spanish gallery
- [Biografía (Español)](https://www.alcoceba.cat/es/biografia/): Spanish biography
- [Gallery (English)](https://www.alcoceba.cat/en/): English gallery
- [Biography (English)](https://www.alcoceba.cat/en/biografia/): English biography
- [Full Catalogue for LLMs](https://www.alcoceba.cat/llms-full.txt): Complete structured list of artworks and biography

## Artistic Associations
- ${ca.bioPage.associations.body}

## Highlights — Solo Exhibitions
${ca.bioPage.soloExhibitions.items.map((item) => `- ${item.year}: ${item.text}`).join('\n')}
`;

  return new Response(body, {
    headers: {
      'Content-Type': 'text/plain; charset=utf-8',
    },
  });
};
