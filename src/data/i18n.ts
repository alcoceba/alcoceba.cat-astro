import type { Locale } from './paintings';

export const LOCALES: Locale[] = ['ca', 'es', 'en'];

export const LOCALE_LABELS: Record<Locale, string> = {
  ca: 'CAT',
  es: 'ESP',
  en: 'ENG',
};

export const LOCALE_NAMES: Record<Locale, string> = {
  ca: 'Català',
  es: 'Español',
  en: 'English',
};

export interface BioEntry {
  year?: string;
  text: string;
}

export interface SiteContent {
  langAttr: string;
  siteTitle: string;
  siteSubtitle: string;
  metaDescription: string;
  nav: {
    gallery: string;
    biography: string;
  };
  galleryPage: {
    heading: string;
    introHighlight: string;
    introBody: string;
    worksCount: string;
    filterAll: string;
    filterOil: string;
    filterWatercolour: string;
  };
  lightbox: {
    close: string;
    prev: string;
    next: string;
    dimensions: string;
    year: string;
    technique: string;
    openOriginal: string;
  };
  bioPage: {
    heading: string;
    subtitle: string;
    tabs: {
      exhibitions: string;
      awards: string;
      associations: string;
      bibliography: string;
    };
    collectiveExhibitions: {
      title: string;
      intro1: string;
      intro2: string;
      items: BioEntry[];
    };
    soloExhibitions: {
      title: string;
      intro: string;
      items: BioEntry[];
    };
    awards: {
      title: string;
      intro: string;
      items: BioEntry[];
    };
    associations: {
      title: string;
      body: string;
    };
    bibliography: {
      title: string;
      intro: string;
      items: string[];
      outro: string;
    };
  };
  footer: {
    copyright: string;
  };
}

