import type { InteractiveLessonContent, CourseExam } from "@/lib/wine-types";

export const ANDALUCIA_COURSE_ID = "crs_wine_andalucia";

export const ANDALUCIA_LESSONS: InteractiveLessonContent[] = [
  {
    lessonId: "les_es_mapa",
    theme: "andalucia",
    heroLabel: "España vinícola",
    sections: [
      {
        id: "es-limites",
        title: "El mapa de España",
        narration:
          "España limita al norte con el Mar Cantábrico, Francia y Andorra; al oeste con Portugal y el Atlántico; al este con el Mediterráneo; al sur con África. Es un país de contrastes vinícolas de norte a sur.",
        illustration: "map-spain",
        blocks: [
          {
            type: "bullets",
            items: [
              "Norte: Cantábrico, Francia, Andorra",
              "Oeste: Portugal y Atlántico",
              "Este: Mediterráneo",
              "Sur: África",
            ],
          },
          {
            type: "stat-row",
            items: [
              { label: "D.O. (aprox.)", value: "96" },
              { label: "Regiones", value: "18" },
              { label: "Consumo pc", value: "≈ 60 L" },
            ],
          },
        ],
      },
      {
        id: "es-vcprd",
        title: "Amparo y V.C.P.R.D.",
        narration:
          "Para que un vino sea amparado por una denominación de origen debe haberse producido, criado y embotellado en la zona protegida. Para exportar, se ampara bajo V.C.P.R.D.: vino de calidad producido en una región determinada.",
        illustration: "barrel-cellar",
        blocks: [
          {
            type: "callout",
            title: "V.C.P.R.D.",
            text: "Vino de Calidad Producido en una Región Determinada — marco europeo de calidad geográfica.",
          },
          {
            type: "prose",
            text: "España clasifica sus vinos en categorías como D.O.C. (denominación de origen calificada, desde 1991), D.O., D.O.E., D.O.P., vinos de la tierra y vinos de mesa.",
          },
        ],
      },
      {
        id: "es-regiones",
        title: "Regiones vinícolas",
        narration:
          "Entre las regiones vinícolas de España están Andalucía, Aragón, Baleares, Canarias, Castilla y León, Castilla-La Mancha, Cataluña, Comunidad Valenciana, Galicia, La Rioja, Madrid, Murcia, Navarra, País Vasco, Extremadura y Asturias.",
        illustration: "map-spain",
        blocks: [
          {
            type: "prose",
            text: "Este curso profundiza en Andalucía, el sur de España, cuna de estilos únicos de crianza biológica y oxidativa.",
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
    lessonId: "les_es_crianza",
    theme: "andalucia",
    heroLabel: "Crianza en España",
    sections: [
      {
        id: "cri-origen",
        title: "Nivel Origen",
        narration:
          "La legislación española no exige tiempo de envejecimiento para el nivel Origen. Se distinguen vinos nuevos, que salen antes de Navidad, y vinos jóvenes, que salen en primavera, similares al Beaujolais, pensados para consumirse en un año.",
        illustration: "aging-ladder",
        blocks: [
          {
            type: "wine-styles",
            styles: [
              {
                name: "Vinos nuevos",
                note: "Al mercado antes de Navidad",
              },
              {
                name: "Vinos jóvenes",
                note: "Salida en primavera (finales de febrero / marzo)",
              },
            ],
          },
        ],
      },
      {
        id: "cri-crianza",
        title: "Crianza",
        narration:
          "Para tintos, la crianza marca dos años de envejecimiento antes de salir al mercado, con un mínimo de doce meses en barrica. Para blancos, mínimo seis meses en barrica y de seis a doce meses en botella.",
        illustration: "barrel-cellar",
        blocks: [
          {
            type: "stat-row",
            items: [
              { label: "Tinto · total", value: "2 años" },
              { label: "Tinto · barrica", value: "≥ 12 meses" },
              { label: "Blanco · barrica", value: "≥ 6 meses" },
            ],
          },
        ],
      },
      {
        id: "cri-reserva",
        title: "Reserva y Gran Reserva",
        narration:
          "Reserva: tintos con mínimo un año en barrica y dos en botella; blancos seis meses en barrica y dieciocho en botella. Gran Reserva: cinco años de envejecimiento; tintos dos en barrica y tres en botella; blancos seis meses en barrica y tres años y medio en botella. Suelen reservarse a muy buenos años.",
        illustration: "aging-ladder",
        blocks: [
          {
            type: "wine-styles",
            styles: [
              {
                name: "Reserva",
                note: "Tinto: 1 año barrica + 2 botella · Blanco: 6 m barrica + 18 m botella",
              },
              {
                name: "Gran Reserva",
                note: "Tinto: 2 años barrica + 3 botella · Blanco: 6 m + 3,5 años botella",
              },
            ],
          },
          {
            type: "callout",
            title: "Cuatro peldaños",
            text: "Origen → Crianza → Reserva → Gran Reserva. Memoriza los mínimos: te servirán en el examen.",
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_and_montilla",
    theme: "andalucia",
    heroLabel: "Montilla-Moriles",
    sections: [
      {
        id: "mm-lugar",
        title: "Entre Córdoba y Málaga",
        narration:
          "Montilla-Moriles se sitúa en el sur de España, entre las provincias de Córdoba y Málaga, con unas dieciocho mil quinientas hectáreas de viña.",
        illustration: "vineyard-hills",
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
              { name: "Fino", note: "Pálido y seco" },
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
    heroLabel: "Condado de Huelva",
    sections: [
      {
        id: "hu-historia",
        title: "Vinos de aventura marinera",
        narration:
          "La región se extiende a lo largo del bajo Guadalquivir, de donde salieron las tres carabelas de Colón. Los vinos del Condado de Huelva pertenecen a la línea de vinos viejos nacidos en los siglos dieciséis y diecisiete, junto a Oporto, Marsala y Madeira.",
        illustration: "atlantic-coast",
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
    heroLabel: "Jerez · Manzanilla",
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
        ],
      },
      {
        id: "jz-estilos",
        title: "Estilos de jerez",
        narration:
          "Fino: pajizo pálido, aroma a nueces, seco y ligero, envejecido bajo flor, unos quince grados, se sirve muy frío. Amontillado: ámbar, nueces, unos dieciocho grados. Oloroso: ámbar a caoba, fragante, cuerpo, unos dieciocho grados. Manzanilla: solo en Sanlúcar de Barrameda, bajo flor, unos quince grados. Pale Cream y Cream completan la gama dulce.",
        illustration: "sherry-solera",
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
                note: "Ámbar, fresco a nueces · ≈ 18°",
              },
              {
                name: "Oloroso",
                note: "Ámbar–caoba, fragante, con cuerpo · ≈ 18°",
              },
              {
                name: "Manzanilla",
                note: "Solo Sanlúcar · bajo flor · ≈ 15°",
              },
              {
                name: "Pale Cream / Cream",
                note: "Dulces; Cream con Pedro Ximénez, caoba oscuro",
              },
            ],
          },
          {
            type: "callout",
            title: "Sin añadas clásicas",
            text: "Las categorías se distinguen por tipo, no por vintage: el sistema de soleras mezcla añadas. Mínimo 3 años (fino/manzanilla), 5 amontillado, 7 oloroso.",
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_and_malaga",
    theme: "andalucia",
    heroLabel: "D.O. Málaga",
    sections: [
      {
        id: "ma-historia",
        title: "Del auge al reto actual",
        narration:
          "Los vinos de Málaga se exportaron al mundo en los siglos diecisiete y dieciocho. A mediados del diecinueve la demanda era tal que Málaga fue la segunda región vinícola de España. Hoy atraviesa tiempos difíciles, pero sigue siendo la D.O. andaluza con más municipios registrados: veinticinco.",
        illustration: "sun-dried-grapes",
        blocks: [
          {
            type: "stat-row",
            items: [
              { label: "Localización", value: "Costa del Sol" },
              { label: "Viñas", value: "12.000 ha" },
              { label: "Municipios", value: "25" },
            ],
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
      prompt: "Mínimo de barrica para un tinto Crianza:",
      choices: ["3 meses", "6 meses", "12 meses", "24 meses"],
      correctIndex: 2,
    },
    {
      id: "eq3",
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
      id: "eq4",
      prompt: "Variedad dominante (≈70 %) en Montilla-Moriles:",
      choices: ["Palomino", "Zalema", "Pedro Ximénez", "Airén"],
      correctIndex: 2,
    },
    {
      id: "eq5",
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
      id: "eq6",
      prompt: "Uva base (~95 %) de Jerez:",
      choices: ["Garnacha", "Palomino", "Tempranillo", "Verdejo"],
      correctIndex: 1,
    },
    {
      id: "eq7",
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
      id: "eq8",
      prompt: "Envejecimiento mínimo típico de un Oloroso:",
      choices: ["1 año", "3 años", "5 años", "7 años"],
      correctIndex: 3,
    },
    {
      id: "eq9",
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
      id: "eq10",
      prompt: "Suelo característico de Jerez:",
      choices: ["Pizarra", "Albariza", "Granito", "Arcilla roja volcánica"],
      correctIndex: 1,
    },
  ],
};
