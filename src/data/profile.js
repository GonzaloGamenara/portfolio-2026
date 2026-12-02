// Single source of truth for everything about me.
// Bilingual fields are { es, en } and resolved with `t()` from usePreferences().

export const SITE_URL = "https://portafolio-blond-six.vercel.app";

export const profile = {
  name: "Gonzalo Gamenara",
  initials: "GG",
  email: "gonzagamenara@gmail.com",
  linkedin: "https://www.linkedin.com/in/gonzalo-gamenara-6bb130238/",
  github: "https://github.com/GonzaloGamenara",
  location: {
    es: "San Martín, Buenos Aires, Argentina",
    en: "Buenos Aires, Argentina",
  },
  role: {
    es: "Analista Funcional y Desarrollador Full Stack",
    en: "Functional Analyst & Full Stack Developer",
  },
  availability: {
    es: "Disponible para remoto o híbrido",
    en: "Open to remote or hybrid",
  },
  headline: {
    es: "Entiendo el proceso, lo pongo por escrito y construyo la solución.",
    en: "I understand the process, write it down and build the solution.",
  },
  summary: {
    es: "Trabajo junto a las áreas de negocio para entender cómo funcionan sus procesos, los documento y los transformo en software, del modelo de datos a la pantalla. Desarrollo con React, PHP y SQL, y estudio la Licenciatura en Desarrollo de Software en la UNSAM.",
    en: "I work with business teams to understand how their processes really work, document them and turn them into software, from the data model to the screen. I build with React, PHP and SQL, and study a Software Development degree at UNSAM.",
  },
  pitch: {
    es: "Antes de programar lideré equipos en comercio y gastronomía. Eso me dejó algo que no se aprende en un tutorial: pensar el software como una herramienta para el negocio, hablar con usuarios reales y entregar bajo presión.",
    en: "Before coding I led teams in retail and hospitality. That taught me something no tutorial does: treating software as a tool for the business, talking to real users and shipping under pressure.",
  },
};

// "What I bring": value cards on the home page (no figures about employers)
export const stats = [
  {
    value: { es: "Relevo", en: "Discover" },
    label: { es: "Me siento con las áreas, entiendo el proceso real y valido antes de programar.", en: "I sit with the teams, understand the real process and validate before coding." },
  },
  {
    value: { es: "Documento", en: "Document" },
    label: { es: "Requerimientos, reglas de negocio y diseño por escrito, claros para todos.", en: "Requirements, business rules and design in writing, clear for everyone." },
  },
  {
    value: { es: "Construyo", en: "Build" },
    label: { es: "La solución completa con React, PHP y SQL, del modelo de datos a la pantalla.", en: "The whole solution with React, PHP and SQL, from data model to screen." },
  },
  {
    value: { es: "Entrego", en: "Ship" },
    label: { es: "En etapas chicas, con pruebas y seguimiento después de la puesta en marcha.", en: "In small steps, with testing and follow-up after go-live." },
  },
];

