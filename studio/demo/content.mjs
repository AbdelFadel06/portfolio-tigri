/**
 * Contenus de démonstration. Tout est FICTIF (personnes, organisations, missions
 * et chiffres), pour un parcours de quatre à cinq ans. Ils ne portent plus de
 * mention [EXEMPLE] : leurs identifiants commencent par « exemple- », et ils
 * doivent être remplacés ou retirés avant la mise en ligne.
 *
 *   pnpm demo:import   ajoute les contenus, en remplaçant ceux qui existent déjà
 *   pnpm demo:remove   retire tout, sauf Réglages, Accueil et À propos (à modifier à la main)
 */
import { writeFileSync } from "node:fs";
import { fileURLToPath } from "node:url";

const asset = (kind, name) =>
  `${kind}@${new URL(`./assets/${name}`, import.meta.url).href}`;

let counter = 0;
const key = () => `demo${(counter++).toString(36).padStart(5, "0")}`;

// --- Aides -----------------------------------------------------------------

const localized = (type) => (fr, en) =>
  [
    ["fr", fr],
    ["en", en],
  ]
    .filter(([, value]) => value)
    .map(([language, value]) => ({
      _key: key(),
      _type: `internationalizedArray${type}Value`,
      language,
      value,
    }));
const str = localized("String");
const text = localized("Text");
const rich = localized("RichText");

