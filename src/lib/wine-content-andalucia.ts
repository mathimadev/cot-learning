import type { InteractiveLessonContent, CourseExam } from "@/lib/wine-types";

export const ANDALUCIA_COURSE_ID = "crs_wine_andalucia";

const ASSET = {
  montilla: "/courses/espana/montilla-moriles.png",
  huelva: "/courses/espana/condado-huelva.png",
  jerezStyles: "/courses/espana/vinos-de-jerez.png",
  jerezSolera: "/courses/espana/jerez-solera.png",
  malaga: "/courses/espana/malaga-do.png",
} as const;

const MAP = {
  ubicacion: "/courses/espana/maps/mapa-ubicacion.html",
  comunidades: "/courses/espana/maps/mapa-comunidades.html",
  vinicolas: "/courses/espana/maps/mapa-regiones-vinicolas.html",
} as const;

const AUDIO = {
  ubicacion: "/courses/espana/audio/ubicacion-de-espana.mp3",
} as const;

/**
 * España · Andalucía — restructured from Notion source of truth
 * (Secciones 1–9: geografía, D.O., crianza, regiones, Andalucía DOs).
 */
export const ANDALUCIA_LESSONS: InteractiveLessonContent[] = [
  {
    lessonId: "les_es_mapa",
    theme: "andalucia",
    heroLabel: "Sección 1 · Ubicación",
    sections: [
      {
        id: "es-limites",
        title: "El mapa de España",
        narration:
          "Actualmente España cuenta con noventa y seis denominaciones de origen distribuidas por dieciocho regiones, con un consumo aproximado de sesenta litros per cápita. Al norte: Mar Cantábrico, Francia y Andorra. Al oeste: Portugal y el océano Atlántico. Al este: Mediterráneo. Al sur: África.",
        audioSrc: AUDIO.ubicacion,
        illustration: "map-spain",
        visual: {
          kind: "embed",
          src: MAP.ubicacion,
          title: "Mapa interactivo de ubicación de España",
          minHeight: 520,
        },
        blocks: [
          {
            type: "stat-row",
            items: [
              { label: "D.O.", value: "96" },
              { label: "Regiones", value: "18" },
              { label: "Consumo pc", value: "≈ 60 L" },
            ],
          },
          {
            type: "bullets",
            items: [
              "Norte: Mar Cantábrico, Francia, Andorra",
              "Oeste: Portugal y océano Atlántico",
              "Este: Mediterráneo",
              "Sur: África",
            ],
          },
          {
            type: "callout",
            title: "Explora el mapa",
            text: "Pasa el cursor o toca los puntos para ver los límites. Debajo tienes también el mapa de comunidades autónomas.",
          },
          {
            type: "embed",
            src: MAP.comunidades,
            title: "Comunidades autónomas de España",
            minHeight: 520,
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_es_denominaciones",
    theme: "andalucia",
    heroLabel: "Sección 2 · Denominaciones",
    sections: [
      {
        id: "es-vcprd",
        title: "Amparo y V.C.P.R.D.",
        narration:
          "Para que un vino pueda ser amparado por una denominación de origen debe haber sido producido, criado y embotellado en la zona de la propiedad y crianza amparada. Al igual que en otros países, para poder exportar se ampara bajo V.C.P.R.D.: vino de calidad producido por una región determinada.",
        illustration: "barrel-cellar",
        blocks: [
          {
            type: "callout",
            title: "V.C.P.R.D.",
            text: "Vino de Calidad Producido por una Región Determinada — marco europeo de calidad geográfica.",
          },
          {
            type: "prose",
            text: "España clasifica sus vinos en las siguientes categorías. Toca cada tarjeta para ver el detalle.",
          },
          {
            type: "classify-cards",
            items: [
              {
                code: "D.O.C.",
                label: "Denominación de Origen Calificada (1991)",
                detail:
                  "Máximo nivel. En 1991 se reconocieron 2 D.O.C. (denominaciones de origen calificada).",
              },
              {
                code: "D.O.",
                label: "Denominación de Origen (1970)",
                detail:
                  "Marco principal desde 1970 para las 94 denominaciones adicionales respecto a las calificadas.",
              },
              {
                code: "D.O.E.",
                label: "Denominación de Origen Específica",
                detail:
                  "Figura específica dentro del sistema español de calidad geográfica.",
              },
              {
                code: "D.O.P.",
                label: "Denominación de Origen Provisional",
                detail:
                  "Estatus provisional mientras se consolida el reconocimiento pleno.",
              },
              {
                code: "Vinos de tierra",
                label: "Equivalente a Vin de pays (Francia)",
                detail:
                  "Indicación geográfica de nivel inferior a D.O., similar al vin de pays francés.",
              },
              {
                code: "Vinos de mesa",
                label: "Equivalente a Vin de table",
                detail:
                  "Categoría base sin denominación geográfica de calidad.",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_es_crianza",
    theme: "andalucia",
    heroLabel: "Sección 3 · Crianza",
    sections: [
      {
        id: "cri-niveles",
        title: "Cuatro niveles de crianza",
        narration:
          "Los vinos también se califican según su crianza en cuatro niveles: Origen, Crianza, Reserva y Gran Reserva. Origen no exige envejecimiento legal: vinos nuevos salen antes de Navidad y vinos jóvenes en primavera. Crianza, Reserva y Gran Reserva marcan tiempos mínimos de barrica y botella.",
        illustration: "aging-ladder",
        blocks: [
          {
            type: "crianza-ladder",
            levels: [
              {
                name: "Origen",
                summary:
                  "La legislación española no exige tiempo de envejecimiento antes de salir al mercado. Se clasifica en dos:",
                tinto:
                  "Vinos nuevos: salen al mercado antes de Navidad. Vinos jóvenes: salen en primavera (finales de febrero / principios de marzo), similares al Beaujolais, pensados para consumirse en un año.",
              },
              {
                name: "Crianza",
                summary:
                  "Envejecimiento regulado antes de salir al mercado.",
                tinto:
                  "2 años de envejecimiento; mínimo 12 meses en barrica.",
                blanco:
                  "Mínimo 6 meses en barrica y de 6 a 12 meses en botella.",
              },
              {
                name: "Reserva",
                summary: "Mayor crianza en barrica y botella.",
                tinto: "Mínimo 1 año en barrica y 2 años en botella.",
                blanco: "6 meses en barrica y 18 meses en botella.",
              },
              {
                name: "Gran Reserva",
                summary:
                  "Cinco años de envejecimiento; suelen reservarse a muy buenos años.",
                tinto: "Mínimo 2 años en barrica y 3 en botella.",
                blanco:
                  "Mínimo 6 meses en barrica y 3,5 años en botella.",
              },
            ],
          },
          {
            type: "callout",
            title: "Memoriza la escalera",
            text: "Origen → Crianza → Reserva → Gran Reserva. Los mínimos de barrica y botella salen en el examen.",
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_es_regiones",
    theme: "andalucia",
    heroLabel: "Sección 4 · Regiones",
    sections: [
      {
        id: "es-regiones",
        title: "Regiones vinícolas de España",
        narration:
          "Las regiones vinícolas que comprenden España son: Andalucía, Aragón, Islas Baleares, Islas Canarias, Castilla y León, Castilla-La Mancha, Cataluña, Comunidad Valenciana, Galicia, La Rioja, Madrid, Murcia, Navarra, País Vasco, Extremadura y Asturias.",
        illustration: "map-spain",
        visual: {
          kind: "embed",
          src: MAP.vinicolas,
          title: "Mapa interactivo de regiones vinícolas",
          minHeight: 560,
        },
        blocks: [
          {
            type: "prose",
            text: "Cambia entre «Zonas vinícolas» y «Comunidades» en el mapa. Este curso profundiza en Andalucía; Aragón tiene su propio recorrido en el catálogo.",
          },
          {
            type: "bullets",
            items: [
              "Andalucía · foco de este curso",
              "Aragón · curso hermano en el catálogo",
              "Rioja, Cataluña, Galicia y más en el mapa nacional",
            ],
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_and_panorama",
    theme: "andalucia",
    heroLabel: "Sección 5 · Andalucía",
    sections: [
      {
        id: "and-dos",
        title: "Denominaciones de Andalucía",
        narration:
          "En Andalucía destacan cuatro denominaciones de origen: Montilla-Moriles, Condado de Huelva, Jerez-Sherry y Manzanilla de Sanlúcar de Barrameda, y Málaga. Son el corazón de la crianza biológica y oxidativa del sur de España.",
        illustration: "map-spain",
        blocks: [
          {
            type: "wine-styles",
            styles: [
              {
                name: "Montilla-Moriles",
                note: "Córdoba–Málaga · Pedro Ximénez protagonista",
              },
              {
                name: "Condado de Huelva",
                note: "Costa atlántica · Zalema y tradición marinera",
              },
              {
                name: "Jerez · Manzanilla",
                note: "Cádiz · Palomino, flor y solera",
              },
              {
                name: "Málaga",
                note: "Costa del Sol · Moscatel y asoleo",
              },
            ],
          },
          {
            type: "callout",
            title: "Siguiente",
            text: "Las lecciones siguientes detallan cada D.O. con mapas, sellos y estilos tipicos.",
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_and_montilla",
    theme: "andalucia",
    heroLabel: "Sección 6 · Montilla-Moriles",
    sections: [
      {
        id: "mm-lugar",
        title: "Entre Córdoba y Málaga",
        narration:
          "Montilla-Moriles se sitúa en el sur de España, entre las provincias de Córdoba y Málaga, con unas dieciocho mil quinientas hectáreas de viña.",
        illustration: "vineyard-hills",
        visual: {
          kind: "image",
          src: ASSET.montilla,
          alt: "Sello y mapa de la Denominación de Origen Montilla-Moriles",
        },
        blocks: [
          {
            type: "stat-row",
            items: [
              { label: "Provincias", value: "Córdoba · Málaga" },
              { label: "Viñas", value: "18.500 ha" },
            ],
          },
        ],
      },
      {
        id: "mm-uvas",
        title: "Pedro Ximénez al frente",
        narration:
          "Variedades blancas: Pedro Ximénez, Airén, Moscatel y Baladí. Pedro Ximénez, usada solo para dulces en Jerez, es aquí la principal y ocupa alrededor del setenta por ciento del viñedo amparado.",
        illustration: "grape-cluster",
        blocks: [
          {
            type: "varieties",
            white: ["Pedro Ximénez", "Airén", "Moscatel", "Baladí"],
            red: [],
          },
          {
            type: "callout",
            title: "70 % PX",
            text: "En Montilla-Moriles, Pedro Ximénez no es solo el dulce: es el corazón del viñedo.",
          },
        ],
      },
      {
        id: "mm-estilos",
        title: "Vinos típicos",
        narration:
          "Fino: pálido y seco. Amontillado: dorado, seco y suave. Oloroso: oscuro, envejecido, suave y seco. Raya: entre fino y oloroso. Palo Cortado: entre oloroso y amontillado. Pedro Ximénez: muy oscuro y dulce.",
        illustration: "sherry-solera",
        blocks: [
          {
            type: "wine-styles",
            styles: [
              { name: "Fino", note: "Pálido y seco (tipo sherry)" },
              { name: "Amontillado", note: "Dorado, seco, suave" },
              { name: "Oloroso", note: "Oscuro, envejecido, seco" },
              { name: "Raya", note: "Entre fino y oloroso" },
              { name: "Palo Cortado", note: "Entre oloroso y amontillado" },
              { name: "Pedro Ximénez", note: "Muy oscuro, dulce" },
            ],
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_and_huelva",
    theme: "andalucia",
    heroLabel: "Sección 7 · Condado de Huelva",
    sections: [
      {
        id: "hu-historia",
        title: "Vinos de aventura marinera",
        narration:
          "La región se extiende a lo largo del bajo Guadalquivir, de donde salieron las tres carabelas de Colón. Los vinos del Condado de Huelva pertenecen a la línea de vinos viejos nacidos en los siglos dieciséis y diecisiete, junto a Oporto, Marsala y Madeira.",
        illustration: "atlantic-coast",
        visual: {
          kind: "image",
          src: ASSET.huelva,
          alt: "Mapa de la Denominación de Origen Condado de Huelva",
        },
        blocks: [
          {
            type: "prose",
            text: "Situada en el sudoeste de España, en la costa atlántica, al sureste de la provincia de Huelva, con unas dieciocho mil hectáreas en diecisiete municipios.",
          },
          {
            type: "stat-row",
            items: [
              { label: "Viñas", value: "18.000 ha" },
              { label: "Municipios", value: "17" },
              { label: "Costa", value: "Atlántica" },
            ],
          },
        ],
      },
      {
        id: "hu-uvas",
        title: "Variedades blancas",
        narration:
          "Las variedades blancas del Condado de Huelva son Zalema, Palomino o Listán, Garrido Fino y Moscatel.",
        illustration: "grape-cluster",
        blocks: [
          {
            type: "varieties",
            white: ["Zalema", "Palomino (Listán)", "Garrido Fino", "Moscatel"],
            red: [],
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_and_jerez",
    theme: "andalucia",
    heroLabel: "Sección 8 · Jerez · Manzanilla",
    sections: [
      {
        id: "jz-origen",
        title: "Una de las D.O. más antiguas",
        narration:
          "Jerez es una de las denominaciones más antiguas de España. El historiador romano Avieno escribió sobre sus vinos en el siglo quinto antes de Cristo. Los fenicios habrían introducido las primeras vides desde Canaán hacia el mil cien antes de Cristo.",
        illustration: "map-spain",
        blocks: [
          {
            type: "prose",
            text: "El buquet característico del jerez nace del proceso único de envejecimiento de las bodegas y de la uva Palomino, base de los mejores sherries.",
          },
        ],
      },
      {
        id: "jz-terroir",
        title: "Clima, albariza y viña",
        narration:
          "En la provincia de Cádiz, extremo meridional de España, bajo influencia mediterránea y atlántica. Temperatura media anual de unos veintidós grados, precipitación media de seiscientos cincuenta milímetros, con el sesenta por ciento entre octubre y diciembre. Suelo de albariza. Unas once mil doscientas cincuenta hectáreas; viticultura casi monovarietal: noventa y cinco por ciento Palomino.",
        illustration: "vineyard-hills",
        visual: {
          kind: "image",
          src: ASSET.jerezSolera,
          alt: "Diagrama del sistema de soleras y criaderas de Jerez",
        },
        blocks: [
          {
            type: "stat-row",
            items: [
              { label: "Viñas", value: "11.250 ha" },
              { label: "Temp. media", value: "≈ 22 °C" },
              { label: "Palomino", value: "≈ 95 %" },
            ],
          },
          {
            type: "varieties",
            white: [
              "Palomino de Jerez",
              "Palomino Fino (Listán)",
              "Moscatel",
              "Pedro Ximénez",
            ],
            red: [],
          },
          {
            type: "callout",
            title: "Sistema de soleras",
            text: "Las categorías se distinguen por tipo, no por añada: el sistema de soleras mezcla vinos de distintas cosechas. Mínimo 3 años (fino/manzanilla), 5 amontillado, 7 oloroso.",
          },
        ],
      },
      {
        id: "jz-estilos",
        title: "Estilos de jerez",
        narration:
          "Fino: pajizo pálido, aroma a nueces, seco y ligero, envejecido bajo flor, unos quince grados, se sirve muy frío. Amontillado: ámbar, nueces, unos dieciocho grados. Oloroso: ámbar a caoba, fragante, cuerpo, unos dieciocho grados. Manzanilla: solo en Sanlúcar de Barrameda, bajo flor, unos quince grados. Pale Cream y Cream completan la gama dulce.",
        illustration: "sherry-solera",
        visual: {
          kind: "image",
          src: ASSET.jerezStyles,
          alt: "Gama de vinos de Jerez: Fino, Amontillado, Oloroso, Manzanilla, Pale Cream y Cream",
        },
        blocks: [
          {
            type: "wine-styles",
            styles: [
              {
                name: "Fino",
                note: "Pajizo, nueces, seco, bajo flor · ≈ 15° · muy frío",
              },
              {
                name: "Amontillado",
                note: "Ámbar, fresco a nueces · ≈ 18° · mínimo ≈ 5 años",
              },
              {
                name: "Oloroso",
                note: "Ámbar–caoba, fragante, con cuerpo · ≈ 18° · mínimo ≈ 7 años",
              },
              {
                name: "Manzanilla",
                note: "Solo Sanlúcar de Barrameda · bajo flor · ≈ 15°",
              },
              {
                name: "Pale Cream",
                note: "Muy pálido, aroma pronunciado, dulce al paladar",
              },
              {
                name: "Cream",
                note: "Con Pedro Ximénez, caoba oscuro, redondo · ≈ 18°",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_and_malaga",
    theme: "andalucia",
    heroLabel: "Sección 9 · Málaga",
    sections: [
      {
        id: "ma-historia",
        title: "Del auge al reto actual",
        narration:
          "Los vinos de Málaga se exportaron al mundo en los siglos diecisiete y dieciocho. A mediados del diecinueve la demanda era tal que Málaga fue la segunda región vinícola de España. Hoy atraviesa tiempos difíciles, pero sigue siendo la D.O. andaluza con más municipios registrados: veinticinco.",
        illustration: "sun-dried-grapes",
        visual: {
          kind: "image",
          src: ASSET.malaga,
          alt: "Sello de la Denominación de Origen Málaga",
        },
        blocks: [
          {
            type: "stat-row",
            items: [
              { label: "Localización", value: "Costa del Sol" },
              { label: "Viñas", value: "12.000 ha" },
              { label: "Municipios", value: "25" },
            ],
          },
          {
            type: "prose",
            text: "A pesar de ser la región vinícola más pequeña de Andalucía en superficie relativa de fama histórica, casi toda la provincia elabora vinos bajo el consejo regulador.",
          },
        ],
      },
      {
        id: "ma-estilo",
        title: "Moscatel de postre",
        narration:
          "Variedades blancas: Moscatel y Pedro Ximénez. Los vinos de Málaga son mediterráneos: dulces, vivos y suaves, con final firme. Método tradicional: secar las uvas al sol en esterillas de siete a veinte días para concentrar el azúcar. También se usa arrope y la interrupción de la fermentación con alcohol de uva.",
        illustration: "sun-dried-grapes",
        blocks: [
          {
            type: "varieties",
            white: ["Moscatel", "Pedro Ximénez"],
            red: [],
          },
          {
            type: "wine-styles",
            styles: [
              {
                name: "Moscatel dulce",
                note: "Postre mediterráneo · asoleo 7–20 días",
              },
              {
                name: "Técnicas modernas",
                note: "Arrope (mosto concentrado) · encabezado con alcohol de uva",
              },
            ],
          },
          {
            type: "callout",
            title: "Examen final",
            text: "Cuando completes las lecciones, presenta el examen (70 %+ ) para desbloquear el diploma España · Andalucía.",
          },
        ],
      },
    ],
  },
];

export const ANDALUCIA_EXAM: CourseExam = {
  courseId: ANDALUCIA_COURSE_ID,
  title: "Examen · España · Andalucía",
  passPct: 70,
  questions: [
    {
      id: "eq1",
      prompt: "¿Qué significa V.C.P.R.D.?",
      choices: [
        "Vino Común Para Restauración Doméstica",
        "Vino de Calidad Producido en una Región Determinada",
        "Variedad Certificada por Regulación Digitada",
        "Vendimia Controlada Por Región Delimitada",
      ],
      correctIndex: 1,
    },
    {
      id: "eq2",
      prompt: "¿Cuántas D.O. aproxima el curso para España?",
      choices: ["18", "48", "96", "120"],
      correctIndex: 2,
    },
    {
      id: "eq3",
      prompt: "Mínimo de barrica para un tinto Crianza:",
      choices: ["3 meses", "6 meses", "12 meses", "24 meses"],
      correctIndex: 2,
    },
    {
      id: "eq4",
      prompt: "Gran Reserva tinto exige, como mínimo:",
      choices: [
        "1 año barrica + 1 botella",
        "2 años barrica + 3 botella",
        "6 meses barrica + 6 botella",
        "Solo 5 años en tinaja",
      ],
      correctIndex: 1,
    },
    {
      id: "eq5",
      prompt: "Variedad dominante (≈70 %) en Montilla-Moriles:",
      choices: ["Palomino", "Zalema", "Pedro Ximénez", "Airén"],
      correctIndex: 2,
    },
    {
      id: "eq6",
      prompt: "El Condado de Huelva se asocia históricamente con:",
      choices: [
        "El Camino de Santiago",
        "Las carabelas de Colón / bajo Guadalquivir",
        "La corte de Versalles",
        "Las minas de Río Tinto únicamente",
      ],
      correctIndex: 1,
    },
    {
      id: "eq7",
      prompt: "Uva base (~95 %) de Jerez:",
      choices: ["Garnacha", "Palomino", "Tempranillo", "Verdejo"],
      correctIndex: 1,
    },
    {
      id: "eq8",
      prompt: "La Manzanilla se elabora exclusivamente en:",
      choices: [
        "Jerez de la Frontera",
        "Sanlúcar de Barrameda",
        "Montilla",
        "Málaga",
      ],
      correctIndex: 1,
    },
    {
      id: "eq9",
      prompt: "Envejecimiento mínimo típico de un Oloroso:",
      choices: ["1 año", "3 años", "5 años", "7 años"],
      correctIndex: 3,
    },
    {
      id: "eq10",
      prompt: "Método tradicional de concentración en Málaga:",
      choices: [
        "Congelación de mosto",
        "Asoleo en esterillas 7–20 días",
        "Criomaceración carbónica",
        "Destilación al vacío",
      ],
      correctIndex: 1,
    },
    {
      id: "eq11",
      prompt: "Suelo característico de Jerez:",
      choices: ["Pizarra", "Albariza", "Granito", "Arcilla roja volcánica"],
      correctIndex: 1,
    },
    {
      id: "eq12",
      prompt: "¿Cuál NO es una D.O. andaluza de este curso?",
      choices: [
        "Montilla-Moriles",
        "Condado de Huelva",
        "Ribera del Duero",
        "Málaga",
      ],
      correctIndex: 2,
    },
  ],
};