export const CONTENT: Record<Locale, SiteContent> = {
  ca: {
    langAttr: 'ca',
    siteTitle: 'Alcoceba Serrà',
    siteSubtitle: "Olis sobre tela pintats a l'espàtula",
    metaDescription:
      "Alcoceba Serrà — Olis sobre tela pintats a l'espàtula, aquarel·les. Paisatges, paisatges rurals, natures mortes, muntanyes, rius.",
    nav: {
      gallery: 'Galeria',
      biography: 'Biografia',
    },
    galleryPage: {
      heading: 'Alcoceba Serrà',
      introHighlight: "Olis sobre tela pintats a l'espàtula, aquarel·les.",
      introBody:
        "Paisatges, paisatges rurals, natures mortes, muntanyes, rius. Obra principalment per les províncies de Barcelona, Girona, Tarragona i nord d'Itàlia.",
      worksCount: 'obres',
      filterAll: 'Totes les obres',
      filterOil: 'Oli sobre tela',
      filterWatercolour: 'Aquarel·la',
    },
    lightbox: {
      close: 'Tancar',
      prev: 'Anterior',
      next: 'Següent',
      dimensions: 'Dimensions',
      year: 'Any',
      technique: 'Tècnica',
      openOriginal: 'Veure imatge original',
    },
    bioPage: {
      heading: 'Biografia',
      subtitle:
        "Obra principalment per les províncies de Barcelona, Girona, Tarragona i nord d'Itàlia",
      tabs: {
        exhibitions: 'Exposicions',
        awards: 'Distincions',
        associations: 'Associacions',
        bibliography: 'Bibliografia',
      },
      collectiveExhibitions: {
        title: 'Exposicions Col·lectives',
        intro1:
          "Des de l'any 1976 ha participat a diverses exposicions col·lectives per les províncies de Barcelona (Moià, Sabadell, Manresa, Granollers, Igualada, Barcelona), Girona (Blanes, Sant Joan les Fonts, Sant Jaume de Llierca, Girona) i Tarragona (El Vendrell), entre altres.",
        intro2: 'Ha participat a altres mostres col·lectives com:',
        items: [
          { year: '1998', text: 'XLII Saló Internacional de Besiers (França).' },
          { year: '2000', text: '8è Certamen Internacional Trofeo Remo Brindisi, Ferrara (Itàlia).' },
          { year: '2000', text: 'Galeria Contreras, Almeria.' },
          { year: '2000', text: 'Galeria EA, Santa Ponça (Mallorca).' },
          { year: '2001', text: 'Galeria Centro Storico de Florència (Itàlia).' },
          { year: '2002', text: 'Galeria il Ponte IX Premio Internazionale di Arte Europart, Roma (Itàlia).' },
          { year: '2002', text: 'Galeria Hexalfa, Lisboa (Portugal).' },
          { year: '2002', text: 'Fondo Edo. Tempio 2a Edizione, Biella (Itàlia).' },
          { year: '2002', text: 'Galeria Androx, Vigo.' },
          { year: '2002', text: 'Galeria Benarab, Castelló.' },
          { year: '2003', text: 'Galeria Artitude 3r Saló International Petit Format, París (França).' },
          { year: '2004', text: '–i any 2009– Galeria Manuela Talaverano, Sevilla.' },
          { year: '2005', text: 'Museum of Americas Col·lectiva Homenaje al Quijote, Miami (Estats Units).' },
          {
            year: '2005',
            text: 'Col·lectiva Bicentenari Hans-Christian Andersen a les ciutats de Vordinborg, Esbjerg, RibeAnt, Alborg, Herming i Copenhagen (Dinamarca).',
          },
          { year: '2008', text: 'Frankfurter Buchmesse, Frankfurt (Alemanya).' },
          { year: '2009', text: 'Galeria Art22 (Col·lectiva Sant Jordi). Girona.' },
          { year: '2011', text: 'Grup 5 al Blanc. Castell de Montesquiu, Barcelona.' },
          { year: '2012', text: 'IX Saló Internacional. Sant Joan les Fonts, Barcelona.' },
          { year: '2013', text: 'Muestra Internacional de Arte, Galería Artistas. Gijón.' },
          { year: '2013', text: 'Crisolart Galleries. Barcelona.' },
          { year: '2013', text: 'Amizade de Art Nou En Espazo Tambre. Santiago de Compostel·la.' },
        ],
      },
      soloExhibitions: {
        title: 'Exposicions Individuals',
        intro: 'Ha exposat individualment entre altres a:',
        items: [
          { year: '1975', text: 'Banc Mercantil de Manresa. Moià, Barcelona.' },
          { year: '1976', text: '–i any 1982– Caixa de Manlleu. Vic, Barcelona.' },
          { year: '1987', text: '–i anys 1997, 2001, 2003 i 2008– El Casal. Moià, Barcelona.' },
          { year: '1989', text: 'Sala Banca Catalana. Moià, Barcelona.' },
          { year: '2000', text: 'Esart Galeria. Barcelona.' },
          { year: '2001', text: "Galeria Llum d'Art. El Vendrell, Tarragona." },
          { year: '2003', text: '–i any 2004– Galeria Amat. Lleida.' },
          { year: '2008', text: 'Galeria Art22. Girona.' },
          { year: '2009', text: 'Casa del Poble. Blanes, Girona.' },
          { year: '2010', text: 'Castell de Montesquiu. Montesquiu, Barcelona.' },
          { year: '2011', text: 'El Casal. Moià, Barcelona.' },
          { year: '2014', text: 'Biblioteca de Moià. Moià, Barcelona.' },
          { year: '2019', text: 'Biblioteca de Moià. Moià, Barcelona.' },
        ],
      },
      awards: {
        title: 'Premis i Distincions',
        intro: "Des de l'any 1974 fins el 2004, diversos premis de pintura ràpida (una trentena).",
        items: [
          { year: '1976', text: '5è Premi Especial, pintura ràpida, Moià (Barcelona).' },
          { year: '1998', text: "Menció Honorífica, 3r Saló Internacional d'Arts Plàstiques ACEA'S, Barcelona." },
          { year: '1998', text: 'Medalla de Bronze, 42è Saló Internacional de Besiers (França).' },
          { year: '1998', text: 'Diploma de Bronze, 42è Saló Internacional de Besiers (França).' },
          { year: '1999', text: 'Clauer de Plata, Número 0, Cercle Artístic del Moianès, Moià (Barcelona).' },
          { year: '2000', text: "Diploma d'Honor, VIII Premio Internazionale di Arte Contemporanea, Ferrara (Itàlia)." },
          {
            year: '2001',
            text: 'Títol Accademico Correspondente del Verbano, Accademia Internazionale Greci-Marino, Vercelli (Itàlia).',
          },
          { year: '2001', text: "Medalla d'Or, Premi a la Carriera, Casa Editrice Alba, Ferrara (Itàlia)." },
          {
            year: '2002',
            text: "Premi Prestigi, 1r Saló Internacional d'Arts Plàstiques, Sant Jaume de Llierca (Girona).",
          },
          { year: '2002', text: 'Diploma de Mèrit, IX Premi Internazionale di Arte Europart, Roma (Itàlia).' },
          {
            year: '2003',
            text: 'Títol i Medalla Prot. núm. 416 GM (Acca. Gentilicio) Acca. Inter. II, Marzocco de Florència (Itàlia).',
          },
          {
            year: '2003',
            text: "Menció d'Honor, Paisatgisme, 1r Saló Internacional petit format ACEA'S, Barcelona.",
          },
          { year: '2003', text: 'Premi Alba, Ferrara (Itàlia).' },
          {
            year: '2004',
            text: '1r Premi Inter. Europa Stranieri "Sprigiona la Fantasia" Acca. Inter. Santarrita, Torí (Itàlia).',
          },
          {
            year: '2004',
            text: 'Diploma de Mèrit Premi "Leonardo da Vinci" Salone Brunelleschi, Florència (Itàlia).',
          },
          { year: '2004', text: '1r Premi Concurs de Pintura 3a Edició, Sant Jaume de Llierca (Girona).' },
          { year: '2005', text: 'Diploma de Mèrit Michelangelo Buonarroti, Florència (Itàlia).' },
          { year: '2006', text: 'Diploma de Mèrit Sandro Botticelli, Florència (Itàlia).' },
          { year: '2007', text: 'Diploma de Mèrit Premi Alba, Ferrara (Itàlia).' },
          {
            year: '2007',
            text: 'Diploma de Mèrit amb Títol Honorífic Premi Internacional "Il Bronzino", Florència (Itàlia).',
          },
          { year: '2008', text: '4t Premi Concurs de Pintura, Palau Saverdera (Girona).' },
          { year: '2008', text: "Diploma Artista d'Honor VI Saló Internacional, Sant Joan les Fonts (Girona)." },
          { year: '2009', text: 'Premi Honorífic 17a Edició, Camprodon (Girona).' },
          { year: '2010', text: 'Premi Honorífic 3a Edició, Serinyà (Girona).' },
          { year: '2011', text: 'Premi Qualitat Artística, VIII Saló Internacional, Sant Joan les Fonts (Girona).' },
          { year: '2012', text: 'Premi Qualitat Artística, Concurs de Pintura 1a edició, Palau Saverdera (Girona).' },
          { year: '2013', text: 'Diploma al Mérito Artístico, Muestra Internacional de Arte, Galería Artistas, Gijón.' },
          { year: '2013', text: 'Diploma Espazo Tambre. Santiago de Compostel·la.' },
          { year: '2014', text: 'Premi Honorífic, XI Saló Internacional, Sant Joan les Fonts (Girona).' },
          { year: '2015', text: 'Diploma de la Qualitat Artística, Associació Cultural Garrotxa Cultural Olot (Girona).' },
        ],
      },
      associations: {
        title: 'Associacions Artístiques',
        body: "Alcoceba i Serrà és membre de la Federació Internacional d'Artistes Plàstics, ACEA'S, de Barcelona, del Cercle Artístic de Manresa i del Cercle Artístic del Moianès del qual en va ser president des del juliol de 1993 fins a l'octubre de 1999.",
      },
      bibliography: {
        title: 'Bibliografia',
        intro: "Alcoceba i Serrà gaudeix d'una àmplia bibliografia entre la que hi destaca:",
        items: [
          'Guia de Arte 1995/96, 1998, 2001 i 2005. Barcelona.',
          'Catálogo Nacional de Arte CANART 1997/98 i 2000/05. Barcelona.',
          'Arte della Stampa. Edizione 2001. Itàlia.',
          'Artistas del Siglo XXI. Volum II i Volum III. Girona.',
          'Quién y porqué, 2000 i 2001. Madrid.',
          'Graphic Art, 2003. Barcelona.',
          'Artistes pel Fòrum de les Cultures Barcelona, 2004. Barcelona.',
          'Artistas del Mil·lenium. Volum II. Girona.',
          'Catalunya, Color, Poesia i Volum, 2007. Barcelona.',
          "Dizionario Enciclopedico Internazionale d'Arte Moderna e Contemporanea 2000/01, 2001/02, 2002/03, 2003/04, 2004/05 i 2007. Ferrara, Itàlia.",
          'El Arte en su Máxima Expresión, 2012. Edicions Equador. Girona.',
          'Revista de Bissaure, 2011. Edicions Equador. Girona.',
          "Diari Regió 7. Pàg. 16 Societat Galeria, 13 d'agost de 2013.",
          'Diccionari Gal-Art, 2013. Barcelona.',
          'Diari Regió 7. Pàg. 16 Societat Galeria, 2 de setembre de 2014.',
          'Arte Actual, 2015. Edicions Equador. Girona.',
          'Universal Art, 2017. Edicions Equador. Girona.',
        ],
        outro: 'Diverses publicacions a les revistes Gal-Art (Barcelona) i Revistart (Barcelona).',
      },
    },
    footer: {
      copyright: 'Tots els drets reservats',
    },
  },

  es: {
    langAttr: 'es',
    siteTitle: 'Alcoceba Serrà',
    siteSubtitle: 'Óleos sobre lienzo pintados a la espátula',
    metaDescription:
      'Alcoceba Serrà — Óleos sobre lienzo pintados a la espátula, acuarelas. Paisajes, paisajes rurales, bodegones, montañas, ríos.',
    nav: {
      gallery: 'Galería',
      biography: 'Biografía',
    },
    galleryPage: {
      heading: 'Alcoceba Serrà',
      introHighlight: 'Óleos sobre lienzo pintados a la espátula, acuarelas.',
      introBody:
        'Paisajes, paisajes rurales, bodegones, montañas, ríos. Obra principalmente por las provincias de Barcelona, Girona, Tarragona y norte de Italia.',
      worksCount: 'obras',
      filterAll: 'Todas las obras',
      filterOil: 'Óleo sobre lienzo',
      filterWatercolour: 'Acuarela',
    },
    lightbox: {
      close: 'Cerrar',
      prev: 'Anterior',
      next: 'Siguiente',
      dimensions: 'Dimensiones',
      year: 'Año',
      technique: 'Técnica',
      openOriginal: 'Ver imagen original',
    },
    bioPage: {
      heading: 'Biografía',
      subtitle:
        'Obra principalmente por las provincias de Barcelona, Girona, Tarragona y norte de Italia',
      tabs: {
        exhibitions: 'Exposiciones',
        awards: 'Distinciones',
        associations: 'Asociaciones',
        bibliography: 'Bibliografía',
      },
      collectiveExhibitions: {
        title: 'Exposiciones Colectivas',
        intro1:
          'Desde el año 1976 ha participado en diversas exposiciones colectivas por las provincias de Barcelona (Moià, Sabadell, Manresa, Granollers, Igualada, Barcelona), Girona (Blanes, Sant Joan les Fonts, Sant Jaume de Llierca, Girona) y Tarragona (El Vendrell), entre otras.',
        intro2: 'Ha participado en otras muestras colectivas como:',
        items: [
          { year: '1998', text: 'XLII Salón Internacional de Béziers (Francia).' },
          { year: '2000', text: '8º Certamen Internacional Trofeo Remo Brindisi, Ferrara (Italia).' },
          { year: '2000', text: 'Galería Contreras, Almería.' },
          { year: '2000', text: 'Galería EA, Santa Ponça (Mallorca).' },
          { year: '2001', text: 'Galería Centro Storico de Florencia (Italia).' },
          { year: '2002', text: 'Galería il Ponte IX Premio Internazionale di Arte Europart, Roma (Italia).' },
          { year: '2002', text: 'Galería Hexalfa, Lisboa (Portugal).' },
          { year: '2002', text: 'Fondo Edo. Tempio 2ª Edizione, Biella (Italia).' },
          { year: '2002', text: 'Galería Androx, Vigo.' },
          { year: '2002', text: 'Galería Benarab, Castellón.' },
          { year: '2003', text: 'Galería Artitude 3er Salón Internacional Pequeño Formato, París (Francia).' },
          { year: '2004', text: '–y año 2009– Galería Manuela Talaverano, Sevilla.' },
          { year: '2005', text: 'Museum of Americas Colectiva Homenaje al Quijote, Miami (Estados Unidos).' },
          {
            year: '2005',
            text: 'Colectiva Bicentenario Hans-Christian Andersen en las ciudades de Vordinborg, Esbjerg, RibeAnt, Alborg, Herming y Copenhague (Dinamarca).',
          },
          { year: '2008', text: 'Frankfurter Buchmesse, Fráncfort (Alemania).' },
          { year: '2009', text: 'Galería Art22 (Colectiva Sant Jordi). Girona.' },
          { year: '2011', text: 'Grup 5 al Blanc. Castillo de Montesquiu, Barcelona.' },
          { year: '2012', text: 'IX Salón Internacional. Sant Joan les Fonts, Barcelona.' },
          { year: '2013', text: 'Muestra Internacional de Arte, Galería Artistas. Gijón.' },
          { year: '2013', text: 'Crisolart Galleries. Barcelona.' },
          { year: '2013', text: 'Amizade de Art Nou En Espazo Tambre. Santiago de Compostela.' },
        ],
      },
      soloExhibitions: {
        title: 'Exposiciones Individuales',
        intro: 'Ha expuesto individualmente entre otros en:',
        items: [
          { year: '1975', text: 'Banc Mercantil de Manresa. Moià, Barcelona.' },
          { year: '1976', text: '–y año 1982– Caixa de Manlleu. Vic, Barcelona.' },
          { year: '1987', text: '–y años 1997, 2001, 2003 y 2008– El Casal. Moià, Barcelona.' },
          { year: '1989', text: 'Sala Banca Catalana. Moià, Barcelona.' },
          { year: '2000', text: 'Esart Galería. Barcelona.' },
          { year: '2001', text: "Galería Llum d'Art. El Vendrell, Tarragona." },
          { year: '2003', text: '–y año 2004– Galería Amat. Lleida.' },
          { year: '2008', text: 'Galería Art22. Girona.' },
          { year: '2009', text: 'Casa del Poble. Blanes, Girona.' },
          { year: '2010', text: 'Castillo de Montesquiu. Montesquiu, Barcelona.' },
          { year: '2011', text: 'El Casal. Moià, Barcelona.' },
          { year: '2014', text: 'Biblioteca de Moià. Moià, Barcelona.' },
          { year: '2019', text: 'Biblioteca de Moià. Moià, Barcelona.' },
        ],
      },
      awards: {
        title: 'Premios y Distinciones',
        intro: 'Desde el año 1974 hasta el 2004, diversos premios de pintura rápida (una treintena).',
        items: [
          { year: '1976', text: '5º Premio Especial, pintura rápida, Moià (Barcelona).' },
          { year: '1998', text: "Mención Honorífica, 3er Salón Internacional de Artes Plásticas ACEA'S, Barcelona." },
          { year: '1998', text: 'Medalla de Bronce, 42º Salón Internacional de Béziers (Francia).' },
          { year: '1998', text: 'Diploma de Bronce, 42º Salón Internacional de Béziers (Francia).' },
          { year: '1999', text: 'Llavero de Plata, Número 0, Cercle Artístic del Moianès, Moià (Barcelona).' },
          { year: '2000', text: 'Diploma de Honor, VIII Premio Internazionale di Arte Contemporanea, Ferrara (Italia).' },
          {
            year: '2001',
            text: 'Título Accademico Correspondente del Verbano, Accademia Internazionale Greci-Marino, Vercelli (Italia).',
          },
          { year: '2001', text: 'Medalla de Oro, Premio a la Carriera, Casa Editrice Alba, Ferrara (Italia).' },
          {
            year: '2002',
            text: 'Premio Prestigio, 1er Salón Internacional de Artes Plásticas, Sant Jaume de Llierca (Girona).',
          },
          { year: '2002', text: 'Diploma de Mérito, IX Premio Internazionale di Arte Europart, Roma (Italia).' },
          {
            year: '2003',
            text: 'Título y Medalla Prot. núm. 416 GM (Acca. Gentilicio) Acca. Inter. II, Marzocco de Florencia (Italia).',
          },
          {
            year: '2003',
            text: "Mención de Honor, Paisajismo, 1er Salón Internacional pequeño formato ACEA'S, Barcelona.",
          },
          { year: '2003', text: 'Premio Alba, Ferrara (Italia).' },
          {
            year: '2004',
            text: '1er Premio Inter. Europa Stranieri "Sprigiona la Fantasia" Acca. Inter. Santarrita, Turín (Italia).',
          },
          {
            year: '2004',
            text: 'Diploma de Mérito Premio "Leonardo da Vinci" Salone Brunelleschi, Florencia (Italia).',
          },
          { year: '2004', text: '1er Premio Concurso de Pintura 3ª Edición, Sant Jaume de Llierca (Girona).' },
          { year: '2005', text: 'Diploma de Mérito Michelangelo Buonarroti, Florencia (Italia).' },
          { year: '2006', text: 'Diploma de Mérito Sandro Botticelli, Florencia (Italia).' },
          { year: '2007', text: 'Diploma de Mérito Premio Alba, Ferrara (Italia).' },
          {
            year: '2007',
            text: 'Diploma de Mérito con Título Honorífico Premio Internacional "Il Bronzino", Florencia (Italia).',
          },
          { year: '2008', text: '4º Premio Concurso de Pintura, Palau Saverdera (Girona).' },
          { year: '2008', text: 'Diploma Artista de Honor VI Salón Internacional, Sant Joan les Fonts (Girona).' },
          { year: '2009', text: 'Premio Honorífico 17ª Edición, Camprodon (Girona).' },
          { year: '2010', text: 'Premio Honorífico 3ª Edición, Serinyà (Girona).' },
          { year: '2011', text: 'Premio Calidad Artística, VIII Salón Internacional, Sant Joan les Fonts (Girona).' },
          { year: '2012', text: 'Premio Calidad Artística, Concurso de Pintura 1ª edición, Palau Saverdera (Girona).' },
          { year: '2013', text: 'Diploma al Mérito Artístico, Muestra Internacional de Arte, Galería Artistas, Gijón.' },
          { year: '2013', text: 'Diploma Espazo Tambre. Santiago de Compostela.' },
          { year: '2014', text: 'Premio Honorífico, XI Salón Internacional, Sant Joan les Fonts (Girona).' },
          { year: '2015', text: 'Diploma a la Calidad Artística, Associació Cultural Garrotxa Cultural Olot (Girona).' },
        ],
      },
      associations: {
        title: 'Asociaciones Artísticas',
        body: "Alcoceba i Serrà es miembro de la Federación Internacional de Artistas Plásticos, ACEA'S, de Barcelona, del Cercle Artístic de Manresa y del Cercle Artístic del Moianès, del cual fue presidente desde julio de 1993 hasta octubre de 1999.",
      },
      bibliography: {
        title: 'Bibliografía',
        intro: 'Alcoceba i Serrà cuenta con una amplia bibliografía entre la que destaca:',
        items: [
          'Guía de Arte 1995/96, 1998, 2001 y 2005. Barcelona.',
          'Catálogo Nacional de Arte CANART 1997/98 y 2000/05. Barcelona.',
          'Arte della Stampa. Edizione 2001. Italia.',
          'Artistas del Siglo XXI. Volumen II y Volumen III. Girona.',
          'Quién y porqué, 2000 y 2001. Madrid.',
          'Graphic Art, 2003. Barcelona.',
          'Artistes pel Fòrum de les Cultures Barcelona, 2004. Barcelona.',
          'Artistas del Mil·lenium. Volumen II. Girona.',
          'Catalunya, Color, Poesia i Volum, 2007. Barcelona.',
          "Dizionario Enciclopedico Internazionale d'Arte Moderna e Contemporanea 2000/01, 2001/02, 2002/03, 2003/04, 2004/05 y 2007. Ferrara, Italia.",
          'El Arte en su Máxima Expresión, 2012. Edicions Equador. Girona.',
          'Revista de Bissaure, 2011. Edicions Equador. Girona.',
          'Diari Regió 7. Pág. 16 Societat Galeria, 13 de agosto de 2013.',
          'Diccionari Gal-Art, 2013. Barcelona.',
          'Diari Regió 7. Pág. 16 Societat Galeria, 2 de septiembre de 2014.',
          'Arte Actual, 2015. Edicions Equador. Girona.',
          'Universal Art, 2017. Edicions Equador. Girona.',
        ],
        outro: 'Diversas publicaciones en las revistas Gal-Art (Barcelona) y Revistart (Barcelona).',
      },
    },
    footer: {
      copyright: 'Todos los derechos reservados',
    },
  },

  en: {
    langAttr: 'en',
    siteTitle: 'Alcoceba Serrà',
    siteSubtitle: 'Palette knife oil paintings on canvas',
    metaDescription:
      'Alcoceba Serrà — Palette knife oil paintings on canvas, watercolours. Landscapes, rural scenes, still lifes, mountains, rivers.',
    nav: {
      gallery: 'Gallery',
      biography: 'Biography',
    },
    galleryPage: {
      heading: 'Alcoceba Serrà',
      introHighlight: 'Palette knife oil paintings on canvas, watercolours.',
      introBody:
        'Landscapes, rural scenes, still lifes, mountains, rivers. Artworks primarily across the provinces of Barcelona, Girona, Tarragona and Northern Italy.',
      worksCount: 'artworks',
      filterAll: 'All works',
      filterOil: 'Oil on canvas',
      filterWatercolour: 'Watercolour',
    },
    lightbox: {
      close: 'Close',
      prev: 'Previous',
      next: 'Next',
      dimensions: 'Dimensions',
      year: 'Year',
      technique: 'Technique',
      openOriginal: 'View original image',
    },
    bioPage: {
      heading: 'Biography',
      subtitle:
        'Artworks primarily across the provinces of Barcelona, Girona, Tarragona and Northern Italy',
      tabs: {
        exhibitions: 'Exhibitions',
        awards: 'Awards',
        associations: 'Associations',
        bibliography: 'Bibliography',
      },
      collectiveExhibitions: {
        title: 'Group Exhibitions',
        intro1:
          'Since 1976 he has participated in numerous group exhibitions across the provinces of Barcelona (Moià, Sabadell, Manresa, Granollers, Igualada, Barcelona), Girona (Blanes, Sant Joan les Fonts, Sant Jaume de Llierca, Girona) and Tarragona (El Vendrell), among others.',
        intro2: 'He has also taken part in international and national group exhibitions including:',
        items: [
          { year: '1998', text: '42nd International Salon of Béziers (France).' },
          { year: '2000', text: '8th International Remo Brindisi Trophy Contest, Ferrara (Italy).' },
          { year: '2000', text: 'Contreras Gallery, Almería.' },
          { year: '2000', text: 'EA Gallery, Santa Ponça (Mallorca).' },
          { year: '2001', text: 'Centro Storico Gallery, Florence (Italy).' },
          { year: '2002', text: 'Il Ponte Gallery 9th International Art Prize Europart, Rome (Italy).' },
          { year: '2002', text: 'Hexalfa Gallery, Lisbon (Portugal).' },
          { year: '2002', text: 'Fondo Edo. Tempio 2nd Edition, Biella (Italy).' },
          { year: '2002', text: 'Androx Gallery, Vigo.' },
          { year: '2002', text: 'Benarab Gallery, Castellón.' },
          { year: '2003', text: 'Artitude Gallery 3rd International Small Format Salon, Paris (France).' },
          { year: '2004', text: '–and 2009– Manuela Talaverano Gallery, Seville.' },
          { year: '2005', text: 'Museum of the Americas Group Exhibition Homage to Don Quixote, Miami (United States).' },
          {
            year: '2005',
            text: 'Hans-Christian Andersen Bicentenary Group Exhibition in the cities of Vordinborg, Esbjerg, RibeAnt, Alborg, Herming and Copenhagen (Denmark).',
          },
          { year: '2008', text: 'Frankfurter Buchmesse, Frankfurt (Germany).' },
          { year: '2009', text: 'Art22 Gallery (Sant Jordi Group Exhibition). Girona.' },
          { year: '2011', text: 'Grup 5 al Blanc. Montesquiu Castle, Barcelona.' },
          { year: '2012', text: '9th International Salon. Sant Joan les Fonts, Barcelona.' },
          { year: '2013', text: 'International Art Exhibition, Galería Artistas. Gijón.' },
          { year: '2013', text: 'Crisolart Galleries. Barcelona.' },
          { year: '2013', text: 'Amizade de Art Nou En Espazo Tambre. Santiago de Compostela.' },
        ],
      },
      soloExhibitions: {
        title: 'Solo Exhibitions',
        intro: 'He has held solo exhibitions at venues including:',
        items: [
          { year: '1975', text: 'Banc Mercantil de Manresa. Moià, Barcelona.' },
          { year: '1976', text: '–and 1982– Caixa de Manlleu. Vic, Barcelona.' },
          { year: '1987', text: '–and 1997, 2001, 2003 and 2008– El Casal. Moià, Barcelona.' },
          { year: '1989', text: 'Sala Banca Catalana. Moià, Barcelona.' },
          { year: '2000', text: 'Esart Gallery. Barcelona.' },
          { year: '2001', text: "Llum d'Art Gallery. El Vendrell, Tarragona." },
          { year: '2003', text: '–and 2004– Amat Gallery. Lleida.' },
          { year: '2008', text: 'Art22 Gallery. Girona.' },
          { year: '2009', text: 'Casa del Poble. Blanes, Girona.' },
          { year: '2010', text: 'Montesquiu Castle. Montesquiu, Barcelona.' },
          { year: '2011', text: 'El Casal. Moià, Barcelona.' },
          { year: '2014', text: 'Moià Library. Moià, Barcelona.' },
          { year: '2019', text: 'Moià Library. Moià, Barcelona.' },
        ],
      },
      awards: {
        title: 'Awards & Distinctions',
        intro: 'From 1974 to 2004, recipient of around thirty plein-air speed painting prizes.',
        items: [
          { year: '1976', text: '5th Special Prize, speed painting, Moià (Barcelona).' },
          { year: '1998', text: "Honourable Mention, 3rd ACEA'S International Fine Arts Salon, Barcelona." },
          { year: '1998', text: 'Bronze Medal, 42nd International Salon of Béziers (France).' },
          { year: '1998', text: 'Bronze Diploma, 42nd International Salon of Béziers (France).' },
          { year: '1999', text: 'Silver Keyring, Number 0, Cercle Artístic del Moianès, Moià (Barcelona).' },
          { year: '2000', text: 'Diploma of Honour, 8th Premio Internazionale di Arte Contemporanea, Ferrara (Italy).' },
          {
            year: '2001',
            text: 'Accademico Correspondente del Verbano Title, Accademia Internazionale Greci-Marino, Vercelli (Italy).',
          },
          { year: '2001', text: 'Gold Medal, Career Award, Casa Editrice Alba, Ferrara (Italy).' },
          {
            year: '2002',
            text: 'Prestige Award, 1st International Fine Arts Salon, Sant Jaume de Llierca (Girona).',
          },
          { year: '2002', text: 'Diploma of Merit, 9th Premio Internazionale di Arte Europart, Rome (Italy).' },
          {
            year: '2003',
            text: 'Title and Medal Prot. no. 416 GM (Acca. Gentilicio) Acca. Inter. II, Marzocco of Florence (Italy).',
          },
          {
            year: '2003',
            text: "Honourable Mention, Landscape Painting, 1st ACEA'S International Small Format Salon, Barcelona.",
          },
          { year: '2003', text: 'Alba Prize, Ferrara (Italy).' },
          {
            year: '2004',
            text: '1st International Prize Europa Stranieri "Sprigiona la Fantasia" Acca. Inter. Santarrita, Turin (Italy).',
          },
          {
            year: '2004',
            text: 'Diploma of Merit "Leonardo da Vinci" Award, Salone Brunelleschi, Florence (Italy).',
          },
          { year: '2004', text: '1st Prize Painting Competition 3rd Edition, Sant Jaume de Llierca (Girona).' },
          { year: '2005', text: 'Diploma of Merit Michelangelo Buonarroti, Florence (Italy).' },
          { year: '2006', text: 'Diploma of Merit Sandro Botticelli, Florence (Italy).' },
          { year: '2007', text: 'Diploma of Merit Alba Prize, Ferrara (Italy).' },
          {
            year: '2007',
            text: 'Diploma of Merit with Honorary Title International Award "Il Bronzino", Florence (Italy).',
          },
          { year: '2008', text: '4th Prize Painting Competition, Palau Saverdera (Girona).' },
          { year: '2008', text: 'Guest of Honour Artist Diploma 6th International Salon, Sant Joan les Fonts (Girona).' },
          { year: '2009', text: 'Honorary Award 17th Edition, Camprodon (Girona).' },
          { year: '2010', text: 'Honorary Award 3rd Edition, Serinyà (Girona).' },
          { year: '2011', text: 'Artistic Quality Award, 8th International Salon, Sant Joan les Fonts (Girona).' },
          { year: '2012', text: 'Artistic Quality Award, Painting Competition 1st Edition, Palau Saverdera (Girona).' },
          { year: '2013', text: 'Diploma for Artistic Merit, International Art Exhibition, Galería Artistas, Gijón.' },
          { year: '2013', text: 'Espazo Tambre Diploma. Santiago de Compostela.' },
          { year: '2014', text: 'Honorary Award, 11th International Salon, Sant Joan les Fonts (Girona).' },
          { year: '2015', text: 'Diploma for Artistic Quality, Associació Cultural Garrotxa Cultural Olot (Girona).' },
        ],
      },
      associations: {
        title: 'Artistic Associations',
        body: "Alcoceba i Serrà is a member of the International Federation of Fine Artists (ACEA'S) in Barcelona, the Cercle Artístic de Manresa, and the Cercle Artístic del Moianès, where he served as President from July 1993 to October 1999.",
      },
      bibliography: {
        title: 'Bibliography',
        intro: 'Alcoceba i Serrà is featured in an extensive bibliography, most notably:',
        items: [
          'Guia de Arte 1995/96, 1998, 2001 and 2005. Barcelona.',
          'Catálogo Nacional de Arte CANART 1997/98 and 2000/05. Barcelona.',
          'Arte della Stampa. Edizione 2001. Italy.',
          'Artistas del Siglo XXI. Volume II and Volume III. Girona.',
          'Quién y porqué, 2000 and 2001. Madrid.',
          'Graphic Art, 2003. Barcelona.',
          'Artistes pel Fòrum de les Cultures Barcelona, 2004. Barcelona.',
          'Artistas del Mil·lenium. Volume II. Girona.',
          'Catalunya, Color, Poesia i Volum, 2007. Barcelona.',
          "Dizionario Enciclopedico Internazionale d'Arte Moderna e Contemporanea 2000/01, 2001/02, 2002/03, 2003/04, 2004/05 and 2007. Ferrara, Italy.",
          'El Arte en su Máxima Expresión, 2012. Edicions Equador. Girona.',
          'Revista de Bissaure, 2011. Edicions Equador. Girona.',
          'Diari Regió 7. P. 16 Societat Galeria, 13 August 2013.',
          'Diccionari Gal-Art, 2013. Barcelona.',
          'Diari Regió 7. P. 16 Societat Galeria, 2 September 2014.',
          'Arte Actual, 2015. Edicions Equador. Girona.',
          'Universal Art, 2017. Edicions Equador. Girona.',
        ],
        outro: 'Numerous features in the art magazines Gal-Art (Barcelona) and Revistart (Barcelona).',
      },
    },
    footer: {
      copyright: 'All rights reserved',
    },
  },
};

export function getPagePath(locale: Locale, page: 'gallery' | 'biography'): string {
  if (locale === 'ca') {
    return page === 'gallery' ? '/' : '/biografia/';
  }
  return page === 'gallery' ? `/${locale}/` : `/${locale}/biografia/`;
}