export const experience = [
  {
    id: "deheza",
    role: { es: "Analista Funcional y Desarrollador Full Stack", en: "Functional Analyst & Full Stack Developer" },
    company: "Deheza S.A.",
    caseStudy: "/casos/digitalizacion",
    start: { es: "Jun 2026", en: "Jun 2026" },
    end: { es: "Presente", en: "Present" },
    current: true,
    accent: "bg-yellow",
    intro: {
      es: "A cargo del desarrollo de la intranet corporativa: relevo, diseño y construyo los módulos de punta a punta.",
      en: "In charge of developing the corporate intranet: I gather requirements for, design and build modules end to end.",
    },
    bullets: {
      es: [
        "Relevé procesos con distintas áreas de la empresa, documenté los requerimientos y los validé con los usuarios antes de implementar.",
        "Digitalicé procesos que se gestionaban por mail y planillas, convirtiéndolos en circuitos con trazabilidad y permisos por rol.",
        "Desarrollé módulos completos con React, PHP y MySQL, del modelo de datos a la interfaz.",
        "Mejoré el rendimiento de reportes optimizando consultas SQL.",
        "Preparé datos para tableros de Power BI e integré servicios externos mediante APIs REST.",
        "Trabajé con entornos de desarrollo, pruebas y producción, control de versiones y pruebas automatizadas.",
      ],
      en: [
        "Gathered requirements with different teams, documented them and validated them with users before building.",
        "Digitised processes run over email and spreadsheets into traceable workflows with role-based permissions.",
        "Built complete modules with React, PHP and MySQL, from data model to UI.",
        "Improved report performance by optimising SQL queries.",
        "Prepared data for Power BI dashboards and integrated external services through REST APIs.",
        "Worked across development, testing and production environments, with version control and automated tests.",
      ],
    },
  },
  {
    id: "entrevetas",
    cvBullets: [0],
    role: { es: "Fundador & Desarrollador Full Stack", en: "Founder & Full Stack Developer" },
    company: "EntreVetas · Muebles de madera a medida",
    url: "https://entrevetas.com.ar",
    start: { es: "Nov 2023", en: "Nov 2023" },
    end: { es: "Presente", en: "Present" },
    current: true,
    accent: "bg-green",
    bullets: {
      es: [
        "Diseñé y desarrollé el e-commerce de la marca con Next.js, TypeScript y Supabase: catálogo con precios online, pedidos a medida y stock de entrega inmediata.",
        "Construí herramientas internas en Python y tableros de métricas para seguir pedidos, costos y márgenes con datos reales.",
        "Opero el negocio completo: proveedores, ventas por MercadoLibre y canal directo, y campañas en Meta Ads.",
      ],
      en: [
        "Designed and built the brand's e-commerce with Next.js, TypeScript and Supabase: online price catalogue, custom orders and ready-to-ship stock.",
        "Built internal Python tools and metrics dashboards to track orders, costs and margins with real data.",
        "Run the whole operation: suppliers, sales through MercadoLibre and direct channels, and Meta Ads campaigns.",
      ],
    },
  },
  {
    id: "freelance",
    cvHide: true, // the CV already has a "selected projects" section
    role: { es: "Desarrollador Web", en: "Web Developer" },
    company: { es: "Proyectos propios", en: "Personal projects" },
    start: { es: "2025", en: "2025" },
    end: { es: "Presente", en: "Present" },
    current: true,
    accent: "bg-blue",
    bullets: {
      es: [
        "Productos propios del relevamiento al deploy en Vercel: MIGRA, Titular y Gastos, entre otros.",
        "Foco en mobile-first, performance y una identidad visual propia para cada producto.",
      ],
      en: [
        "Own products from discovery to Vercel deploy: MIGRA, Titular and Gastos, among others.",
        "Focus on mobile-first, performance and a distinct visual identity for each product.",
      ],
    },
  },
  {
    id: "eneldo",
    cvCompact: true, // one line on the CV, no bullets
    role: { es: "Encargado General", en: "Store Manager" },
    company: "Eneldo Dietética",
    start: { es: "Mar 2020", en: "Mar 2020" },
    end: { es: "Nov 2025", en: "Nov 2025" },
    accent: "bg-pink",
    bullets: {
      es: ["Gestión integral del local: equipo, caja, compras a proveedores y control de stock."],
      en: ["Full store management: staff, cash, supplier purchasing and inventory control."],
    },
  },
  {
    id: "asterix",
    cvCompact: true, // one line on the CV, no bullets
    role: { es: "Jefe de Barra", en: "Head Bartender" },
    company: "Asterix Bar",
    start: { es: "Abr 2018", en: "Apr 2018" },
    end: { es: "Ene 2020", en: "Jan 2020" },
    accent: "bg-orange",
    bullets: {
      es: ["Coordinación del equipo de barra en noches de alto volumen y atención al público bajo presión."],
      en: ["Led the bar team on high-volume nights, with customer service under pressure."],
    },
  },
];