/** "## " intertitre, "> " citation, "- " puce, sinon paragraphe */
const blocks = (...lines) =>
  lines.map((line) => {
    const [, mark, content] = line.match(/^(## |> |- )?(.*)$/s);
    return {
      _key: key(),
      _type: "block",
      style: { "## ": "h2", "> ": "blockquote" }[mark] ?? "normal",
      ...(mark === "- " && { listItem: "bullet", level: 1 }),
      markDefs: [],
      children: [{ _key: key(), _type: "span", text: content, marks: [] }],
    };
  });

const image = (name, alt, extra) => ({
  _type: "imageWithAlt",
  _sanityAsset: asset("image", name),
  alt,
  ...extra,
});
const file = (name) => ({ _type: "file", _sanityAsset: asset("file", name) });
const ref = (id) => ({ _type: "reference", _ref: id });

/** Lie les deux langues d'un même contenu, comme le fait le plugin de traduction */
const translation = (id, type) => ({
  _id: `exemple-trad-${id}`,
  _type: "translation.metadata",
  schemaTypes: [type],
  translations: ["fr", "en"].map((language) => ({
    _key: key(),
    _type: "internationalizedArrayReferenceValue",
    language,
    value: ref(`exemple-${id}-${language}`),
  })),
});

// --- Documents uniques -----------------------------------------------------

const siteSettings = {
  _id: "siteSettings",
  _type: "siteSettings",
  name: "Stéphania TIGRI",
  jobTitle: str(
    "Gestionnaire de projets",
    "Project Manager",
  ),
  photo: {
    _type: "localizedImage",
    _sanityAsset: asset("image", "photo-stephania.webp"),
    alt: str("Portrait de Stéphania TIGRI", "Portrait of Stéphania TIGRI"),
  },
  menu: { about: true, news: true, resources: true, testimonials: true },
};

const expertise = [
  [
    "project",
    "Gestion de projets",
    "Project management",
    "Planification, coordination des équipes et suivi budgétaire de projets de développement, du cadrage à la clôture.",
    "Planning, team coordination and budget tracking for development projects, from scoping to closure.",
  ],
  [
    "chart",
    "Suivi et évaluation",
    "Monitoring and evaluation",
    "Théories du changement, cadres logiques, indicateurs et collecte de données pour mesurer ce qui change vraiment.",
    "Theories of change, logical frameworks, indicators and data collection to measure what really changes.",
  ],
  [
    "training",
    "Renforcement de capacités",
    "Capacity building",
    "Formation et accompagnement des équipes locales et des partenaires à la gestion axée sur les résultats.",
    "Training and coaching of local teams and partners in results-based management.",
  ],
];

const partners = [
  ["partenaire-baobab.png", "Fondation Baobab Avenir"],
  ["partenaire-sahel.png", "Réseau Sahel Résilience"],
  ["partenaire-karite.png", "Coopérative Karité du Nord"],
  ["partenaire-lagune.png", "Observatoire des Lagunes"],
];

const homePage = {
  _id: "homePage",
  _type: "homePage",
  hero: {
    enabled: true,
    welcome: str(
      "Bienvenue sur mon espace professionnel",
      "Welcome to my professional space",
    ),
    typedTitles: text(
      "Gestionnaire de projets\nChargée de suivi-évaluation",
      "Project Manager\nM&E Officer",
    ),
    intro: text(
      `J'accompagne des ONG, des institutions publiques et des organisations communautaires d'Afrique de l'Ouest dans la conduite de leurs projets et la mesure de leurs résultats.`,
      `I support NGOs, public institutions and community organisations in West Africa in running their projects and measuring their results.`,
    ),
  },
  expertise: {
    enabled: true,
    title: str("Ce que j'apporte à vos projets", "What I bring to your projects"),
    items: expertise.map(([icon, fr, en, descriptionFr, descriptionEn]) => ({
      _key: key(),
      _type: "expertiseItem",
      icon,
      title: str(fr, en),
      description: text(`${descriptionFr}`, `${descriptionEn}`),
    })),
  },
  stats: {
    enabled: true,
    items: [
      [5, "", "années d'expérience", "years of experience"],
      [14, "", "projets accompagnés", "projects supported"],
      [4, "", "pays d'intervention", "countries of work"],
      [25, "+", "ateliers et formations", "workshops and trainings"],
    ].map(([value, suffix, fr, en]) => ({
      _key: key(),
      _type: "statItem",
      value,
      ...(suffix && { suffix }),
      label: str(`${fr}`, `${en}`),
    })),
  },
  news: { enabled: true, title: str("Mes dernières publications", "My latest posts") },
  resources: { enabled: true, title: str("Documents à consulter", "Documents to explore") },
  testimonials: {
    enabled: true,
    title: str("Ils ont travaillé avec moi", "They have worked with me"),
  },
  partners: {
    enabled: true,
    title: str(`Organisations partenaires`, `Partner organisations`),
    items: partners.map(([logo, name]) => ({
      _key: key(),
      _type: "partner",
      name: `${name}`,
      logo: { _type: "image", _sanityAsset: asset("image", logo) },
    })),
  },
  contact: {
    enabled: true,
    title: str(
      "Un projet, une mission, une collaboration ?",
      "A project, an assignment, a collaboration?",
    ),
    text: text(
      "Écrivez-moi : je vous réponds dans les meilleurs délais.",
      "Write to me: I will reply as soon as possible.",
    ),
  },
};

const timeline = [
  [
    "Depuis 2024",
    "Since 2024",
    "Consultante indépendante en suivi-évaluation",
    "Independent monitoring and evaluation consultant",
    "Missions au Bénin, au Togo et au Sénégal",
    "Évaluations à mi-parcours et finales, conception de systèmes de suivi et formation d'équipes de projet.",
    "Mid-term and final evaluations, design of monitoring systems and training of project teams.",
  ],
  [
    "2022 - 2024",
    "2022 - 2024",
    "Chargée de suivi-évaluation",
    "Monitoring and evaluation officer",
    "ONG de sécurité alimentaire, Ouagadougou",
    "Suivi d'un programme de sécurité alimentaire dans deux pays, avec une équipe de quatre enquêteurs.",
    "Monitored a food security programme in two countries, with a team of four enumerators.",
  ],
  [
    "2021 - 2022",
    "2021 - 2022",
    "Assistante de projets",
    "Project assistant",
    "Fondation pour l'éducation et l'eau, Cotonou",
    "Appui à la coordination de projets d'éducation des filles et d'accès à l'eau en milieu rural.",
    "Supported the coordination of girls' education and rural water access projects.",
  ],
];

const aboutPage = {
  _id: "aboutPage",
  _type: "aboutPage",
  presentation: rich(
    blocks(
      `Je suis Stéphania TIGRI, spécialiste en gestion de projets et en suivi-évaluation. Depuis cinq ans, j'interviens auprès d'organisations qui agissent pour l'éducation, la santé, l'agriculture et l'accès à l'eau en Afrique de l'Ouest.`,
      "Mon rôle : aider les équipes à clarifier ce qu'elles veulent changer, à suivre leurs progrès avec des données fiables et à en tirer des décisions utiles.",
      "## Ma façon de travailler",
      "- Partir du terrain, avec les communautés et les équipes locales.",
      "- Choisir peu d'indicateurs, mais des indicateurs réellement utilisés.",
      "- Transmettre les outils pour que le suivi continue après la mission.",
    ),
    blocks(
      `I am Stéphania TIGRI, a specialist in project management and in monitoring and evaluation. For five years, I have worked with organisations active in education, health, agriculture and water access in West Africa.`,
      "My role: helping teams clarify what they want to change, track their progress with reliable data and turn it into useful decisions.",
      "## How I work",
      "- Start from the field, with communities and local teams.",
      "- Choose few indicators, but ones that are actually used.",
      "- Hand over the tools so that monitoring continues after the assignment.",
    ),
  ),
  cv: { fr: file("cv-stephania-tigri.pdf") },
  timeline: timeline.map(([periodFr, periodEn, fr, en, organization, textFr, textEn]) => ({
    _key: key(),
    _type: "timelineItem",
    period: str(periodFr, periodEn),
    title: str(`${fr}`, `${en}`),
    organization,
    description: text(textFr, textEn),
  })),
  education: [
    ["2020", "Master en gestion de projets de développement", "Master's in development project management", "Cotonou"],
    ["2023", "Certificat en suivi-évaluation axé sur les résultats", "Certificate in results-based monitoring and evaluation", "Dakar"],
  ].map(([year, fr, en, school]) => ({
    _key: key(),
    _type: "educationItem",
    year,
    title: str(`${fr}`, `${en}`),
    school,
  })),
  skills: [
    ["Cadre logique", "Logical framework"],
    ["Théorie du changement", "Theory of change"],
    ["Gestion axée sur les résultats", "Results-based management"],
    ["Enquêtes et collecte mobile", "Surveys and mobile data collection"],
    ["Analyse de données", "Data analysis"],
    ["Budget et planification", "Budgeting and planning"],
    ["Animation d'ateliers", "Workshop facilitation"],
    ["Rapports aux bailleurs", "Donor reporting"],
  ].map(([fr, en]) => ({ _key: key(), _type: "skill", name: str(fr, en) })),
};

// --- Catégories ------------------------------------------------------------

const categories = [
  ["mission", "Mission", "Assignment", "assignment"],
  ["atelier", "Atelier", "Workshop", "workshop"],
  ["reflexion", "Réflexion", "Reflection", "reflection"],
].map(([slug, fr, en, slugEn]) => ({
  _id: `exemple-categorie-${slug}`,
  _type: "category",
  name: str(fr, en),
  slug: {
    fr: { _type: "slug", current: slug },
    en: { _type: "slug", current: slugEn },
  },
}));

// --- Actualités ------------------------------------------------------------

const post = (id, language, { title, slug, date, category, excerpt, body, cover, ...rest }) => ({
  _id: `exemple-${id}-${language}`,
  _type: "post",
  language,
  title: `${title}`,
  slug: { _type: "slug", current: slug },
  publishedAt: date,
  category: ref(`exemple-categorie-${category}`),
  excerpt,
  body: blocks(...body),
  coverImage: image(`${cover[0]}.png`, `${cover[1]}`),
  ...rest,
});

const posts = [
  post("eau-borgou", "fr", {
    title: "Évaluation à mi-parcours d'un projet d'accès à l'eau dans le Borgou",
    slug: "evaluation-acces-eau-borgou",
    date: "2026-12-08",
    category: "mission",
    excerpt:
      "Dix jours au nord du Bénin pour mesurer les premiers résultats d'un projet de forages et préparer la suite avec les comités villageois.",
    cover: ["eau", "Illustration d'un point d'eau et d'un paysage"],
    body: [
      "Le projet prévoit 24 points d'eau dans 18 villages. À mi-parcours, la question n'était pas seulement de savoir combien de forages fonctionnent, mais qui les utilise et qui les entretient.",
      "## Ce que nous avons fait",
      "- 320 ménages interrogés par une équipe de huit enquêteurs.",
      "- 12 groupes de discussion, dont 6 réservés aux femmes.",
      "- Une visite technique de chaque point d'eau déjà construit.",
      "## Ce que nous retenons",
      "Là où le comité de gestion compte au moins deux femmes, les pannes sont signalées plus vite. Cette observation oriente déjà le choix des prochains comités.",
      "> Un point d'eau ne vaut que par le comité qui le fait vivre.",
      "Les recommandations ont été discutées sur place avant la rédaction du rapport, pour que chacun puisse les corriger.",
    ],
    gallery: [
      image("terrain-1.png", `Illustration d'une enquête auprès des ménages`, { _key: key(), caption: "Enquête auprès des ménages" }),
      image("terrain-2.png", `Illustration d'un groupe de discussion`, { _key: key(), caption: "Groupe de discussion" }),
    ],
    attachments: [
      { _key: key(), _type: "attachment", title: `Termes de référence`, file: file("termes-de-reference.pdf") },
    ],
  }),
  post("eau-borgou", "en", {
    title: "Mid-term evaluation of a water access project in Borgou",
    slug: "water-access-evaluation-borgou",
    date: "2026-12-08",
    category: "mission",
    excerpt:
      "Ten days in northern Benin to measure the first results of a borehole project and plan what comes next with village committees.",
    cover: ["eau", "Illustration of a water point in a landscape"],
    body: [
      "The project plans 24 water points in 18 villages. At mid-term, the question was not only how many boreholes work, but who uses them and who maintains them.",
      "## What we did",
      "- 320 households surveyed by a team of eight enumerators.",
      "- 12 focus groups, 6 of them for women only.",
      "- A technical visit to every water point already built.",
      "## What we learned",
      "Where the management committee includes at least two women, breakdowns are reported faster. This finding is already shaping the next committees.",
      "> A water point is only as good as the committee that keeps it running.",
    ],
  }),
  post("atelier-dakar", "fr", {
    title: "Atelier à Dakar : construire une théorie du changement en équipe",
    slug: "atelier-theorie-du-changement-dakar",
    date: "2026-11-19",
    category: "atelier",
    excerpt:
      "Trois jours avec 22 chargés de projets de cinq pays pour passer d'une liste d'activités à une vision claire du changement attendu.",
    cover: ["atelier", "Illustration d'un atelier avec des notes au mur"],
    body: [
      "Beaucoup de projets savent décrire leurs activités. Moins nombreux sont ceux qui expliquent pourquoi ces activités devraient changer quelque chose.",
      "## Le déroulé",
      "- Jour 1 : décrire le changement visé, du point de vue des bénéficiaires.",
      "- Jour 2 : remonter les étapes et nommer les hypothèses.",
      "- Jour 3 : choisir trois à cinq indicateurs par étape, pas davantage.",
      "Le moment le plus utile a été la discussion des hypothèses : plusieurs équipes ont découvert qu'elles ne partageaient pas les mêmes.",
    ],
  }),
  post("atelier-dakar", "en", {
    title: "Workshop in Dakar: building a theory of change as a team",
    slug: "theory-of-change-workshop-dakar",
    date: "2026-11-19",
    category: "atelier",
    excerpt:
      "Three days with 22 project officers from five countries to move from a list of activities to a clear view of the expected change.",
    cover: ["atelier", "Illustration of a workshop with notes on a wall"],
    body: [
      "Many projects can describe their activities. Fewer can explain why those activities should change anything.",
      "## The programme",
      "- Day 1: describe the intended change from the beneficiaries' point of view.",
      "- Day 2: trace the steps back and name the assumptions.",
      "- Day 3: choose three to five indicators per step, and no more.",
      "The most useful moment was the discussion on assumptions: several teams found out they did not share the same ones.",
    ],
  }),
  post("indicateurs", "fr", {
    title: "Pourquoi trop d'indicateurs nuisent au suivi d'un projet",
    slug: "trop-d-indicateurs",
    date: "2026-10-27",
    category: "reflexion",
    excerpt:
      "Un tableau de 80 indicateurs rassure au démarrage. Six mois plus tard, personne ne l'ouvre. Retour d'expérience et pistes simples.",
    cover: ["indicateurs", "Illustration d'un graphique en barres"],
    body: [
      "Chaque indicateur a un coût : il faut le collecter, le vérifier, l'analyser. Quand ils sont trop nombreux, la qualité baisse partout à la fois.",
      "## Trois questions avant d'ajouter un indicateur",
      "- Quelle décision va-t-il éclairer ?",
      "- Qui va le collecter, et avec quel temps ?",
      "- Que ferons-nous si le résultat est mauvais ?",
      "Si l'une des trois questions reste sans réponse, l'indicateur peut attendre.",
    ],
  }),
  post("indicateurs", "en", {
    title: "Why too many indicators harm project monitoring",
    slug: "too-many-indicators",
    date: "2026-10-27",
    category: "reflexion",
    excerpt:
      "A table of 80 indicators feels safe at the start. Six months later, nobody opens it. Lessons learned and a few simple ideas.",
    cover: ["indicateurs", "Illustration of a bar chart"],
    body: [
      "Every indicator has a cost: it must be collected, checked and analysed. When there are too many, quality drops everywhere at once.",
      "## Three questions before adding an indicator",
      "- Which decision will it inform?",
      "- Who will collect it, and with what time?",
      "- What will we do if the result is poor?",
      "If one of the three questions has no answer, the indicator can wait.",
    ],
  }),
  post("cacao", "fr", {
    title: "Côte d'Ivoire : suivre les revenus de 600 productrices de cacao",
    slug: "suivi-revenus-productrices-cacao",
    date: "2026-09-15",
    category: "mission",
    excerpt:
      "Mise en place d'une étude de référence et d'un suivi trimestriel des revenus avec quatre coopératives du Sud-Ouest ivoirien.",
    cover: ["cacao", "Illustration de plantations et de collines"],
    body: [
      "Parler de revenus demande de la confiance. Les enquêtrices, choisies dans les coopératives voisines, ont été formées pendant une semaine avant la première visite.",
      "## Le dispositif",
      "- Une étude de référence avant le démarrage du projet.",
      "- Un suivi trimestriel court, de 15 questions, sur téléphone.",
      "- Une restitution des résultats dans chaque coopérative.",
      "La restitution a changé la relation : les productrices utilisent désormais les chiffres pour négocier leurs prix.",
    ],
  }),
  post("formation-lome", "fr", {
    title: "Formation à Lomé : la collecte de données sur téléphone",
    slug: "formation-collecte-mobile-lome",
    date: "2026-07-03",
    category: "atelier",
    excerpt:
      "Seize agents de terrain formés à concevoir un questionnaire, le tester et contrôler la qualité des données au jour le jour.",
    cover: ["mobile", "Illustration d'un téléphone affichant un questionnaire"],
    body: [
      "La collecte mobile fait gagner du temps, à condition que le questionnaire soit bon. La moitié de la formation a donc porté sur les questions, pas sur l'outil.",
      "- Tester le questionnaire auprès de dix personnes avant l'enquête.",
      "- Prévoir le travail hors connexion.",
      "- Contrôler les données chaque soir, pas à la fin.",
    ],
  }),
  post("cloture", "fr", {
    title: "Bien clôturer un projet : ce que l'on oublie souvent",
    slug: "bien-cloturer-un-projet",
    date: "2026-05-12",
    category: "reflexion",
    excerpt:
      "La clôture ne se limite pas au rapport final. Transfert, archives, retour aux communautés : une liste courte pour ne rien oublier.",
    cover: ["cloture", "Illustration d'un chemin menant à un drapeau"],
    body: [
      "La fin d'un projet se prépare au moins six mois à l'avance. Après, les équipes partent et la mémoire avec elles.",
      "- Qui reprend chaque activité, et avec quel budget ?",
      "- Où sont rangées les données, et qui peut les consulter ?",
      "- Quand les communautés recevront-elles les résultats ?",
    ],
  }),
];

// --- Ressources ------------------------------------------------------------

const resource = (id, language, { title, slug, date, type, summary, pdf, ...rest }) => ({
  _id: `exemple-${id}-${language}`,
  _type: "resource",
  language,
  title: `${title}`,
  slug: { _type: "slug", current: slug },
  resourceType: type,
  summary,
  file: file(pdf),
  publishedAt: date,
  downloadable: true,
  featured: true,
  ...rest,
});

const resources = [
  resource("rapport-eau", "fr", {
    title: "Rapport d'évaluation : accès à l'eau dans le Borgou",
    slug: "rapport-evaluation-eau-borgou",
    date: "2026-12-10",
    type: "report",
    summary: "Synthèse de l'évaluation à mi-parcours : méthode, résultats et recommandations.",
    pdf: "rapport-evaluation.pdf",
  }),
  resource("guide-cadre-logique", "fr", {
    title: "Guide pratique du cadre logique",
    slug: "guide-cadre-logique",
    date: "2026-08-20",
    type: "guide",
    summary: "Construire un cadre logique en quatre étapes, avec un cas commenté sur l'éducation des filles.",
    pdf: "guide-cadre-logique.pdf",
  }),
  resource("guide-cadre-logique", "en", {
    title: "A practical guide to the logical framework",
    slug: "logical-framework-guide",
    date: "2026-08-20",
    type: "guide",
    summary: "Build a logical framework in four steps, with an annotated example on girls' education.",
    pdf: "logical-framework-guide.pdf",
  }),
  resource("support-indicateurs", "fr", {
    title: "Choisir de bons indicateurs : support de formation",
    slug: "support-choisir-indicateurs",
    date: "2026-07-05",
    type: "presentation",
    summary: "Support utilisé lors de la formation de Lomé, avec les exercices.",
    pdf: "support-indicateurs.pdf",
  }),
  resource("article-apprentissage", "fr", {
    title: "Faire du suivi-évaluation un outil d'apprentissage",
    slug: "suivi-evaluation-apprentissage",
    date: "2026-03-14",
    type: "article",
    summary: "Pourquoi les données de suivi servent trop peu aux équipes, et comment y remédier.",
    pdf: "article-apprentissage.pdf",
    downloadable: false,
    featured: false,
  }),
];

// --- Témoignages -----------------------------------------------------------

const testimonials = [
  [
    "aicha",
    "Aïcha D.",
    "Directrice de programme",
    "Fondation pour l'éducation, Bénin",
    "fr",
    "Grâce à son accompagnement, notre équipe suit enfin des indicateurs qu'elle comprend et qu'elle utilise pour décider.",
    "Thanks to her support, our team finally tracks indicators it understands and uses to make decisions.",
  ],
  [
    "kwame",
    "Kwame A.",
    "Project coordinator",
    "Skills development NGO, Ghana",
    "en",
    "Clear, rigorous and close to the field. The evaluation gave us recommendations we could apply the next week.",
    "Claire, rigoureuse et proche du terrain. L'évaluation nous a donné des recommandations applicables dès la semaine suivante.",
  ],
  [
    "moussa",
    "Moussa S.",
    "Responsable suivi-évaluation",
    "Réseau d'ONG, Burkina Faso",
    "fr",
    "Une formation concrète, construite à partir de nos propres projets. Les outils sont toujours utilisés un an après.",
    "Practical training, built around our own projects. We are still using the tools a year later.",
  ],
].map(([id, name, role, organization, originalLanguage, quote, translatedQuote]) => ({
  _id: `exemple-temoignage-${id}`,
  _type: "testimonial",
  name: `${name}`,
  role,
  organization,
  originalLanguage,
  quote,
  ...(translatedQuote && { translatedQuote }),
}));

// ---------------------------------------------------------------------------

export const documents = [
  siteSettings,
  homePage,
  aboutPage,
  ...categories,
  ...posts,
  ...resources,
  ...testimonials,
  translation("eau-borgou", "post"),
  translation("atelier-dakar", "post"),
  translation("indicateurs", "post"),
  translation("guide-cadre-logique", "resource"),
];

if (process.argv[1] === fileURLToPath(import.meta.url)) {
  const output = new URL("./demo.ndjson", import.meta.url);
  writeFileSync(output, documents.map((doc) => JSON.stringify(doc)).join("\n") + "\n");
  console.log(`${documents.length} documents écrits dans ${fileURLToPath(output)}`);
}
