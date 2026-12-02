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
    es: "Hoy en Deheza S.A. · red de estaciones Shell",
    en: "Currently at Deheza S.A. · Shell station network",
  },
  headline: {
    es: "Me siento con el área, entiendo el proceso real y construyo la solución completa.",
    en: "I sit down with the team, understand the real process and build the whole solution.",
  },
  summary: {
    es: "Soy el único desarrollador de la intranet corporativa de Deheza S.A., red de 39 estaciones de servicio Shell, que usan ~1.150 personas. Relevo procesos con las áreas, los documento y valido, y construyo la solución de punta a punta con React, PHP y MySQL. En paralelo llevo EntreVetas, mi emprendimiento de muebles, y estudio la Licenciatura en Desarrollo de Software en la UNSAM.",
    en: "I'm the only developer of the corporate intranet at Deheza S.A., a network of 39 Shell service stations, used by ~1,150 people. I gather requirements with each team, document and validate them, and build the solution end to end with React, PHP and MySQL. On the side I run EntreVetas, my furniture business, and study a Software Development degree at UNSAM.",
  },
  pitch: {
    es: "Antes de programar lideré equipos en comercio y gastronomía. Eso me dejó algo que no se aprende en un tutorial: pensar el software como una herramienta para el negocio, hablar con usuarios reales y entregar bajo presión.",
    en: "Before coding I led teams in retail and hospitality. That taught me something no tutorial does: treating software as a tool for the business, talking to real users and shipping under pressure.",
  },
};

export const stats = [
  { value: "1.150", label: { es: "Usuarios en la intranet que desarrollo", en: "Users on the intranet I build" } },
  { value: "500", label: { es: "Casos que pasaron de mail y Excel a un circuito", en: "Cases moved from email & Excel to a workflow" } },
  { value: "7", label: { es: "Áreas con las que relevé procesos", en: "Teams I gathered requirements with" } },
  { value: "140", label: { es: "Migraciones de base versionadas", en: "Versioned database migrations" } },
];

export const experience = [
  {
    id: "deheza",
    role: { es: "Analista Funcional y Desarrollador Full Stack", en: "Functional Analyst & Full Stack Developer" },
    company: { es: "Deheza S.A. · red de 39 estaciones de servicio Shell", en: "Deheza S.A. · network of 39 Shell service stations" },
    caseStudy: "/casos/reclamos",
    start: { es: "Jun 2026", en: "Jun 2026" },
    end: { es: "Presente", en: "Present" },
    current: true,
    accent: "bg-yellow",
    intro: {
      es: "Único desarrollador de la intranet corporativa (~1.150 usuarios). Tomé una migración a React a medio hacer y sin documentación, la terminé y desde entonces relevo, diseño y construyo los módulos nuevos de punta a punta.",
      en: "Sole developer of the corporate intranet (~1,150 users). I took over a half-finished, undocumented React migration, finished it, and since then I gather requirements for, design and build every new module end to end.",
    },
    bullets: {
      es: [
        "Relevé procesos con 7 áreas (Legales, RR.HH., Medicina Laboral, Operaciones, Contabilidad, Finanzas y SSMA) y presenté los documentos de relevamiento y diseño en reuniones de validación antes de implementar.",
        "Digitalicé la gestión de contaminaciones de combustible (~500 casos, 39 estaciones), que se hacía por mail y Excel: hoy es un circuito en producción con aprobaciones, pagos, datos bancarios cifrados, auditoría y datos para Power BI.",
        "Automaticé la sincronización de la nómina con las cuentas de usuario y dejé 1.150 cuentas activas sincronizadas en producción.",
        "Reemplacé una PowerApp de auditorías de tienda por un módulo propio integrado a la intranet, con acceso restringido para un proveedor externo.",
        "Bajé un reporte de personal de ~40 segundos a instantáneo con índices y la reescritura de consultas SQL.",
        "Hice una auditoría de seguridad con 40 hallazgos y contuve los críticos en producción: credenciales fuera del código, scripts expuestos eliminados y login endurecido.",
        "Ordené la entrega en DEV, STAGE y PROD con 140 migraciones versionadas, Docker, pruebas automatizadas y despliegue por rama.",
        "Planifiqué Ausentismos y Medicina Ocupacional en 12 entregas con criterios legales de confidencialidad de datos de salud (en pruebas).",
      ],
      en: [
        "Gathered requirements with 7 teams (Legal, HR, Occupational Health, Operations, Accounting, Finance and HSE) and presented requirement and design documents in validation meetings before building.",
        "Digitised fuel-contamination case management (~500 cases, 39 stations), previously handled by email and Excel: now a production workflow with approvals, payments, encrypted bank details, audit trail and Power BI data.",
        "Automated payroll-to-user-account sync, leaving 1,150 active accounts synced in production.",
        "Replaced a store-audit PowerApp with a module of our own inside the intranet, with restricted access for an external provider.",
        "Cut a staff report from ~40 seconds to instant with indexes and rewritten SQL queries.",
        "Ran a security audit with 40 findings and contained the critical ones in production: credentials out of the code, exposed scripts removed and a hardened login.",
        "Set up delivery across DEV, STAGE and PROD with 140 versioned migrations, Docker, automated tests and per-branch deploys.",
        "Planned Absences & Occupational Health in 12 deliveries with legal criteria for health-data confidentiality (in testing).",
      ],
    },
    // shorter list for the one-page CV
    cvBullets: [0, 1, 2, 3, 4, 5, 6],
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
