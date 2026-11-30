import type { InteractiveLessonContent, CourseExam } from "@/lib/wine-types";

export const ARAGON_COURSE_ID = "crs_wine_aragon";

export const ARAGON_LESSONS: InteractiveLessonContent[] = [
  {
    lessonId: "les_aragon_intro",
    theme: "aragon",
    heroLabel: "Aragón vinícola",
    sections: [
      {
        id: "intro-region",
        title: "Cuatro denominaciones en el valle del Ebro",
        narration:
          "Aragón, en el nordeste de España, concentra cuatro denominaciones de origen clave: Somontano, Campo de Borja, Calatayud y Cariñena. El clima continental, los suelos calcáreos y la influencia de los Pirineos marcan vinos con carácter.",
        illustration: "map-aragon",
        blocks: [
          {
            type: "prose",
            text: "Aragón ofrece un mosaico vinícola entre Zaragoza y la cordillera pirenaica. Cada D.O. tiene su historia, variedades y estilo, pero comparten una identidad mineral y frutal muy propia del nordeste peninsular.",
          },
          {
            type: "bullets",
            items: [
              "D.O. Somontano — cerca de los Pirineos",
              "D.O. Campo de Borja — valle del Ebro, sur de La Rioja",
              "D.O. Calatayud — noroeste de Zaragoza",
              "D.O. Cariñena — centro del valle del Ebro",
            ],
          },
          {
            type: "callout",
            title: "Idea clave",
            text: "En este curso recorrerás orígenes, localización, variedades y vinos típicos de cada denominación. Al final, un examen (70 %+ ) desbloquea el diploma.",
          },
        ],
      },
      {
        id: "intro-climate",
        title: "Terreno, clima y estilo",
        narration:
          "Suelos calcáreos con buen drenaje, inviernos fríos y veranos templados crean condiciones excepcionales. La Garnacha y el Tempranillo aparecen con frecuencia, junto a variedades locales como Moristel y Parreleta.",
        illustration: "vineyard-hills",
        blocks: [
          {
            type: "prose",
            text: "El relieve ondulado y la altitud moderada aportan frescura. En tintos encontrarás cereza intensa y fruta madura; en blancos, notas florales y pajizo luminoso.",
          },
          {
            type: "stat-row",
            items: [
              { label: "Eje geográfico", value: "Valle del Ebro" },
              { label: "Influencia", value: "Pirineos" },
              { label: "Suelo típico", value: "Calcáreo" },
            ],
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_aragon_somontano",
    theme: "aragon",
    heroLabel: "D.O. Somontano",
    sections: [
      {
        id: "som-origen",
        title: "Orígenes romanos",
        narration:
          "La elaboración tradicional del vino en Somontano se remonta a la época romana. Los romanos descubrieron excelentes condiciones para el cultivo y la elaboración en esta región del nordeste de España.",
        illustration: "vineyard-hills",
        blocks: [
          {
            type: "prose",
            text: "Somontano — «al pie del monte» — combina terreno ondulado, suelo calcáreo y orgánico con excelente drenaje, e influencia pirenaica: inviernos relativamente fríos y veranos templados.",
          },
          {
            type: "bullets",
            items: [
              "Terreno ondulado con buen drenaje",
              "Suelo calcáreo y orgánico",
              "Influencia de los Pirineos",
              "Condiciones naturales excepcionales",
            ],
          },
        ],
      },
      {
        id: "som-datos",
        title: "Localización y viñas",
        narration:
          "Somontano se sitúa en el nordeste de España, cercano a la cordillera de los Pirineos. Cuenta con unas mil ochocientas veintiséis hectáreas de viña.",
        illustration: "map-aragon",
        blocks: [
          {
            type: "stat-row",
            items: [
              { label: "Localización", value: "NE España · Pirineos" },
              { label: "Viñas", value: "1.826 ha" },
              { label: "Acres", value: "≈ 4.510" },
            ],
          },
        ],
      },
      {
        id: "som-uvas",
        title: "Variedades de uva",
        narration:
          "En blancas destacan Macabeo, Chardonnay, Garnacha Blanca y Alcañón. En tintas: Tempranillo, Cabernet Sauvignon, Moristel, Garnacha Tinta y Parreleta.",
        illustration: "grape-cluster",
        blocks: [
          {
            type: "varieties",
            white: ["Macabeo", "Chardonnay", "Garnacha Blanca", "Alcañón"],
            red: [
              "Tempranillo",
              "Cabernet Sauvignon",
              "Moristel",
              "Garnacha Tinta",
              "Parreleta",
            ],
          },
        ],
      },
      {
        id: "som-vinos",
        title: "Vinos típicos",
        narration:
          "Los tintos de calidad con Tempranillo y Moristel son de color cereza intenso, aromas de frutas y un ligero final tánico. Los blancos de Macabeo y Chardonnay muestran amarillo pajizo e intensos aromas florales.",
        illustration: "barrel-cellar",
        blocks: [
          {
            type: "wine-styles",
            styles: [
              {
                name: "Tintos",
                note: "Tempranillo y Moristel · cereza intenso, fruta, final tánico suave",
              },
              {
                name: "Blancos",
                note: "Macabeo y Chardonnay · amarillo pajizo, aromas florales",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_aragon_borja",
    theme: "aragon",
    heroLabel: "D.O. Campo de Borja",
    sections: [
      {
        id: "borja-historia",
        title: "Monasterio de Veruela",
        narration:
          "Campo de Borja se extiende por el valle del Ebro, justo al sur de La Rioja. Se piensa que el monasterio de Veruela fue el foco principal de la tradición vinícola. Desde el siglo XIII hasta mil ochocientos treinta y cinco, los monjes mantuvieron el legado y promovieron nuevas variedades y técnicas.",
        illustration: "monastery",
        blocks: [
          {
            type: "prose",
            text: "En los últimos años, los vinos de la región han entrado en muchos mercados: no solo el español, sino también América y Asia, donde se vende alrededor del 30 % de la producción.",
          },
          {
            type: "callout",
            title: "Historia viva",
            text: "Veruela no solo conservó técnicas: impulsó innovación en variedades y elaboración durante siglos.",
          },
        ],
      },
      {
        id: "borja-datos",
        title: "Localización y producción",
        narration:
          "La región se extiende al noroeste de la provincia de Zaragoza, a unos sesenta kilómetros de la ciudad. Hay censadas seis mil setecientas veintidós hectáreas bajo la denominación, con una producción de veinte a veinticinco millones de kilos de uva al año.",
        illustration: "map-aragon",
        blocks: [
          {
            type: "stat-row",
            items: [
              { label: "Distancia a Zaragoza", value: "≈ 60 km" },
              { label: "Viñas", value: "6.722 ha" },
              { label: "Uva / año", value: "20–25 M kg" },
            ],
          },
        ],
      },
      {
        id: "borja-uvas",
        title: "Variedades",
        narration:
          "Blancas: Macabeo o Viura, y Moscatel Romano. Tintas: Garnacha, Cencibel o Tempranillo, Mazuela y Cabernet Sauvignon.",
        illustration: "grape-cluster",
        blocks: [
          {
            type: "varieties",
            white: ["Macabeo (Viura)", "Moscatel Romano"],
            red: [
              "Garnacha",
              "Cencibel (Tempranillo)",
              "Mazuela",
              "Cabernet Sauvignon",
            ],
          },
        ],
      },
      {
        id: "borja-vinos",
        title: "Vinos típicos",
        narration:
          "Predominan rosados y tintos jóvenes. También hay cavas, moscateles y tintos envejecidos en roble: crianzas, reservas y grandes reservas. El rosado varietal de Garnacha es un sello de la zona.",
        illustration: "barrel-cellar",
        blocks: [
          {
            type: "wine-styles",
            styles: [
              {
                name: "Rosado varietal",
                note: "Elaborado con Garnacha",
              },
              {
                name: "Jóvenes",
                note: "Rosados y tintos predominantes",
              },
              {
                name: "Especialidades",
                note: "Cavas, moscateles, crianzas / reservas / grandes reservas",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_aragon_calatayud",
    theme: "aragon",
    heroLabel: "D.O. Calatayud",
    sections: [
      {
        id: "cala-origen",
        title: "De Roma a las bodegas modernas",
        narration:
          "Los orígenes de la cultura vinícola de Calatayud datan de los romanos, que descubrieron excelentes condiciones para el cultivo de la vid. A finales del siglo XIX y principios del XX se establecieron muchas bodegas en la región.",
        illustration: "vineyard-hills",
        blocks: [
          {
            type: "stat-row",
            items: [
              { label: "Localización", value: "NO Zaragoza" },
              { label: "Viñas", value: "7.300 ha" },
              { label: "Producción", value: "24.000 hl" },
            ],
          },
        ],
      },
      {
        id: "cala-uvas",
        title: "Variedades",
        narration:
          "Blancas: Macabeo, Malvasía, Moscatel Blanco y Garnacha Blanca. Tintas: Garnacha, Mazuela, Tempranillo y Monastrell. La Garnacha tinta es predominante, seguida por Macabeo en blancas.",
        illustration: "grape-cluster",
        blocks: [
          {
            type: "varieties",
            white: ["Macabeo", "Malvasía", "Moscatel Blanco", "Garnacha Blanca"],
            red: ["Garnacha", "Mazuela", "Tempranillo", "Monastrell"],
          },
          {
            type: "callout",
            title: "Predominio",
            text: "Garnacha tinta lidera el viñedo; Macabeo es la blanca más presente.",
          },
        ],
      },
      {
        id: "cala-vinos",
        title: "Vinos típicos",
        narration:
          "Sobresalen los rosados de buquet fresco, aromático y frutal, con buen equilibrio entre acidez y grado. Los tintos son de color intenso, con aromas a frutas maduras y reminiscencias de la tierra. El clima duro hace vinos singulares, cada vez más demandados.",
        illustration: "barrel-cellar",
        blocks: [
          {
            type: "wine-styles",
            styles: [
              {
                name: "Rosados",
                note: "Frescos, aromáticos, frutales, buen equilibrio acidez / alcohol",
              },
              {
                name: "Tintos jóvenes",
                note: "Color intenso, fruta madura, frescor equilibrado",
              },
              {
                name: "Blancos de mesa",
                note: "Estilo cotidiano de la zona",
              },
            ],
          },
        ],
      },
    ],
  },
  {
    lessonId: "les_aragon_carinena",
    theme: "aragon",
    heroLabel: "D.O. Cariñena",
    sections: [
      {
        id: "cari-historia",
        title: "Ferrocarril y auge",
        narration:
          "El mayor desarrollo de Cariñena llegó a finales del siglo XVIII con la privatización de tierras comunales. Su mejor periodo productor fue entre mil ochocientos setenta y siete y mil ochocientos ochenta y siete, con la inauguración de la línea ferroviaria entre Cariñena y Zaragoza.",
        illustration: "map-aragon",
        blocks: [
          {
            type: "stat-row",
            items: [
              { label: "Localización", value: "Centro valle del Ebro" },
              { label: "Altitud", value: "≈ 600 m" },
              { label: "Viñas", value: "19.675 ha" },
            ],
          },
          {
            type: "prose",
            text: "Incluida en la provincia de Zaragoza, Cariñena es la denominación con mayor superficie de viña entre las cuatro de este curso.",
          },
        ],
      },
      {
        id: "cari-uvas",
        title: "Variedades",
        narration:
          "Blancas: Macabeo o Viura, Garnacha Blanca, Parellada y Moscatel Romano. Tintas: Garnacha, Mazuelo, Cencibel o Tempranillo, Juan Ibáñez, Monastrell y Cabernet Sauvignon.",
        illustration: "grape-cluster",
        blocks: [
          {
            type: "varieties",
            white: [
              "Macabeo (Viura)",
              "Garnacha Blanca",
              "Parellada",
              "Moscatel Romano",
            ],
            red: [
              "Garnacha",
              "Mazuelo",
              "Cencibel (Tempranillo)",
              "Juan Ibáñez",
              "Monastrell",
              "Cabernet Sauvignon",
            ],
          },
        ],
      },
      {
        id: "cari-vinos",
        title: "Estilo singular",
        narration:
          "Los vinos de Cariñena se diferencian de las regiones vecinas: tienen el vigor de los grandes vinos, son más densos y con más cuerpo, y claros aromas frutales. Blancos amarillo-dorados, frescos y aromáticos. Rosados principalmente jóvenes y frescos.",
        illustration: "barrel-cellar",
        blocks: [
          {
            type: "wine-styles",
            styles: [
              {
                name: "Tintos",
                note: "Densos, con cuerpo, energéticos y frutales",
              },
              {
                name: "Blancos",
                note: "Amarillo con tonos dorados, frescos, intensidad suave",
              },
              {
                name: "Rosados",
                note: "Jóvenes y frescos",
              },
            ],
          },
          {
            type: "callout",
            title: "Siguiente paso",
            text: "Completa las lecciones y presenta el examen final (70 %+ ) para obtener el diploma de Aragón.",
          },
        ],
      },
    ],
  },
];

export const ARAGON_EXAM: CourseExam = {
  courseId: ARAGON_COURSE_ID,
  title: "Examen · Vinos de Aragón",
  passPct: 70,
  questions: [
    {
      id: "aq1",
      prompt: "¿Qué influencia climática marca especialmente a Somontano?",
      choices: [
        "El océano Atlántico",
        "Los Pirineos",
        "El desierto de Tabernas",
        "Los Alpes",
      ],
      correctIndex: 1,
    },
    {
      id: "aq2",
      prompt: "Variedad blanca típica de Somontano:",
      choices: ["Palomino", "Zalema", "Macabeo", "Pedro Ximénez"],
      correctIndex: 2,
    },
    {
      id: "aq3",
      prompt: "¿Qué monasterio impulsó la tradición de Campo de Borja?",
      choices: ["Poblet", "Veruela", "Montserrat", "Silos"],
      correctIndex: 1,
    },
    {
      id: "aq4",
      prompt: "En Campo de Borja, ¿qué porcentaje aproximado se vende fuera de España (América y Asia)?",
      choices: ["5 %", "15 %", "30 %", "70 %"],
      correctIndex: 2,
    },
    {
      id: "aq5",
      prompt: "Variedad tinta predominante en Calatayud:",
      choices: ["Pinot Noir", "Garnacha", "Syrah", "Mencía"],
      correctIndex: 1,
    },
    {
      id: "aq6",
      prompt: "Producción aproximada citada para Calatayud:",
      choices: ["2.400 hl", "24.000 hl", "240.000 hl", "24 hl"],
      correctIndex: 1,
    },
    {
      id: "aq7",
      prompt: "¿Qué hecho impulsó el auge de Cariñena a finales del s. XIX?",
      choices: [
        "La llegada del ferrocarril a Zaragoza",
        "La invención del cava",
        "La DOCa Rioja",
        "La filoxera en Burdeos únicamente",
      ],
      correctIndex: 0,
    },
    {
      id: "aq8",
      prompt: "Altitud aproximada de la D.O. Cariñena:",
      choices: ["200 m", "600 m", "1.200 m", "1.800 m"],
      correctIndex: 1,
    },
    {
      id: "aq9",
      prompt: "Rosados y tintos jóvenes predominan especialmente en:",
      choices: ["Jerez", "Campo de Borja", "Priorat", "Rías Baixas"],
      correctIndex: 1,
    },
    {
      id: "aq10",
      prompt: "¿Cuál de estas D.O. NO pertenece a Aragón en este curso?",
      choices: ["Somontano", "Cariñena", "Montilla-Moriles", "Calatayud"],
      correctIndex: 2,
    },
  ],
};
