// Anonymised case study of professional work. Deliberately generic: no company name,
// figures, internal procedures, security details, people or screenshots.

export const caseStudy = {
  slug: "digitalizacion",
  eyebrow: { es: "Caso de estudio · Trabajo profesional", en: "Case study · Professional work" },
  title: {
    es: "De mails y planillas a un circuito con trazabilidad",
    en: "From email and spreadsheets to a traceable workflow",
  },
  lead: {
    es: "Cómo encaro la digitalización de un proceso de negocio en el que intervienen varias áreas: del relevamiento a la puesta en producción.",
    en: "How I approach digitising a business process that involves several teams: from discovery to production.",
  },
  note: {
    es: "Caso anonimizado: sin nombres, cifras, capturas ni detalles internos. Los esquemas son propios y simplificados.",
    en: "Anonymised case: no names, figures, screenshots or internal details. Diagrams are my own, simplified.",
  },
  facts: [
    { value: { es: "Análisis + desarrollo", en: "Analysis + build" }, label: { es: "mi rol", en: "my role" } },
    { value: "React · PHP · SQL", label: { es: "stack", en: "stack" } },
    { value: { es: "Varias áreas", en: "Several teams" }, label: { es: "involucradas", en: "involved" } },
    { value: { es: "En uso", en: "Live" }, label: { es: "estado", en: "status" } },
  ],
  sections: [
    {
      id: "problema",
      title: { es: "El problema", en: "The problem" },
      body: {
        es: [
          "Un proceso que pasaba por varias áreas se gestionaba por mail y con planillas sueltas. Cada caso dependía de quién tenía el último archivo y era difícil saber en qué estado estaba o quién había hecho qué.",
        ],
        en: [
          "A process that went through several teams was run over email and loose spreadsheets. Each case depended on who had the latest file, and it was hard to know its status or who had done what.",
        ],
      },
    },
    {
      id: "analisis",
      title: { es: "El análisis", en: "The analysis" },
      body: {
        es: [
          "Relevé el proceso con cada área involucrada para entender cómo funcionaba en la práctica, no solo en el papel. Lo puse por escrito en un documento de relevamiento y diseño, y lo validé con los usuarios antes de programar.",
          "Acordamos un alcance inicial acotado y definimos los permisos por perfil: qué puede ver y hacer cada persona según su rol.",
        ],
        en: [
          "I mapped the process with every team involved to understand how it worked in practice, not just on paper. I wrote it up as a requirements and design document and validated it with users before coding.",
          "We agreed on a focused first scope and defined permissions by profile: what each person can see and do depending on their role.",
        ],
      },
    },
    {
      id: "solucion",
      title: { es: "La solución", en: "The solution" },
      body: {
        es: ["Construí el circuito completo, del modelo de datos a la pantalla:"],
        en: ["I built the whole workflow, from the data model to the UI:"],
      },
      list: {
        es: [
          "Carga guiada de cada caso, con sus documentos adjuntos.",
          "Etapas con responsables claros y bandejas de trabajo según el rol.",
          "Historial de cada caso: quién hizo qué y cuándo.",
          "Avisos automáticos en los cambios de etapa.",
          "Datos ordenados y listos para los reportes del área.",
        ],
        en: [
          "Guided case entry with its attached documents.",
          "Stages with clear owners and role-based work queues.",
          "A history for each case: who did what and when.",
          "Automatic notifications on stage changes.",
          "Clean data, ready for the team's reports.",
        ],
      },
    },
    {
      id: "resultado",
      title: { es: "El resultado", en: "The outcome" },
      body: {
        es: [
          "El proceso pasó a vivir en un solo lugar, con trazabilidad y permisos por rol. Después de la puesta en marcha seguí relevando y sumando las mejoras que pidieron los usuarios.",
        ],
        en: [
          "The process now lives in one place, with traceability and role-based permissions. After go-live I kept gathering and shipping the improvements users asked for.",
        ],
      },
    },
  ],
  method: [
    { es: "Relevamiento", en: "Discovery" },
    { es: "Documento de diseño", en: "Design doc" },
    { es: "Validación con el área", en: "Review with the team" },
    { es: "Implementación", en: "Build" },
    { es: "Pruebas", en: "Testing" },
    { es: "Puesta en marcha", en: "Release" },
    { es: "Seguimiento", en: "Follow-up" },
  ],
  flow: [
    { es: "Carga", en: "Entry" },
    { es: "Revisión", en: "Review" },
    { es: "Aprobación", en: "Approval" },
    { es: "Gestión", en: "Handling" },
    { es: "Cierre", en: "Closed" },
  ],
  permissions: {
    actions: [
      { es: "Ver", en: "View" },
      { es: "Cargar", en: "Create" },
      { es: "Aprobar", en: "Approve" },
      { es: "Gestionar", en: "Handle" },
    ],
    scopes: [
      { es: "Lo propio", en: "Own items" },
      { es: "Su sector", en: "Own team" },
      { es: "Todo", en: "Everything" },
    ],
  },
  stack: [
    { name: "React", where: { es: "Interfaz", en: "Interface" } },
    { name: "PHP", where: { es: "API", en: "API" } },
    { name: "SQL", where: { es: "Datos y reglas de negocio", en: "Data and business rules" } },
    { name: "Power BI", where: { es: "Reportes", en: "Reports" } },
  ],
  ai: {
    es: "Trabajo con desarrollo asistido por IA, con revisión propia de cada cambio.",
    en: "I use AI-assisted development, reviewing every change myself.",
  },
};
