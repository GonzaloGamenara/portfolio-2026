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
    es: "Transformo procesos que viven en mails y planillas en sistemas web que usa toda una empresa. Hoy lo hago en Deheza S.A., una red de estaciones de servicio Shell, donde estoy a cargo del desarrollo de su plataforma de gestión interna: relevo con cada área, documento y construyo la solución completa con React, PHP y MySQL. Estudio la Licenciatura en Desarrollo de Software en la UNSAM.",
    en: "I turn processes that live in emails and spreadsheets into web systems a whole company uses. Today I do it at Deheza S.A., a network of Shell service stations, where I'm in charge of developing its internal management platform: I work with each team, document the process and build the whole solution with React, PHP and MySQL. I study a Software Development degree at UNSAM.",
  },
  // shorter version for the one-page CV header
  cvSummary: {
    es: "Analista funcional y desarrollador full stack. En Deheza S.A. (red de estaciones de servicio Shell) estoy a cargo del desarrollo de la plataforma de gestión interna que usa toda la empresa: del relevamiento con las áreas a la solución en producción.",
    en: "Functional analyst and full stack developer. At Deheza S.A. (a network of Shell service stations) I'm in charge of developing the internal management platform the whole company uses: from discovery with each team to the solution in production.",
  },
  pitch: {
    es: "Antes de programar lideré equipos en comercio y gastronomía. Eso me dejó algo que no se aprende en un tutorial: pensar el software como una herramienta para el negocio, hablar con usuarios reales y entregar bajo presión.",
    en: "Before coding I led teams in retail and hospitality. That taught me something no tutorial does: treating software as a tool for the business, talking to real users and shipping under pressure.",
  },
};

// "What I bring": value cards on the home page (no figures about employers)
// "What I bring": value cards on the home page, each grounded in real work
export const stats = [
  {
    value: { es: "Relevo", en: "Discover" },
    label: { es: "Con Operaciones, RR.HH., Finanzas y Legales, entre otras áreas, antes de escribir una línea de código.", en: "With Operations, HR, Finance and Legal, among other teams, before writing any code." },
  },
  {
    value: { es: "Documento", en: "Document" },
    label: { es: "Relevamientos y diseños por escrito, que presento y valido con cada área.", en: "Written requirements and designs that I present and validate with each team." },
  },
  {
    value: { es: "Construyo", en: "Build" },
    label: { es: "Módulos completos como reclamos de clientes o capacitaciones, del modelo de datos a la pantalla.", en: "Full modules like customer claims or training, from data model to screen." },
  },
  {
    value: { es: "Entrego", en: "Ship" },
    label: { es: "En etapas, con entornos de prueba, migraciones versionadas y seguimiento.", en: "In stages, with test environments, versioned migrations and follow-up." },
  },
];

export const experience = [
  {
    id: "deheza",
    role: { es: "Analista Funcional y Desarrollador Full Stack", en: "Functional Analyst & Full Stack Developer" },
    company: { es: "Deheza S.A. · red de estaciones de servicio Shell", en: "Deheza S.A. · Shell service station network" },
    caseStudy: "/casos/contaminaciones",
    start: { es: "Jun 2026", en: "Jun 2026" },
    end: { es: "Presente", en: "Present" },
    current: true,
    accent: "bg-yellow",
    intro: {
      es: "A cargo del desarrollo de la plataforma web de gestión interna, usada por más de mil personas. Tomé una migración a React a medio hacer y casi sin documentación, la terminé y desde entonces relevo, diseño y construyo los módulos nuevos de punta a punta.",
      en: "In charge of developing the internal management web platform, used by more than a thousand people. I took over a half-finished, barely documented React migration, completed it, and since then I gather requirements for, design and build new modules end to end.",
    },
    bullets: {
      es: [
        "Relevé procesos con Operaciones, RR.HH., Finanzas, Legales, Contabilidad y Medicina Laboral; documenté los requerimientos y los validé con los usuarios en reuniones antes de implementar.",
        "Digitalicé la gestión de reclamos de clientes de toda la red, que se hacía por mail y planillas: hoy es un circuito en producción con etapas, aprobaciones por niveles, permisos por rol, trazabilidad completa y datos para Power BI.",
        "Automaticé la sincronización entre la nómina de empleados y las cuentas de usuario, con una herramienta de carga propia para RR.HH.",
        "Reemplacé una herramienta low-code de auditorías de tienda por un módulo propio integrado a la plataforma.",
        "Migré Capacitaciones a React, integré cursos e-learning (SCORM) y desarrollé un motor de asignación de cursos por rol.",
        "Hice una auditoría de seguridad de la aplicación y corregí las vulnerabilidades críticas en producción.",
        "Bajé un reporte de ~40 segundos a instantáneo con índices y la reescritura de consultas SQL.",
        "Integré servicios externos por API (analítica de video con IA y WhatsApp, entre otros) con procesos automáticos de carga de datos para reportes.",
        "Ordené la entrega en entornos de desarrollo, pruebas y producción, con migraciones versionadas, Docker y pruebas automatizadas.",
      ],
      en: [
        "Mapped processes with Operations, HR, Finance, Legal, Accounting and Occupational Health; documented the requirements and validated them with users in meetings before building.",
        "Digitised customer-claim management across the whole network, previously run by email and spreadsheets: now a production workflow with stages, tiered approvals, role-based permissions, full traceability and Power BI data.",
        "Automated the sync between the employee payroll and user accounts, with an in-house upload tool for HR.",
        "Replaced a low-code store-audit tool with our own module integrated into the platform.",
        "Migrated Training to React, integrated e-learning courses (SCORM) and built a role-based course-assignment engine.",
        "Ran a security audit of the application and fixed the critical vulnerabilities in production.",
        "Cut a report from ~40 seconds to instant with indexes and rewritten SQL queries.",
        "Integrated external services via API (AI video analytics and WhatsApp, among others) with automated data loads for reporting.",
        "Set up delivery across development, testing and production, with versioned migrations, Docker and automated tests.",
      ],
    },
    // PDF: claims, payroll, security, performance, integrations, environments
    cvBullets: [1, 2, 5, 6, 7, 8],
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
      es: "Empecé en 2023 por la Tecnicatura en Programación Informática y me pasé a la Licenciatura. 7 materias aprobadas, entre ellas Ingeniería de Requisitos, Ingeniería de Software, Base de Datos I y Programación I y II.",
      en: "I started in 2023 with the Programming Technician degree and moved to the B.Sc. 7 courses passed, including Requirements Engineering, Software Engineering, Databases I and Programming I & II.",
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
