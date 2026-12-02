// Case study of the professional work at Deheza S.A. Written without code, screenshots,
// names, amounts or internal URLs (confidentiality). Numbers are the ones cleared for use.

export const caseStudy = {
  slug: "reclamos",
  eyebrow: { es: "Caso de estudio · Trabajo profesional", en: "Case study · Professional work" },
  title: {
    es: "De mails y Excel a un circuito auditable",
    en: "From email and Excel to an auditable workflow",
  },
  lead: {
    es: "Cómo digitalicé la gestión de reclamos por contaminación de combustible en una red de 39 estaciones de servicio, como analista funcional y único desarrollador de la intranet de Deheza S.A.",
    en: "How I digitised fuel-contamination claims across a network of 39 service stations, as functional analyst and sole developer of the Deheza S.A. intranet.",
  },
  note: {
    es: "Sin capturas ni código: el sistema es interno. Los diagramas son propios y simplificados.",
    en: "No screenshots or code: the system is internal. Diagrams are my own, simplified.",
  },
  facts: [
    { value: "~500", label: { es: "casos (2025–2026)", en: "cases (2025–2026)" } },
    { value: "39", label: { es: "estaciones", en: "stations" } },
    { value: "7", label: { es: "áreas involucradas", en: "teams involved" } },
    { value: { es: "Producción", en: "Production" }, label: { es: "estado actual", en: "current status" } },
  ],
  sections: [
    {
      id: "problema",
      title: { es: "El problema", en: "The problem" },
      body: {
        es: [
          "Cuando un cliente sufre una contaminación de combustible en una estación, el caso pasa por muchas manos: el reclamo, el arreglo del vehículo, los gastos, las aprobaciones, el pago y una carta de resarcimiento.",
          "Todo eso se manejaba por mail y con Excels sueltos. No había trazabilidad, no se podía auditar quién aprobó qué y nadie confiaba del todo en los datos. Son entre 15 y 35 casos por mes.",
        ],
        en: [
          "When a customer suffers fuel contamination at a station, the case goes through many hands: the claim, the vehicle repair, expenses, approvals, payment and a compensation letter.",
          "All of it lived in email threads and loose spreadsheets. There was no traceability, no way to audit who approved what, and little trust in the data. That's 15 to 35 cases a month.",
        ],
      },
    },
    {
      id: "analisis",
      title: { es: "El análisis", en: "The analysis" },
      body: {
        es: [
          "Relevé el proceso real con Operaciones, Contabilidad, Legales, Finanzas, RR.HH., Gerentes de Zona y Jefes de Estación, y lo puse por escrito en un documento de relevamiento y diseño que presenté y validé con cada área antes de programar.",
          "Acordé el recorte de alcance con Contabilidad y Legales, y diseñé los accesos por arquetipos de usuario: quién ve, carga, aprueba y paga cada caso, según su zona y su estación.",
          "Después de la salida a producción, relevé, prioricé y entregué un segundo paquete de mejoras pedidas por las áreas.",
        ],
        en: [
          "I mapped the real process with Operations, Accounting, Legal, Finance, HR, Area Managers and Station Managers, and wrote it up as a requirements and design document that I presented and validated with each team before coding.",
          "I agreed the scope cut with Accounting and Legal, and designed access by user archetype: who can see, create, approve and pay each case, depending on their area and station.",
          "After go-live, I gathered, prioritised and shipped a second batch of improvements requested by the teams.",
        ],
      },
    },
    {
      id: "solucion",
      title: { es: "La solución", en: "The solution" },
      body: {
        es: [
          "Construí el circuito completo, del modelo de datos a la pantalla, con React en el front, una API propia en PHP y MariaDB:",
        ],
        en: ["I built the whole workflow, from the data model to the UI, with React on the front end, our own PHP API and MariaDB:"],
      },
      list: {
        es: [
          "Alta guiada del caso con adjuntos organizados por tipo (incluidas fotos del celular).",
          "Aprobación por votos con umbral según el monto, con reemplazos cuando alguien no está.",
          "Bandejas de aprobaciones y de pagos, y una vista para Finanzas.",
          "Carta de resarcimiento lista para imprimir.",
          "Datos bancarios cifrados y borrado automático cuando ya no hacen falta.",
          "Auditoría de exportaciones (quién, desde dónde y con qué rol), avisos por mail y cierre automático.",
          "Datos para Power BI y migración de los casos abiertos del sistema anterior, con pruebas automatizadas del circuito.",
        ],
        en: [
          "Guided case creation with attachments organised by type (including phone photos).",
          "Vote-based approval with an amount threshold, plus stand-ins when someone is away.",
          "Approval and payment queues, and a view for Finance.",
          "A print-ready compensation letter.",
          "Encrypted bank details, automatically purged when no longer needed.",
          "Export audit trail (who, from where and with which role), email notifications and automatic closing.",
          "A Power BI data feed and migration of open cases from the old system, with automated tests of the workflow.",
        ],
      },
    },
    {
      id: "resultado",
      title: { es: "El resultado", en: "The outcome" },
      body: {
        es: [
          "El proceso pasó de mails y Excel a un circuito único, auditable y con permisos por rol, conectado a Power BI. Hoy está en producción y las mejoras del segundo paquete ya están entregadas.",
        ],
        en: [
          "The process went from email and Excel to a single, auditable workflow with role-based permissions, connected to Power BI. It is in production today, and the second batch of improvements has shipped.",
        ],
      },
    },
  ],
  // the process I follow for every module
  method: [
    { es: "Relevamiento", en: "Discovery" },
    { es: "Documento de diseño", en: "Design doc" },
    { es: "Presentación al área", en: "Review with the team" },
    { es: "Implementación", en: "Build" },
    { es: "Pruebas", en: "Testing" },
    { es: "Producción", en: "Release" },
    { es: "Seguimiento", en: "Follow-up" },
  ],
  flow: [
    { es: "Alta del caso", en: "Case created" },
    { es: "Aprobación por votos", en: "Vote-based approval" },
    { es: "Pago", en: "Payment" },
    { es: "Carta de resarcimiento", en: "Compensation letter" },
    { es: "Cierre", en: "Closed" },
  ],
  permissions: {
    actions: [
      { es: "Ver", en: "View" },
      { es: "Cargar", en: "Create" },
      { es: "Aprobar", en: "Approve" },
      { es: "Pagar", en: "Pay" },
    ],
    scopes: [
      { es: "Su estación", en: "Own station" },
      { es: "Su zona", en: "Own area" },
      { es: "Toda la red", en: "Whole network" },
    ],
  },
  stack: [
    { name: "React", where: { es: "Front, en Cloudflare Pages", en: "Front end, on Cloudflare Pages" } },
    { name: "PHP 8", where: { es: "API propia, sin framework", en: "Own API, no framework" } },
    { name: "MariaDB", where: { es: "Modelo de datos y vistas para BI", en: "Data model and BI views" } },
    { name: "Power BI", where: { es: "Tableros del equipo de BI", en: "BI team dashboards" } },
  ],
  // the rest of the work, with honest status
  more: {
    title: { es: "Otros módulos que construí", en: "Other modules I built" },
    items: [
      {
        title: { es: "Sincronización de nómina", en: "Payroll sync" },
        text: { es: "Nómina sincronizada con las cuentas de la intranet: 1.150 cuentas activas.", en: "Payroll synced with intranet accounts: 1,150 active accounts." },
        status: "prod",
      },
      {
        title: { es: "Auditorías de tienda", en: "Store audits" },
        text: { es: "Reemplazo de una PowerApp por un módulo propio, con acceso para un proveedor externo.", en: "Replaced a PowerApp with our own module, with access for an external provider." },
        status: "prod",
      },
      {
        title: { es: "Seguridad", en: "Security" },
        text: { es: "Auditoría con 40 hallazgos; críticos contenidos en producción.", en: "Audit with 40 findings; critical ones contained in production." },
        status: "prod",
      },
      {
        title: { es: "Rendimiento", en: "Performance" },
        text: { es: "Reporte de personal de ~40 s a instantáneo (índices y SQL).", en: "Staff report from ~40 s to instant (indexes and SQL)." },
        status: "prod",
      },
      {
        title: { es: "Ausentismos y Medicina Ocupacional", en: "Absences & Occupational Health" },
        text: { es: "Plan de 12 entregas con confidencialidad de datos de salud.", en: "12-delivery plan with health-data confidentiality." },
        status: "stage",
      },
      {
        title: { es: "Motor de capacitaciones", en: "Training engine" },
        text: { es: "Asignación de cursos por rol y estación, y curso virtual con examen corregido en el servidor.", en: "Course assignment by role and station, plus an online course with server-side grading." },
        status: "stage",
      },
    ],
  },
  ai: {
    es: "Trabajo con desarrollo asistido por IA, con revisión propia de cada cambio contra las reglas de negocio.",
    en: "I use AI-assisted development, reviewing every change myself against the business rules.",
  },
};