export const education = [
  {
    title: { es: "Licenciatura en Desarrollo de Software", en: "B.Sc. in Software Development" },
    school: "UNSAM · Universidad Nacional de San Martín",
    period: { es: "2025 – en curso", en: "2025 – in progress" },
    detail: {
      es: "7 materias aprobadas, entre ellas Ingeniería de Requisitos, Ingeniería de Software, Base de Datos I y Programación I y II.",
      en: "7 courses passed, including Requirements Engineering, Software Engineering, Databases I and Programming I & II.",
    },
  },
  {
    title: { es: "Tecnicatura en Programación Informática", en: "Programming Technician degree" },
    school: "UNSAM",
    period: { es: "2023 – 2025", en: "2023 – 2025" },
    detail: {
      es: "Bases de lógica algorítmica, estructuras de datos y paradigmas de programación.",
      en: "Foundations in algorithms, data structures and programming paradigms.",
    },
  },
];

export const certifications = [
  {
    title: { es: "Data Analytics", en: "Data Analytics" },
    issuer: "Coderhouse",
    year: "2025",
    badge: { es: "Top 10%", en: "Top 10%" },
    url: "https://pub.coderhouse.com/certificates/d6a5811a-19eb-446b-861e-ba4331b45159?v=1",
    detail: {
      es: "SQL (joins, subconsultas), modelado relacional, dashboards en Power BI con DAX y análisis estadístico con Python.",
      en: "SQL (joins, subqueries), relational modelling, Power BI dashboards with DAX and statistical analysis in Python.",
    },
  },
  {
    title: { es: "Scientific Computing with Python", en: "Scientific Computing with Python" },
    issuer: "freeCodeCamp · 300 h",
    year: "2025",
    url: "https://freecodecamp.org/certification/gonzalogamenara/scientific-computing-with-python-v7",
    detail: {
      es: "Algoritmia, estructuras de datos y resolución de problemas con Python.",
      en: "Algorithms, data structures and problem solving in Python.",
    },
  },
  {
    title: { es: "Responsive Web Design", en: "Responsive Web Design" },
    issuer: "freeCodeCamp · 300 h",
    year: "2024",
    url: "https://freecodecamp.org/certification/gonzalogamenara/responsive-web-design",
    detail: {
      es: "HTML semántico, CSS moderno, accesibilidad y diseño adaptativo.",
      en: "Semantic HTML, modern CSS, accessibility and responsive design.",
    },
  },
];

export const skills = [
  {
    group: { es: "Análisis funcional", en: "Functional analysis" },
    accent: "bg-yellow",
    items: [
      { es: "Relevamiento de requerimientos", en: "Requirements gathering" },
      { es: "Entrevistas con usuarios", en: "User interviews" },
      { es: "Documentación funcional", en: "Functional documentation" },
      { es: "Definición de alcance", en: "Scope definition" },
      { es: "Reglas de negocio", en: "Business rules" },
      { es: "Roles y permisos (RBAC)", en: "Roles & permissions (RBAC)" },
      { es: "Validación con usuarios", en: "User validation" },
    ],
  },
  {
    group: { es: "Frontend", en: "Frontend" },
    accent: "bg-pink",
    items: ["React", "JavaScript", "TypeScript", "Next.js", "HTML & CSS", "Tailwind CSS", "Bootstrap"],
  },
  {
    group: { es: "Backend & datos", en: "Backend & data" },
    accent: "bg-green",
    items: ["PHP 8", "MySQL / MariaDB", "SQL", "REST APIs", "Node.js", "Express", "Supabase", "Python"],
  },
  {
    group: { es: "Plataforma & BI", en: "Platform & BI" },
    accent: "bg-blue",
    items: [
      "Git",
      "Docker",
      "Cloudflare Pages",
      "Vercel",
      { es: "Cron jobs / ETL", en: "Cron jobs / ETL" },
      "Power BI Embedded",
      { es: "Desarrollo asistido por IA", en: "AI-assisted development" },
    ],
  },
];


export const languages = [
  { name: { es: "Español", en: "Spanish" }, level: { es: "Nativo", en: "Native" } },
  { name: { es: "Inglés", en: "English" }, level: { es: "Intermedio (B1+)", en: "Intermediate (B1+)" } },
];

export const softSkills = {
  es: ["Resolución de problemas", "Liderazgo de equipos", "Comunicación con clientes", "Gestión del tiempo", "Aprendizaje rápido"],
  en: ["Problem solving", "Team leadership", "Client communication", "Time management", "Fast learner"],
};
