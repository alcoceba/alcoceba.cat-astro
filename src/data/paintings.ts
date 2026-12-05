export type Locale = 'ca' | 'es' | 'en';

export interface Painting {
  id: number;
  slug: string;
  filename: string;
  thumb: string;
  full: string;
  width: number;
  height: number;
  dimensions: string;
  year: string;
  title: Record<Locale, string>;
  technique: Record<Locale, string>;
  notes?: Record<Locale, string>;
}

export const PAINTINGS: Painting[] = [
  {
    "id": 1,
    "slug": "la-tosca",
    "filename": "la-tosca.jpg",
    "thumb": "/gallery/thumb/la-tosca.webp",
    "full": "/gallery/jpg/la-tosca.jpg",
    "width": 1398,
    "height": 1038,
    "dimensions": "61x50",
    "year": "2011",
    "title": {
      "ca": "La Tosca",
      "es": "La Tosca",
      "en": "La Tosca"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 2,
    "slug": "pont-sant-miquel-campmajor",
    "filename": "pont-sant-miquel-campmajor.jpg",
    "thumb": "/gallery/thumb/pont-sant-miquel-campmajor.webp",
    "full": "/gallery/jpg/pont-sant-miquel-campmajor.jpg",
    "width": 1065,
    "height": 1054,
    "dimensions": "70x70",
    "year": "2010",
    "title": {
      "ca": "Pont de Sant Miquel de Campmajor (Girona)",
      "es": "Puente de Sant Miquel de Campmajor (Girona)",
      "en": "Bridge of Sant Miquel de Campmajor (Girona)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 3,
    "slug": "montserrat",
    "filename": "montserrat.jpg",
    "thumb": "/gallery/thumb/montserrat.webp",
    "full": "/gallery/jpg/montserrat.jpg",
    "width": 1026,
    "height": 1294,
    "dimensions": "73x60",
    "year": "2004",
    "title": {
      "ca": "Montserrat",
      "es": "Montserrat",
      "en": "Montserrat"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 4,
    "slug": "alaro-mallorca",
    "filename": "alaro-mallorca.jpg",
    "thumb": "/gallery/thumb/alaro-mallorca.webp",
    "full": "/gallery/jpg/alaro-mallorca.jpg",
    "width": 1165,
    "height": 1180,
    "dimensions": "70x70",
    "year": "2010",
    "title": {
      "ca": "Alaró (Mallorca)",
      "es": "Alaró (Mallorca)",
      "en": "Alaró (Mallorca)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 5,
    "slug": "alhambra",
    "filename": "alhambra.jpg",
    "thumb": "/gallery/thumb/alhambra.webp",
    "full": "/gallery/jpg/alhambra.jpg",
    "width": 1340,
    "height": 1040,
    "dimensions": "81x65",
    "year": "2005",
    "title": {
      "ca": "L'Alhambra",
      "es": "La Alhambra",
      "en": "The Alhambra"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 6,
    "slug": "andalusia",
    "filename": "andalusia.jpg",
    "thumb": "/gallery/thumb/andalusia.webp",
    "full": "/gallery/jpg/andalusia.jpg",
    "width": 1106,
    "height": 880,
    "dimensions": "41x33",
    "year": "2003",
    "title": {
      "ca": "Paisatge d'Andalusia",
      "es": "Paisaje de Andalucía",
      "en": "Andalusia Landscape"
    },
    "technique": {
      "ca": "Oli",
      "es": "Óleo",
      "en": "Oil"
    }
  },
  {
    "id": 7,
    "slug": "aquarela",
    "filename": "aquarela.jpg",
    "thumb": "/gallery/thumb/aquarela.webp",
    "full": "/gallery/jpg/aquarela.jpg",
    "width": 1689,
    "height": 1113,
    "dimensions": "30x21",
    "year": "",
    "title": {
      "ca": "Aquarel·la",
      "es": "Acuarela",
      "en": "Watercolour"
    },
    "technique": {
      "ca": "Aquarel·la",
      "es": "Acuarela",
      "en": "Watercolour"
    }
  },
  {
    "id": 8,
    "slug": "balaguer",
    "filename": "balaguer.jpg",
    "thumb": "/gallery/thumb/balaguer.webp",
    "full": "/gallery/jpg/balaguer.jpg",
    "width": 1196,
    "height": 1170,
    "dimensions": "70x70",
    "year": "2004",
    "title": {
      "ca": "Balaguer",
      "es": "Balaguer",
      "en": "Balaguer"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 9,
    "slug": "bassa-pollancres",
    "filename": "bassa-pollancres.jpg",
    "thumb": "/gallery/thumb/bassa-pollancres.webp",
    "full": "/gallery/jpg/bassa-pollancres.jpg",
    "width": 1226,
    "height": 1016,
    "dimensions": "61x50",
    "year": "2015",
    "title": {
      "ca": "Bassa amb pollancres",
      "es": "Balsa con chopos",
      "en": "Pond with Poplars"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 10,
    "slug": "bosc-uzmayo",
    "filename": "bosc-uzmayo.jpg",
    "thumb": "/gallery/thumb/bosc-uzmayo.webp",
    "full": "/gallery/jpg/bosc-uzmayo.jpg",
    "width": 1030,
    "height": 1044,
    "dimensions": "70x70",
    "year": "2010",
    "title": {
      "ca": "Bosc Uzmayo",
      "es": "Bosque Uzmayo",
      "en": "Uzmayo Forest"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 11,
    "slug": "cami-coma-moia",
    "filename": "cami-coma-moia.jpg",
    "thumb": "/gallery/thumb/cami-coma-moia.webp",
    "full": "/gallery/jpg/cami-coma-moia.jpg",
    "width": 1044,
    "height": 1368,
    "dimensions": "",
    "year": "",
    "title": {
      "ca": "Camí de la Coma",
      "es": "Camino de la Coma",
      "en": "La Coma Path"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    },
    "notes": {
      "ca": "Paisatge Camí de la Coma (detall plàtans)",
      "es": "Paisaje Camino de la Coma (detalle plátanos)",
      "en": "La Coma Path landscape (plane trees detail)"
    }
  },
  {
    "id": 12,
    "slug": "cami-ferrerons",
    "filename": "cami-ferrerons.jpg",
    "thumb": "/gallery/thumb/cami-ferrerons.webp",
    "full": "/gallery/jpg/cami-ferrerons.jpg",
    "width": 1260,
    "height": 1019,
    "dimensions": "60x81",
    "year": "1996",
    "title": {
      "ca": "Camí de Ferrerons (Moià)",
      "es": "Camino de Ferrerons (Moià)",
      "en": "Ferrerons Path (Moià)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 13,
    "slug": "cami",
    "filename": "cami.jpg",
    "thumb": "/gallery/thumb/cami.webp",
    "full": "/gallery/jpg/cami.jpg",
    "width": 1041,
    "height": 1392,
    "dimensions": "75x55",
    "year": "2013",
    "title": {
      "ca": "Camí",
      "es": "Camino",
      "en": "Path"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 14,
    "slug": "capella-les-hortes",
    "filename": "capella-les-hortes.jpg",
    "thumb": "/gallery/thumb/capella-les-hortes.webp",
    "full": "/gallery/jpg/capella-les-hortes.jpg",
    "width": 824,
    "height": 1044,
    "dimensions": "41x33",
    "year": "2010",
    "title": {
      "ca": "La capella de les Hortes",
      "es": "La capilla de les Hortes",
      "en": "Chapel of Les Hortes"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 15,
    "slug": "castellers-montserrat",
    "filename": "castellers-montserrat.jpg",
    "thumb": "/gallery/thumb/castellers-montserrat.webp",
    "full": "/gallery/jpg/castellers-montserrat.jpg",
    "width": 970,
    "height": 1476,
    "dimensions": "81x54",
    "year": "2006",
    "title": {
      "ca": "Plaça Major amb castellers pilar de dos (Montserrat)",
      "es": "Plaza Mayor con castellers pilar de dos (Montserrat)",
      "en": "Main Square with Human Towers (Montserrat)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 16,
    "slug": "costa-brava",
    "filename": "costa-brava.jpg",
    "thumb": "/gallery/thumb/costa-brava.webp",
    "full": "/gallery/jpg/costa-brava.jpg",
    "width": 1076,
    "height": 1106,
    "dimensions": "70x70",
    "year": "2013",
    "title": {
      "ca": "Paisatge - Costa Brava",
      "es": "Paisaje - Costa Brava",
      "en": "Landscape - Costa Brava"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 17,
    "slug": "el-parc-llac-moia",
    "filename": "el-parc-llac-moia.jpg",
    "thumb": "/gallery/thumb/el-parc-llac-moia.webp",
    "full": "/gallery/jpg/el-parc-llac-moia.jpg",
    "width": 1230,
    "height": 1187,
    "dimensions": "70x70",
    "year": "2013",
    "title": {
      "ca": "El Parc (Moià)",
      "es": "El Parque (Moià)",
      "en": "The Park (Moià)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 18,
    "slug": "el-parc-moia",
    "filename": "el-parc-moia.jpg",
    "thumb": "/gallery/thumb/el-parc-moia.webp",
    "full": "/gallery/jpg/el-parc-moia.jpg",
    "width": 1485,
    "height": 980,
    "dimensions": "81x54",
    "year": "2007",
    "title": {
      "ca": "El Parc (Moià)",
      "es": "El Parque (Moià)",
      "en": "The Park (Moià)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 19,
    "slug": "el-parc",
    "filename": "el-parc.jpg",
    "thumb": "/gallery/thumb/el-parc.webp",
    "full": "/gallery/jpg/el-parc.jpg",
    "width": 1130,
    "height": 1130,
    "dimensions": "70x70",
    "year": "2008",
    "title": {
      "ca": "El Parc (Moià)",
      "es": "El Parque (Moià)",
      "en": "The Park (Moià)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 20,
    "slug": "el-pedraforca",
    "filename": "el-pedraforca.jpg",
    "thumb": "/gallery/thumb/el-pedraforca.webp",
    "full": "/gallery/jpg/el-pedraforca.jpg",
    "width": 1035,
    "height": 1398,
    "dimensions": "",
    "year": "",
    "title": {
      "ca": "El Pedraforca",
      "es": "El Pedraforca",
      "en": "Pedraforca"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 21,
    "slug": "esquirol",
    "filename": "esquirol.jpg",
    "thumb": "/gallery/thumb/esquirol.webp",
    "full": "/gallery/jpg/esquirol.jpg",
    "width": 1406,
    "height": 986,
    "dimensions": "26x18",
    "year": "2018",
    "title": {
      "ca": "Esquirol",
      "es": "Ardilla",
      "en": "Squirrel"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 22,
    "slug": "estais-pallars-sobira",
    "filename": "estais-pallars-sobira.jpg",
    "thumb": "/gallery/thumb/estais-pallars-sobira.webp",
    "full": "/gallery/jpg/estais-pallars-sobira.jpg",
    "width": 1476,
    "height": 1147,
    "dimensions": "41x33",
    "year": "2010",
    "title": {
      "ca": "Estaís (Pallars Sobirà)",
      "es": "Estaís (Pallars Sobirà)",
      "en": "Estaís (Pallars Sobirà)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 23,
    "slug": "fageda-montseny",
    "filename": "fageda-montseny.jpg",
    "thumb": "/gallery/thumb/fageda-montseny.webp",
    "full": "/gallery/jpg/fageda-montseny.jpg",
    "width": 1062,
    "height": 1342,
    "dimensions": "100x81",
    "year": "2008",
    "title": {
      "ca": "Fageda riera del Montseny",
      "es": "Hayedo en la riera del Montseny",
      "en": "Beech Forest by the Montseny Stream"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 24,
    "slug": "fageda-vall-den-bas",
    "filename": "fageda-vall-den-bas.jpg",
    "thumb": "/gallery/thumb/fageda-vall-den-bas.webp",
    "full": "/gallery/jpg/fageda-vall-den-bas.jpg",
    "width": 1470,
    "height": 1146,
    "dimensions": "92x73",
    "year": "2003",
    "title": {
      "ca": "Fageda de la Vall d'en Bas",
      "es": "Hayedo de la Vall d'en Bas",
      "en": "Beech Forest of Vall d'en Bas"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 25,
    "slug": "font-del-prat",
    "filename": "font-del-prat.jpg",
    "thumb": "/gallery/thumb/font-del-prat.webp",
    "full": "/gallery/jpg/font-del-prat.jpg",
    "width": 1573,
    "height": 1095,
    "dimensions": "60x81",
    "year": "1996",
    "title": {
      "ca": "Font del Prat",
      "es": "Font del Prat",
      "en": "Font del Prat"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 26,
    "slug": "girona-sant-llorenc",
    "filename": "girona-sant-llorenc.jpg",
    "thumb": "/gallery/thumb/girona-sant-llorenc.webp",
    "full": "/gallery/jpg/girona-sant-llorenc.jpg",
    "width": 832,
    "height": 1440,
    "dimensions": "55x33",
    "year": "2009",
    "title": {
      "ca": "Carrer de Sant Llorenç (Girona)",
      "es": "Calle de Sant Llorenç (Girona)",
      "en": "Sant Llorenç Street (Girona)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 27,
    "slug": "interior",
    "filename": "interior.jpg",
    "thumb": "/gallery/thumb/interior.webp",
    "full": "/gallery/jpg/interior.jpg",
    "width": 1254,
    "height": 1038,
    "dimensions": "60x73",
    "year": "1988",
    "title": {
      "ca": "Interior",
      "es": "Interior",
      "en": "Indoor"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 28,
    "slug": "jardi",
    "filename": "jardi.jpg",
    "thumb": "/gallery/thumb/jardi.webp",
    "full": "/gallery/jpg/jardi.jpg",
    "width": 1054,
    "height": 1330,
    "dimensions": "81x65",
    "year": "2005",
    "title": {
      "ca": "Darrera el jardí",
      "es": "Detrás del jardín",
      "en": "Behind the Garden"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 29,
    "slug": "la-garrotxa",
    "filename": "la-garrotxa.jpg",
    "thumb": "/gallery/thumb/la-garrotxa.webp",
    "full": "/gallery/jpg/la-garrotxa.jpg",
    "width": 1140,
    "height": 1154,
    "dimensions": "70x70",
    "year": "2014",
    "title": {
      "ca": "Paisatge de la Garrotxa",
      "es": "Paisaje de la Garrotxa",
      "en": "La Garrotxa Landscape"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 30,
    "slug": "marina-costa-brava",
    "filename": "marina-costa-brava.jpg",
    "thumb": "/gallery/thumb/marina-costa-brava.webp",
    "full": "/gallery/jpg/marina-costa-brava.jpg",
    "width": 1048,
    "height": 1391,
    "dimensions": "55x46",
    "year": "2014",
    "title": {
      "ca": "Marina - Costa Brava",
      "es": "Marina - Costa Brava",
      "en": "Seascape - Costa Brava"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 31,
    "slug": "moia-aquarela",
    "filename": "moia-aquarela.jpg",
    "thumb": "/gallery/thumb/moia-aquarela.webp",
    "full": "/gallery/jpg/moia-aquarela.jpg",
    "width": 1388,
    "height": 1064,
    "dimensions": "60x46",
    "year": "2009",
    "title": {
      "ca": "Moià vista des del Jo",
      "es": "Moià vista desde el Jo",
      "en": "View of Moià from El Jo"
    },
    "technique": {
      "ca": "Aquarel·la",
      "es": "Acuarela",
      "en": "Watercolour"
    }
  },
  {
    "id": 32,
    "slug": "moia-nevat",
    "filename": "moia-nevat.jpg",
    "thumb": "/gallery/thumb/moia-nevat.webp",
    "full": "/gallery/jpg/moia-nevat.jpg",
    "width": 1170,
    "height": 1144,
    "dimensions": "70x70",
    "year": "2009",
    "title": {
      "ca": "Vista de Moià nevat",
      "es": "Vista de Moià nevado",
      "en": "View of Snowy Moià"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 33,
    "slug": "moia",
    "filename": "moia.jpg",
    "thumb": "/gallery/thumb/moia.webp",
    "full": "/gallery/jpg/moia.jpg",
    "width": 1410,
    "height": 1065,
    "dimensions": "81x60",
    "year": "2007",
    "title": {
      "ca": "Vista de Moià des del camí del Castellnou",
      "es": "Vista de Moià desde el camino del Castellnou",
      "en": "View of Moià from the Castellnou Path"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 34,
    "slug": "moianes-paisatge",
    "filename": "moianes-paisatge.jpg",
    "thumb": "/gallery/thumb/moianes-paisatge.webp",
    "full": "/gallery/jpg/moianes-paisatge.jpg",
    "width": 1572,
    "height": 1125,
    "dimensions": "46x38",
    "year": "2000",
    "title": {
      "ca": "Pollancres i avets",
      "es": "Chopos y abetos",
      "en": "Poplars and Firs"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 35,
    "slug": "moianes",
    "filename": "moianes.jpg",
    "thumb": "/gallery/thumb/moianes.webp",
    "full": "/gallery/jpg/moianes.jpg",
    "width": 1370,
    "height": 812,
    "dimensions": "55x33",
    "year": "2018",
    "title": {
      "ca": "Posta de Sol",
      "es": "Atardecer",
      "en": "Sunset"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 36,
    "slug": "moli-nou-moia",
    "filename": "moli-nou-moia.jpg",
    "thumb": "/gallery/thumb/moli-nou-moia.webp",
    "full": "/gallery/jpg/moli-nou-moia.jpg",
    "width": 1011,
    "height": 1000,
    "dimensions": "70x70",
    "year": "2018",
    "title": {
      "ca": "Molí Nou (Moià)",
      "es": "Molí Nou (Moià)",
      "en": "Molí Nou (Moià)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 37,
    "slug": "moli-nou-taules",
    "filename": "moli-nou-taules.jpg",
    "thumb": "/gallery/thumb/moli-nou-taules.webp",
    "full": "/gallery/jpg/moli-nou-taules.jpg",
    "width": 1320,
    "height": 1050,
    "dimensions": "61x50",
    "year": "2000",
    "title": {
      "ca": "Molí Nou racó de taules",
      "es": "Molí Nou rincón de mesas",
      "en": "Molí Nou Picnic Corner"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 38,
    "slug": "monells",
    "filename": "monells.jpg",
    "thumb": "/gallery/thumb/monells.webp",
    "full": "/gallery/jpg/monells.jpg",
    "width": 1356,
    "height": 1080,
    "dimensions": "33x41",
    "year": "2008",
    "title": {
      "ca": "Carrer dels Arcs (Monells, Girona)",
      "es": "Calle dels Arcs (Monells, Girona)",
      "en": "Dels Arcs Street (Monells, Girona)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 39,
    "slug": "montgarri",
    "filename": "montgarri.jpg",
    "thumb": "/gallery/thumb/montgarri.webp",
    "full": "/gallery/jpg/montgarri.jpg",
    "width": 1125,
    "height": 1299,
    "dimensions": "65x54",
    "year": "2002",
    "title": {
      "ca": "Montgarri (Vall d'Aran)",
      "es": "Montgarri (Vall d'Aran)",
      "en": "Montgarri (Vall d'Aran)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 40,
    "slug": "montseny-cami",
    "filename": "montseny-cami.jpg",
    "thumb": "/gallery/thumb/montseny-cami.webp",
    "full": "/gallery/jpg/montseny-cami.jpg",
    "width": 1090,
    "height": 1371,
    "dimensions": "100x81",
    "year": "2006",
    "title": {
      "ca": "Camí del Montseny",
      "es": "Camino del Montseny",
      "en": "Montseny Path"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 41,
    "slug": "montserrat-bages",
    "filename": "montserrat-bages.jpg",
    "thumb": "/gallery/thumb/montserrat-bages.webp",
    "full": "/gallery/jpg/montserrat-bages.jpg",
    "width": 1064,
    "height": 1290,
    "dimensions": "73x60",
    "year": "2004",
    "title": {
      "ca": "Montserrat",
      "es": "Montserrat",
      "en": "Montserrat"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 42,
    "slug": "montserrat-vacarisses",
    "filename": "montserrat-vacarisses.jpg",
    "thumb": "/gallery/thumb/montserrat-vacarisses.webp",
    "full": "/gallery/jpg/montserrat-vacarisses.jpg",
    "width": 990,
    "height": 1281,
    "dimensions": "92x73",
    "year": "2004",
    "title": {
      "ca": "Montserrat des de Vacarisses",
      "es": "Montserrat desde Vacarisses",
      "en": "Montserrat from Vacarisses"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 43,
    "slug": "motserrat-panoramica",
    "filename": "motserrat-panoramica.jpg",
    "thumb": "/gallery/thumb/motserrat-panoramica.webp",
    "full": "/gallery/jpg/motserrat-panoramica.jpg",
    "width": 1640,
    "height": 580,
    "dimensions": "92x33",
    "year": "2006",
    "title": {
      "ca": "Montserrat amb sol de tarda",
      "es": "Montserrat con sol de tarde",
      "en": "Montserrat in the Afternoon Sun"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 44,
    "slug": "oliveres-ovelles",
    "filename": "oliveres-ovelles.jpg",
    "thumb": "/gallery/thumb/oliveres-ovelles.webp",
    "full": "/gallery/jpg/oliveres-ovelles.jpg",
    "width": 1368,
    "height": 1101,
    "dimensions": "81x65",
    "year": "2005",
    "title": {
      "ca": "Oliveres amb ovelles",
      "es": "Olivos con ovejas",
      "en": "Olive Trees with Sheep"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 45,
    "slug": "paisatge-moianes",
    "filename": "paisatge-moianes.jpg",
    "thumb": "/gallery/thumb/paisatge-moianes.webp",
    "full": "/gallery/jpg/paisatge-moianes.jpg",
    "width": 1797,
    "height": 1194,
    "dimensions": "81x54",
    "year": "2012",
    "title": {
      "ca": "Paisatge del Moianès",
      "es": "Paisaje del Moianès",
      "en": "Moianès Landscape"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 46,
    "slug": "paisatge-pirineu",
    "filename": "paisatge-pirineu.jpg",
    "thumb": "/gallery/thumb/paisatge-pirineu.webp",
    "full": "/gallery/jpg/paisatge-pirineu.jpg",
    "width": 1383,
    "height": 1192,
    "dimensions": "70x70",
    "year": "2013",
    "title": {
      "ca": "Paisatge del Pirineu",
      "es": "Paisaje del Pirineo",
      "en": "Pyrenees Landscape"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 47,
    "slug": "palanca-moli-nou",
    "filename": "palanca-moli-nou.jpg",
    "thumb": "/gallery/thumb/palanca-moli-nou.webp",
    "full": "/gallery/jpg/palanca-moli-nou.jpg",
    "width": 1284,
    "height": 986,
    "dimensions": "41x33",
    "year": "2010",
    "title": {
      "ca": "El Molí Nou",
      "es": "El Molí Nou",
      "en": "El Molí Nou"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 48,
    "slug": "panoramica-pirineu",
    "filename": "panoramica-pirineu.jpg",
    "thumb": "/gallery/thumb/panoramica-pirineu.webp",
    "full": "/gallery/jpg/panoramica-pirineu.jpg",
    "width": 1221,
    "height": 1199,
    "dimensions": "70x70",
    "year": "2013",
    "title": {
      "ca": "Paisatge el Pirineu",
      "es": "Paisaje del Pirineo",
      "en": "Pyrenees Landscape"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 49,
    "slug": "pedraforca-paisatge",
    "filename": "pedraforca-paisatge.jpg",
    "thumb": "/gallery/thumb/pedraforca-paisatge.webp",
    "full": "/gallery/jpg/pedraforca-paisatge.jpg",
    "width": 945,
    "height": 1178,
    "dimensions": "73x54",
    "year": "2018",
    "title": {
      "ca": "El Pedraforca",
      "es": "El Pedraforca",
      "en": "Pedraforca"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 50,
    "slug": "pedraforca-saldes",
    "filename": "pedraforca-saldes.jpg",
    "thumb": "/gallery/thumb/pedraforca-saldes.webp",
    "full": "/gallery/jpg/pedraforca-saldes.jpg",
    "width": 1524,
    "height": 1012,
    "dimensions": "81x54",
    "year": "2006",
    "title": {
      "ca": "Pedraforca amb Saldes, Tossa d'Alp i el Moixeró",
      "es": "Pedraforca con Saldes, Tossa d'Alp y el Moixeró",
      "en": "Pedraforca with Saldes, Tossa d'Alp and Moixeró"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 51,
    "slug": "pedraforca",
    "filename": "pedraforca.jpg",
    "thumb": "/gallery/thumb/pedraforca.webp",
    "full": "/gallery/jpg/pedraforca.jpg",
    "width": 1400,
    "height": 1050,
    "dimensions": "41x33",
    "year": "2016",
    "title": {
      "ca": "Pedraforca amb capella romànica",
      "es": "Pedraforca con capilla románica",
      "en": "Pedraforca with Romanesque Chapel"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 52,
    "slug": "pont-borito",
    "filename": "pont-borito.jpg",
    "thumb": "/gallery/thumb/pont-borito.webp",
    "full": "/gallery/jpg/pont-borito.jpg",
    "width": 1206,
    "height": 1174,
    "dimensions": "70x70",
    "year": "2013",
    "title": {
      "ca": "Pont de Borito",
      "es": "Puente de Borito",
      "en": "Borito Bridge"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 53,
    "slug": "port-barcelona",
    "filename": "port-barcelona.jpg",
    "thumb": "/gallery/thumb/port-barcelona.webp",
    "full": "/gallery/jpg/port-barcelona.jpg",
    "width": 1516,
    "height": 1028,
    "dimensions": "50x73",
    "year": "2001",
    "title": {
      "ca": "El Port",
      "es": "El Puerto",
      "en": "The Port"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 54,
    "slug": "posta-sol-moianes",
    "filename": "posta-sol-moianes.jpg",
    "thumb": "/gallery/thumb/posta-sol-moianes.webp",
    "full": "/gallery/jpg/posta-sol-moianes.jpg",
    "width": 1312,
    "height": 1036,
    "dimensions": "81x65",
    "year": "2004",
    "title": {
      "ca": "Posta de sol",
      "es": "Atardecer",
      "en": "Sunset"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 55,
    "slug": "posta-sol-roures",
    "filename": "posta-sol-roures.jpg",
    "thumb": "/gallery/thumb/posta-sol-roures.webp",
    "full": "/gallery/jpg/posta-sol-roures.jpg",
    "width": 1305,
    "height": 1062,
    "dimensions": "60x73",
    "year": "2008",
    "title": {
      "ca": "Posta de sol amb roures",
      "es": "Atardecer con robles",
      "en": "Sunset with Oak Trees"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 56,
    "slug": "puigsacalm",
    "filename": "puigsacalm.jpg",
    "thumb": "/gallery/thumb/puigsacalm.webp",
    "full": "/gallery/jpg/puigsacalm.jpg",
    "width": 1270,
    "height": 1028,
    "dimensions": "55x46",
    "year": "2009",
    "title": {
      "ca": "El Puigsacalm (La Garrotxa)",
      "es": "El Puigsacalm (La Garrotxa)",
      "en": "Puigsacalm (La Garrotxa)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 57,
    "slug": "rescolsa-passarell",
    "filename": "rescolsa-passarell.jpg",
    "thumb": "/gallery/thumb/rescolsa-passarell.webp",
    "full": "/gallery/jpg/rescolsa-passarell.jpg",
    "width": 1122,
    "height": 1118,
    "dimensions": "70x70",
    "year": "2010",
    "title": {
      "ca": "Resclosa de Passarell (Moià)",
      "es": "Esclusa de Passarell (Moià)",
      "en": "Passarell Weir (Moià)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 58,
    "slug": "riera-montseny",
    "filename": "riera-montseny.jpg",
    "thumb": "/gallery/thumb/riera-montseny.webp",
    "full": "/gallery/jpg/riera-montseny.jpg",
    "width": 1400,
    "height": 1036,
    "dimensions": "41x33",
    "year": "2016",
    "title": {
      "ca": "Riera (Montseny)",
      "es": "Riera (Montseny)",
      "en": "Stream (Montseny)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 59,
    "slug": "riera-pont-romanic",
    "filename": "riera-pont-romanic.jpg",
    "thumb": "/gallery/thumb/riera-pont-romanic.webp",
    "full": "/gallery/jpg/riera-pont-romanic.jpg",
    "width": 1200,
    "height": 995,
    "dimensions": "46x38",
    "year": "1999",
    "title": {
      "ca": "Riera i pont romànic",
      "es": "Riera y puente románico",
      "en": "Stream and Romanesque Bridge"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 60,
    "slug": "riu-nevat",
    "filename": "riu-nevat.jpg",
    "thumb": "/gallery/thumb/riu-nevat.webp",
    "full": "/gallery/jpg/riu-nevat.jpg",
    "width": 1247,
    "height": 951,
    "dimensions": "100x81",
    "year": "2010",
    "title": {
      "ca": "Riu nevat",
      "es": "Río nevado",
      "en": "Snowy River"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 61,
    "slug": "rupit",
    "filename": "rupit.jpg",
    "thumb": "/gallery/thumb/rupit.webp",
    "full": "/gallery/jpg/rupit.jpg",
    "width": 1254,
    "height": 1064,
    "dimensions": "46x55",
    "year": "2000",
    "title": {
      "ca": "Rupit",
      "es": "Rupit",
      "en": "Rupit"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 62,
    "slug": "salt-d-aigua",
    "filename": "salt-d-aigua.jpg",
    "thumb": "/gallery/thumb/salt-d-aigua.webp",
    "full": "/gallery/jpg/salt-d-aigua.jpg",
    "width": 1000,
    "height": 1392,
    "dimensions": "73x50",
    "year": "2015",
    "title": {
      "ca": "Salt d'aigua",
      "es": "Salto de agua",
      "en": "Waterfall"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 63,
    "slug": "sant-benet",
    "filename": "sant-benet.jpg",
    "thumb": "/gallery/thumb/sant-benet.webp",
    "full": "/gallery/jpg/sant-benet.jpg",
    "width": 1181,
    "height": 954,
    "dimensions": "41x33",
    "year": "2010",
    "title": {
      "ca": "Racó de Sant Benet (Bages)",
      "es": "Rincón de Sant Benet (Bages)",
      "en": "Corner of Sant Benet (Bages)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 64,
    "slug": "seu-vella-lleida",
    "filename": "seu-vella-lleida.jpg",
    "thumb": "/gallery/thumb/seu-vella-lleida.webp",
    "full": "/gallery/jpg/seu-vella-lleida.jpg",
    "width": 940,
    "height": 1400,
    "dimensions": "75x50",
    "year": "2004",
    "title": {
      "ca": "La Seu Vella (Lleida)",
      "es": "La Seu Vella (Lleida)",
      "en": "La Seu Vella (Lleida)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 65,
    "slug": "sierra-segura",
    "filename": "sierra-segura.jpg",
    "thumb": "/gallery/thumb/sierra-segura.webp",
    "full": "/gallery/jpg/sierra-segura.jpg",
    "width": 1284,
    "height": 998,
    "dimensions": "65x81",
    "year": "2002",
    "title": {
      "ca": "Sierra de Segura",
      "es": "Sierra de Segura",
      "en": "Sierra de Segura"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 66,
    "slug": "tallo-cerdanya",
    "filename": "tallo-cerdanya.jpg",
    "thumb": "/gallery/thumb/tallo-cerdanya.webp",
    "full": "/gallery/jpg/tallo-cerdanya.jpg",
    "width": 1512,
    "height": 1020,
    "dimensions": "81x54",
    "year": "2013",
    "title": {
      "ca": "Talló (La Cerdanya)",
      "es": "Talló (La Cerdanya)",
      "en": "Talló (La Cerdanya)"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  },
  {
    "id": 67,
    "slug": "vall-aran-riu",
    "filename": "vall-aran-riu.jpg",
    "thumb": "/gallery/thumb/vall-aran-riu.webp",
    "full": "/gallery/jpg/vall-aran-riu.jpg",
    "width": 996,
    "height": 1375,
    "dimensions": "60x81",
    "year": "2002",
    "title": {
      "ca": "Vall d'Aran",
      "es": "Vall d'Aran",
      "en": "Vall d'Aran"
    },
    "technique": {
      "ca": "Oli sobre tela",
      "es": "Óleo sobre lienzo",
      "en": "Oil on canvas"
    }
  }
];
