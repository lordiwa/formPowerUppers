export type Franchise = "warcraft" | "starcraft" | "overwatch" | "diablo";

export type Question = {
  id: string;
  franchise: Franchise;
  question: string;
  hint: string;
  options: [string, string, string, string];
  correctIndex: 0 | 1 | 2 | 3;
};

export const FRANCHISE_LABELS: Record<Franchise, string> = {
  warcraft: "Warcraft",
  starcraft: "StarCraft",
  overwatch: "Overwatch",
  diablo: "Diablo",
};

export const FRANCHISE_ORDER: Franchise[] = [
  "warcraft",
  "starcraft",
  "overwatch",
  "diablo",
];

export const OPTION_LETTERS = ["A", "B", "C", "D"] as const;

export const QUESTIONS: Question[] = [
  /* ============================================================
     WARCRAFT
     ============================================================ */
  {
    id: "wc-01",
    franchise: "warcraft",
    question:
      "¿Qué antigua raza de seres de piel metálica surcaba el universo ordenando mundos, incluyendo Azeroth?",
    hint: "Eran regidos por Aman'Thul y residían en El Panteón.",
    options: ["Los Eredar", "Los Naaru", "Los Titanes", "Los Dioses Antiguos"],
    correctIndex: 2,
  },
  {
    id: "wc-02",
    franchise: "warcraft",
    question:
      "¿Quién fue el guerrero campeón del Panteón que enloqueció y fundó la Legión Ardiente?",
    hint: "Originalmente era un noble titán de bronce que combatía demonios.",
    options: ["Kil'jaeden", "Archimonde", "Aman'Thul", "Sargeras"],
    correctIndex: 3,
  },
  {
    id: "wc-03",
    franchise: "warcraft",
    question:
      "¿Cuáles eran los cuatro señores elementales que lucharon contra los Titanes bajo el mando de los Dioses Antiguos en Azeroth?",
    hint: "Eran los Señores del Fuego, Viento, Agua y la Madre Roca.",
    options: [
      "Ragnaros, Therazane, Al'Akir y Neptulon",
      "Thrall, Jaina, Arthas y Uther",
      "Alexstrasza, Ysera, Malygos y Neltharion",
      "Azshara, Malfurion, Illidan y Tyrande",
    ],
    correctIndex: 0,
  },
  {
    id: "wc-04",
    franchise: "warcraft",
    question:
      "¿Qué nombre recibió el gigantesco océano y la tormenta eterna que se formó tras el colapso del primer Pozo de la Eternidad?",
    hint: "Se encuentra en el centro de los continentes divididos.",
    options: ["El Vacío Abisal", "El Mar Velado", "La Vorágine", "El Sueño Esmeralda"],
    correctIndex: 2,
  },
  {
    id: "wc-05",
    franchise: "warcraft",
    question:
      "¿Qué Gran Aspecto dragón enloqueció por la corrupción, traicionó a sus hermanos y se convirtió en Alamuerte?",
    hint: "Era el dragón negro conocido originalmente como el Guardián de la Tierra.",
    options: ["Malygos", "Neltharion", "Nozdormu", "Korialstrasz"],
    correctIndex: 1,
  },
  {
    id: "wc-06",
    franchise: "warcraft",
    question:
      "¿Qué organización secreta fue creada por elfos y magos humanos para otorgar inmenso poder a un único campeón mortal que defendiera el mundo en secreto?",
    hint: "Magna Aegwynn y su hijo Medivh pertenecieron a ella.",
    options: [
      "El Kirin Tor",
      "La Mano de Plata",
      "El Culto de los Malditos",
      "Los Guardianes de Tirisfal",
    ],
    correctIndex: 3,
  },
  {
    id: "wc-07",
    franchise: "warcraft",
    question:
      "¿Quién fue el último Guardián de Tirisfal, quien estuvo poseído por el espíritu de Sargeras desde antes de nacer?",
    hint: 'Su nombre significa "guardián de los secretos" en lengua del elfo nocturno.',
    options: ["Khadgar", "Antonidas", "Medivh", "Lothar"],
    correctIndex: 2,
  },
  {
    id: "wc-08",
    franchise: "warcraft",
    question:
      "¿Qué sabio chamán orco fue engañado y torturado por Kil'jaeden, quien luego lo transformó en el primer Rey Exánime?",
    hint: "Su espíritu fue encerrado en un bloque de hielo con forma de trono en Rasganorte.",
    options: ["Gul'dan", "Ner'zhul", "Thrall", "Durotan"],
    correctIndex: 1,
  },
  {
    id: "wc-09",
    franchise: "warcraft",
    question:
      "¿Qué príncipe heredero de Lordaeron ordenó purgar Stratholme antes de perder su alma al empuñar la espada Agonía de Escarcha?",
    hint:
      "Más tarde asesinó a su padre, el Rey Terenas, y se convirtió en Caballero de la Muerte.",
    options: [
      "Varian Wrynn",
      "Kael'thas Caminante del Sol",
      "Anduin Lothar",
      "Arthas Menethil",
    ],
    correctIndex: 3,
  },
  {
    id: "wc-10",
    franchise: "warcraft",
    question:
      "¿Qué heroica líder de las forestales elfas fue asesinada por Arthas en Lunargenta y maldecida al ser transformada en un alma en pena?",
    hint: "Lideró la rebelión en Lordaeron y fundó la facción de los Renegados.",
    options: [
      "Alleria Brisaveloz",
      "Tyrande Susurravientos",
      "Sylvanas Brisaveloz",
      "Vereesa Brisaveloz",
    ],
    correctIndex: 2,
  },
  {
    id: "wc-11",
    franchise: "warcraft",
    question:
      "¿Cuál era el nombre original de la antigua raza de seres que descubrió, estudió y mutó a orillas del primer Pozo de la Eternidad?",
    hint:
      'Significa "hijos de las estrellas", y posteriormente fueron conocidos como elfos nocturnos.',
    options: ["Los Kaldorei", "Los Quel'Dorei", "Los Sin'Dorei", "Los Shal'Dorei"],
    correctIndex: 0,
  },
  {
    id: "wc-12",
    franchise: "warcraft",
    question:
      "¿Qué joven druida percibió primero la corrupción de los Altonatos y ayudó a detener el asalto de Sargeras durante el Conflicto de los Ancestros?",
    hint: "Fue el primer aprendiz del semidiós Cenarius y amaba a Tyrande.",
    options: [
      "Illidan Tempestira",
      "Malfurion Tempestira",
      "Dath'Remar Caminante del Sol",
      "Kurdran Martillo Salvaje",
    ],
    correctIndex: 1,
  },
  {
    id: "wc-13",
    franchise: "warcraft",
    question:
      '¿Qué nombre, que significa "Refugio de los Exiliados", le dieron los pacíficos Eredar renegados al nuevo mundo donde se escondieron?',
    hint: "Era el mundo original de los orcos y se convirtió en Terrallende tras su destrucción.",
    options: ["Argus", "Azeroth", "Draenor", "Xoroth"],
    correctIndex: 2,
  },
  {
    id: "wc-14",
    franchise: "warcraft",
    question:
      "¿De qué malvado y gigantesco Señor del Foso bebieron sangre los líderes de los clanes orcos para sumirse en una furiosa sed de sangre?",
    hint:
      "Grom Grito Infernal finalmente sacrificó su vida para derrotarlo con su hacha en el cañón.",
    options: ["Archimonde", "Kil'Jaeden", "Magtheridon", "Mannoroth"],
    correctIndex: 3,
  },
  {
    id: "wc-15",
    franchise: "warcraft",
    question:
      "¿Qué nombre recibió el imponente Árbol del Mundo plantado por los dragones sobre el segundo Pozo de la Eternidad en el Monte Hyjal?",
    hint: "Sus energías ayudaron a destruir a Archimonde al final de la Tercera Guerra.",
    options: ["Teldrassil", "Shaladrassil", "Vordrassil", "Nordrassil"],
    correctIndex: 3,
  },

  /* ============================================================
     STARCRAFT
     ============================================================ */
  {
    id: "sc-01",
    franchise: "starcraft",
    question:
      "¿Qué ancestral y enigmática especie creó genéticamente a los Protoss y más tarde a los Zerg para buscar la perfección de forma y esencia?",
    hint: "Sus creaciones se rebelaron y casi los exterminan.",
    options: [
      "Los Terran",
      "Los Xel'Naga",
      "Los Híbridos",
      "El Directorio de la Tierra Unida (UED)",
    ],
    correctIndex: 1,
  },
  {
    id: "sc-02",
    franchise: "starcraft",
    question:
      "¿En qué remoto y lejano sector de la galaxia Vía Láctea ocurren los enfrentamientos principales de las razas de StarCraft?",
    hint: "El gobierno estricto de la Tierra envió allí naves colonizadoras que perdieron el rumbo.",
    options: ["Sector Koprulu", "Sector Zerus", "Sector Orión", "Sector Aiur"],
    correctIndex: 0,
  },
  {
    id: "sc-03",
    franchise: "starcraft",
    question:
      "¿Qué líder revolucionario usó tecnología confederada para atraer a los Zerg hacia Tarsonis, derrocar a la Confederación y proclamarse emperador?",
    hint: "Raynor formó una revolución posteriormente para derrocarlo a él.",
    options: [
      "Jim Raynor",
      "Arcturus Mengsk",
      "Valerian Mengsk",
      "Samir Duran",
    ],
    correctIndex: 1,
  },
  {
    id: "sc-04",
    franchise: "starcraft",
    question:
      "¿Qué prodigiosa agente fantasma psiónica fue abandonada a su suerte por Arcturus Mengsk y asimilada por el Enjambre Zerg?",
    hint: "Renació en el planeta Char como la Reina de las Espadas.",
    options: ["Nova", "Sarah Kerrigan", "Ariel Hanson", "D.Va"],
    correctIndex: 1,
  },
  {
    id: "sc-05",
    franchise: "starcraft",
    question:
      "¿Qué heroico ejecutor protoss sacrificó su vida canalizando las energías del vacío en su supertransporte y estrellándolo contra la Supermente?",
    hint: "Su sacrificio permitió a las demás razas derrotar a la colosal criatura en Aiur.",
    options: ["Zeratul", "Artanis", "Fenix", "Tassadar"],
    correctIndex: 3,
  },
  {
    id: "sc-06",
    franchise: "starcraft",
    question:
      "¿Cómo se llamaba la capital de la Confederación Terran, la cual cayó al caos tras ser invadida por los Zerg en la primera guerra?",
    hint: "La destrucción de este mundo consolidó el imperio de Mengsk.",
    options: ["Korhal", "Mar Sara", "Tarsonis", "Char"],
    correctIndex: 2,
  },
  {
    id: "sc-07",
    franchise: "starcraft",
    question:
      "¿Qué Xel'Naga caído intervino manipulando a los Protoss y a los Zerg para romper el ciclo infinito y erradicar la vida del universo?",
    hint: "Logró tomar el control del vínculo Khala de los Protoss en Legacy of the Void.",
    options: ["Ouros", "Amon", "Tassadar", "Narud"],
    correctIndex: 1,
  },
  {
    id: "sc-08",
    franchise: "starcraft",
    question:
      "¿Cómo se llama el vínculo telepático ancestral que conectaba las emociones y mentes de la facción Khalai de la raza Protoss?",
    hint: "Para liberarse de la esclavitud de Amon, los Protoss debían cortar sus cordones nerviosos.",
    options: ["El Vacío", "El Nexo", "El Khala", "La Red Psiónica"],
    correctIndex: 2,
  },
  {
    id: "sc-09",
    franchise: "starcraft",
    question:
      "¿Qué facción exiliada de los Protoss es inmune al control de Amon al carecer de conexión fisiológica con el Khala?",
    hint: "Zeratul formaba parte de este grupo y ayudaron a los sobrevivientes.",
    options: [
      "Los Purificadores",
      "Los Templarios Oscuros (Nerazim)",
      "Los Judicatores",
      "Los Tal'darim",
    ],
    correctIndex: 1,
  },
  {
    id: "sc-10",
    franchise: "starcraft",
    question:
      "¿Qué personaje asimila la esencia final de Ouros, transformándose en un ser Xel'Naga capaz de derrotar eternamente a Amon en el Vacío?",
    hint: "Fue la protagonista de la expansión Heart of the Swarm.",
    options: ["Jim Raynor", "Artanis", "Zeratul", "Sarah Kerrigan"],
    correctIndex: 3,
  },
  {
    id: "sc-11",
    franchise: "starcraft",
    question:
      "¿En qué planeta orquestó inicialmente la Supermente la transformación asimilando a Kerrigan dentro de su colmena?",
    hint: 'Es un mundo volcánico muy peligroso donde Valerian y Raynor más tarde la "purifican".',
    options: ["Zerus", "Shakuras", "Char", "Tarsonis"],
    correctIndex: 2,
  },
  {
    id: "sc-12",
    franchise: "starcraft",
    question:
      "¿Qué comandante terran desertó indignado por las traiciones de Arcturus Mengsk y formó los Asaltantes para derrocarlo?",
    hint: "Comanda la nave de batalla llamada Hyperion.",
    options: ["Jim Raynor", "Tychus Findlay", "Valerian Mengsk", "Edmund Duke"],
    correctIndex: 0,
  },
  {
    id: "sc-13",
    franchise: "starcraft",
    question:
      "¿A qué sombrío planeta huyeron Zeratul, Artanis y los supervivientes tras la invasión masiva que provocó la caída de Aiur?",
    hint: "Es el oscuro mundo natal de los Templarios Oscuros (Nerazim).",
    options: ["Ulnar", "Korhal", "Shakuras", "Zerus"],
    correctIndex: 2,
  },
  {
    id: "sc-14",
    franchise: "starcraft",
    question:
      "¿Qué extraño dispositivo alienígena ayudó a ensamblar la Fundación Moebius y fue usado por Raynor para purificar temporalmente la humanidad de Kerrigan?",
    hint: "Se le conoce también como la Piedra Angular de los creadores ancestrales.",
    options: [
      "El Cristal Khaydarin",
      "El Emisor Psiónico",
      "El Artefacto Xel'Naga",
      "La Lanza de Adun",
    ],
    correctIndex: 2,
  },
  {
    id: "sc-15",
    franchise: "starcraft",
    question:
      "¿Hacia qué planeta inexplorado debió viajar Kerrigan para recuperar el inmenso poder como Reina de las Espadas Primigenia?",
    hint: "Es considerado el mundo natal y cuna evolutiva original de toda la raza Zerg.",
    options: ["Zerus", "Char", "Braxis", "Aiur"],
    correctIndex: 0,
  },

  /* ============================================================
     OVERWATCH
     ============================================================ */
  {
    id: "ow-01",
    franchise: "overwatch",
    question:
      "¿Cuál es la verdadera identidad de la asombrosa hacker e infiltradora originaria de México, afiliada al grupo Talon?",
    hint: "Usa un dispositivo translocalizador y piratea las defensas enemigas.",
    options: [
      "Fareeha Amari",
      "Satya Vaswani",
      "Vivian Chase",
      "Olivia Colomar (Sombra)",
    ],
    correctIndex: 3,
  },
  {
    id: "ow-02",
    franchise: "overwatch",
    question:
      "¿Dónde fue criado y mejorado genéticamente el simio científico Winston antes del levantamiento armado de los primates?",
    hint: "El lugar se encuentra fuera del planeta Tierra.",
    options: [
      "Base de Industrias Vishkar",
      "Laboratorios de Numbani",
      "Colonia Lunar Horizon",
      "Instalaciones en King's Row",
    ],
    correctIndex: 2,
  },
  {
    id: "ow-03",
    franchise: "overwatch",
    question:
      "¿Cómo se llama el cazarrecompensas con temática del Lejano Oeste que dispara el revólver Peacekeeper?",
    hint: "Antiguamente era conocido bajo el nombre de Jesse McCree.",
    options: [
      "Jack Morrison",
      "Gabriel Reyes",
      "Jamison Fawkes",
      "Cole Cassidy",
    ],
    correctIndex: 3,
  },
  {
    id: "ow-04",
    franchise: "overwatch",
    question:
      '¿Qué brillante doctora y médica suiza diseñó el ágil traje de respuesta rápida "Valquiria"?',
    hint: "Su habilidad definitiva le permite volar por el campo y amplificar su bastón curativo.",
    options: [
      "Moira O'Deorain",
      "Angela Ziegler (Mercy)",
      "Mei-Ling Zhou",
      "Mina Liao",
    ],
    correctIndex: 1,
  },
  {
    id: "ow-05",
    franchise: "overwatch",
    question:
      "¿Qué alegre héroe brasileño emplea patines futuristas y música para sanar o acelerar a sus aliados?",
    hint: "Su arma principal es un amplificador sónico.",
    options: [
      "Baptiste",
      "Lifeweaver",
      "Lúcio Correia dos Santos",
      "Mauga",
    ],
    correctIndex: 2,
  },
  {
    id: "ow-06",
    franchise: "overwatch",
    question:
      "¿Qué heroína, ex capitana táctica de Overwatch, posee implantes cibernéticos, es originaria de Canadá y utiliza un cañón de riel?",
    hint: "Su nombre real es Vivian Chase.",
    options: ["Tracer", "Pharah", "Zarya", "Sojourn"],
    correctIndex: 3,
  },
  {
    id: "ow-07",
    franchise: "overwatch",
    question:
      "¿Qué inteligencia artificial con la capacidad de volar y duplicar habilidades fue diseñada como legado benevolente de la Dra. Mina Liao?",
    hint: "Cole Cassidy la reactivó tras permanecer latente.",
    options: ["Bastion", "Orisa", "Echo", "Zenyatta"],
    correctIndex: 2,
  },
  {
    id: "ow-08",
    franchise: "overwatch",
    question:
      "¿Cuál es el nombre real del brutal mercenario enmascarado Reaper, que fue miembro fundador de Overwatch?",
    hint: "Originalmente dirigía el equipo clandestino Blackwatch.",
    options: [
      "Jack Morrison",
      "Siebren de Kuiper",
      "Antonio Bartalotti",
      "Gabriel Reyes",
    ],
    correctIndex: 3,
  },
  {
    id: "ow-09",
    franchise: "overwatch",
    question:
      '¿Qué científico y aventurero tailandés descubrió y usa la "bioluz" (Biolight) para crear pétalos y salvar a sus aliados?',
    hint: "Su nombre real es Niran Pruksamanee y fue compañero de Symmetra.",
    options: ["Lifeweaver", "Wuyang", "Genji", "Hanzo"],
    correctIndex: 0,
  },
  {
    id: "ow-10",
    franchise: "overwatch",
    question:
      "¿Quién es la implacable líder que controla Junkertown mediante reglas de gladiadores y maneja una letal hacha cuerpo a cuerpo?",
    hint: 'Su nombre real es Odessa "Dez" Stone y gobierna el Scrapyard.',
    options: ["Zarya", "Ashe", "Vendetta", "Junker Queen"],
    correctIndex: 3,
  },
  {
    id: "ow-11",
    franchise: "overwatch",
    question:
      "¿Qué letal francotiradora francesa fue condicionada mentalmente por Talon para cometer asesinatos despiadados, como el de Tekhartha Mondatta?",
    hint: "Su visor le permite ver a través de las paredes y coloca minas venenosas.",
    options: ["Sombra", "Tracer", "Ashe", "Widowmaker (Amélie Lacroix)"],
    correctIndex: 3,
  },
  {
    id: "ow-12",
    franchise: "overwatch",
    question:
      '¿Qué hámster sumamente inteligente escapó de la luna en una cápsula y combatió como gladiador bajo el ring name "Wrecking Ball"?',
    hint: "Modificó su cápsula de escape para convertirla en un gran meca con garfio rodante.",
    options: ["Winston", "Jetpack Cat", "Ganymede", "Hammond"],
    correctIndex: 3,
  },
  {
    id: "ow-13",
    franchise: "overwatch",
    question:
      "¿Qué dedicada climatóloga sobrevivió décadas sola debido a una falla criogénica en la Base Antártica de Overwatch?",
    hint: "Su compañero dron se llama Snowball y emplea un bláster endotérmico.",
    options: ["D.Va", "Mei-Ling Zhou", "Kiriko", "Symmetra"],
    correctIndex: 1,
  },
  {
    id: "ow-14",
    franchise: "overwatch",
    question:
      "¿Qué veloz héroe cibernético fue reconstruido tras casi ser asesinado a manos de su hermano mayor?",
    hint: "Fue rescatado por Mercy y entrenado por el monje ómnico Zenyatta.",
    options: ["Hanzo", "Ramattra", "Genji", "Mizuki"],
    correctIndex: 2,
  },
  {
    id: "ow-15",
    franchise: "overwatch",
    question:
      "¿Cómo se llama la red criminal y terrorista que se consolidó como una de las facciones enemigas globales más grandes de Overwatch?",
    hint: "Entre sus figuras de liderazgo se encuentran Doomfist, Reaper, Moira y Maximilien.",
    options: ["Null Sector", "Blackwatch", "Corporación Vishkar", "Talon"],
    correctIndex: 3,
  },

  /* ============================================================
     DIABLO
     ============================================================ */
  {
    id: "dl-01",
    franchise: "diablo",
    question:
      "¿Qué entidad primordial omnipotente repelió su propia oscuridad y dio origen al universo del mundo de Diablo?",
    hint: 'El "Arco de Cristal" es en realidad su antigua espina dorsal.',
    options: ["Tathamet", "Inarius", "Anu", "Trag'Oul"],
    correctIndex: 2,
  },
  {
    id: "dl-02",
    franchise: "diablo",
    question:
      "¿Qué terrorífico y colosal dragón de siete cabezas nació a partir de toda la maldad descartada por el Creador?",
    hint: "Al caer muerto en la primera gran batalla cósmica, su cadáver originó los Infiernos Abrasadores.",
    options: ["Diablo", "Tathamet", "Baal", "Mephisto"],
    correctIndex: 1,
  },
  {
    id: "dl-03",
    franchise: "diablo",
    question:
      "¿Qué poderosa súcubo e hija de Mephisto conspiró para huir del Conflicto Eterno y creó Santuario?",
    hint:
      "Se le conoce como la Creadora de Santuario y Madre de los Nephalem junto al arcángel Inarius.",
    options: ["Maghda", "Andariel", "Adria", "Lilith"],
    correctIndex: 3,
  },
  {
    id: "dl-04",
    franchise: "diablo",
    question:
      "¿Qué nombre recibieron los formidables híbridos originales entre ángeles y demonios, convirtiéndose en los ancestros de la humanidad?",
    hint: "El poder inmenso que mostraron llegó a causar terror a sus padres.",
    options: ["Los Edyrem", "Los Horadrim", "Los Nephalem", "Los Zakarum"],
    correctIndex: 2,
  },
  {
    id: "dl-05",
    franchise: "diablo",
    question:
      "¿Qué legendario artefacto, conocido también como el Ojo de Anu, era continuamente disputado en Pandemonium por ambos bandos para crear mundos?",
    hint: "Inarius y Lilith lo robaron para poder forjar el mundo oculto de Santuario.",
    options: [
      "La Piedra de Alma Negra",
      "La Piedra del Mundo",
      "El Cubo Horádrico",
      "El Arco de Cristal",
    ],
    correctIndex: 1,
  },
  {
    id: "dl-06",
    franchise: "diablo",
    question:
      "¿Qué compasivo arcángel, tras observar el valor de la humanidad, creó personalmente en secreto a la orden mortal de los Horadrim?",
    hint: "Es conocido eternamente como el Aspecto de la Justicia.",
    options: ["Imperius", "Malthael", "Auriel", "Tyrael"],
    correctIndex: 3,
  },
  {
    id: "dl-07",
    franchise: "diablo",
    question:
      "¿Qué devoto y noble líder de la orden Horádrica se sacrificó empalándose vivo en el desierto para contener el espíritu del demonio Baal?",
    hint: "Las ruinas y tumbas de la región occidental de Lut Gholein guardan su nombre.",
    options: ["Jered Cain", "Zoltun Kulle", "Tal Rasha", "Deckard Cain"],
    correctIndex: 2,
  },
  {
    id: "dl-08",
    franchise: "diablo",
    question:
      "¿Qué héroe, el primogénito del rey Leoric, mató a Diablo en las catacumbas pero en su arrogancia se incrustó la piedra del alma maldita en la cabeza?",
    hint: 'Su fatal acción lo transformó lentamente en el temible "Vagabundo Oscuro".',
    options: ["Uldyssian", "Lorath Nahr", "Príncipe Albrecht", "Príncipe Aidan"],
    correctIndex: 3,
  },
  {
    id: "dl-09",
    franchise: "diablo",
    question:
      "¿Qué arcángel robó la Piedra de Alma Negra y desató a los Segadores tratando de purgar a toda la humanidad y así finalizar el Conflicto Eterno?",
    hint: "Otrora fue el Aspecto de la Sabiduría pero luego adoptó el rol de Ángel de la Muerte.",
    options: ["Imperius", "Tyrael", "Inarius", "Malthael"],
    correctIndex: 3,
  },
  {
    id: "dl-10",
    franchise: "diablo",
    question:
      "¿Qué valiente joven viajó a las profundidades boscosas de Nahantu con la difícil misión de sellar la piedra rúnica que contenía al demonio Mephisto?",
    hint:
      "Tras sobrevivir a la cacería de Lilith, ella huye sola en un viaje agónico para evitar la destrucción total.",
    options: ["Leah", "Adria", "Prava", "Neyrelle (Ney)"],
    correctIndex: 3,
  },
  {
    id: "dl-11",
    franchise: "diablo",
    question:
      "¿Qué humilde campesino en la Guerra del Pecado logró detener el tiempo, salvando temporalmente Santuario gracias al inmenso despertar de sus poderes latentes?",
    hint:
      'Lideró a los "Edyrem" rebelándose contra el templo del Triune de Lilith e Inarius.',
    options: ["Rathma", "Bul-Kathos", "Uldyssian", "Kalan"],
    correctIndex: 2,
  },
  {
    id: "dl-12",
    franchise: "diablo",
    question:
      '¿Cuáles son los nombres de los tres temidos Males Supremos ("Prime Evils") generados a partir de las cabezas principales del monstruo primigenio Tathamet?',
    hint:
      "Son los respectivos amos absolutos de las esferas del Terror, la Destrucción y el Odio en los Infiernos.",
    options: [
      "Azmodan, Belial y Duriel",
      "Andariel, Duriel y Lilith",
      "Lucion, Lilith y Malthael",
      "Diablo, Mephisto y Baal",
    ],
    correctIndex: 3,
  },
  {
    id: "dl-13",
    franchise: "diablo",
    question:
      "Tras ser encerrado en Kurast, ¿qué institución y dogma corrompió Mephisto logrando doblegar a la región desde adentro sin abandonar su prisión?",
    hint:
      "Transformó completamente la luz y piedad original de la capital, convirtiendo a los puros devotos paladines en horribles fanáticos asesinos.",
    options: [
      "El Consejo de Angiris",
      "La Orden de los Horadrim",
      "La Catedral de la Luz",
      "La Fe de Zakarum y su Consejo Supremo",
    ],
    correctIndex: 3,
  },
  {
    id: "dl-14",
    franchise: "diablo",
    question:
      "¿Qué objeto ancestral se vio obligado a destruir violentamente Tyrael para evitar la condena perpetua del mundo humano después de la victoria de Baal?",
    hint:
      "Estaba protegida eternamente por los Bárbaros y sus reliquias dentro de las estribaciones nevadas del imponente Monte Arreat.",
    options: [
      "El Arco de Cristal",
      "El Ojo Inquebrantable",
      "El Cubo Horádrico",
      "La Piedra del Mundo",
    ],
    correctIndex: 3,
  },
  {
    id: "dl-15",
    franchise: "diablo",
    question:
      "¿Qué venerado y longevo erudito fue el último descendiente de la antigua orden de los Horadrim y dedicó su vida mortal a descifrar reliquias y servir de guía a los campeones?",
    hint:
      "Sobrevivió a los crueles asedios a Tristram pero años después murió sorpresivamente a manos de la bruja Maghda ante su sobrina Leah.",
    options: ["Jered Cain", "Lorath Nahr", "Zoltun Kulle", "Deckard Cain"],
    correctIndex: 3,
  },
];

/* ============================================================
   Helpers
   ============================================================ */

export function shuffled<T>(arr: T[]): T[] {
  const copy = [...arr];
  for (let i = copy.length - 1; i > 0; i--) {
    const j = Math.floor(Math.random() * (i + 1));
    [copy[i], copy[j]] = [copy[j], copy[i]];
  }
  return copy;
}

export function pickDeck(franchise: Franchise | "mix"): Question[] {
  const pool =
    franchise === "mix"
      ? QUESTIONS
      : QUESTIONS.filter((q) => q.franchise === franchise);
  return shuffled(pool);
}

export const WIN_CORRECT = 5;
export const LOSE_WRONG = 3;
