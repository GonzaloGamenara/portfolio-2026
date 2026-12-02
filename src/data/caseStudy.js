// Case study of professional work. Middle ground: names the domain and the module so it
// reads as real, but no amounts, case counts, people, security mechanisms or screenshots.

export const caseStudy = {
  slug: "contaminaciones",
  eyebrow: { es: "Caso de estudio · Trabajo profesional", en: "Case study · Professional work" },
  title: {
    es: "Contaminaciones: de mails y Excel a un circuito con trazabilidad",
    en: "Contamination claims: from email and Excel to a traceable workflow",
  },
  lead: {
    es: "Cómo digitalicé la gestión de reclamos por contaminación de combustible en una red de estaciones de servicio, como analista funcional y desarrollador de la intranet.",
    en: "How I digitised fuel-contamination claims across a network of service stations, as functional analyst and developer of the intranet.",
  },
  note: {
    es: "Sin capturas, código, nombres ni montos: el sistema es interno. Los esquemas son propios y simplificados.",
    en: "No screenshots, code, names or amounts: the system is internal. Diagrams are my own, simplified.",
  },
  facts: [
    { value: { es: "Análisis + desarrollo", en: "Analysis + build" }, label: { es: "mi rol", en: "my role" } },
    { value: "React · PHP · MySQL", label: { es: "stack", en: "stack" } },
    { value: { es: "Varias áreas", en: "Several teams" }, label: { es: "involucradas", en: "involved" } },
    { value: { es: "En producción", en: "In production" }, label: { es: "estado", en: "status" } },
  ],
  sections: [
    {
      id: "problema",
      title: { es: "El problema", en: "The problem" },
      body: {
        es: [
          "Cuando un cliente tiene un problema por combustible contaminado en una estación, el reclamo pasa por muchas manos: la carga del caso, el arreglo del vehículo, los gastos, las aprobaciones, el pago y una carta de resarcimiento.",
          "Todo eso se manejaba por mail y con Excels sueltos. Era difícil saber en qué estado estaba cada caso, quién había aprobado qué y si los datos eran confiables.",
        ],
        en: [
          "When a customer has a problem caused by contaminated fuel at a station, the claim goes through many hands: logging the case, the vehicle repair, expenses, approvals, payment and a compensation letter.",
          "All of it lived in email threads and loose spreadsheets. It was hard to know each case's status, who had approved what, and whether the data could be trusted.",
        ],
      },
    },
    {
      id: "analisis",
      title: { es: "El análisis", en: "The analysis" },
      body: {
        es: [
          "Relevé el proceso con Operaciones, Contabilidad, Legales, Finanzas, gerentes de zona y jefes de estación, y lo puse por escrito en un documento de relevamiento y diseño que presenté y validé antes de programar.",
          "Acordamos un alcance inicial y diseñé los permisos por perfil: quién puede ver, cargar, aprobar y pagar cada caso, según su estación o su zona.",
        ],
        en: [
          "I mapped the process with Operations, Accounting, Legal, Finance, area managers and station managers, and wrote it up as a requirements and design document that I presented and validated before coding.",
          "We agreed on a first scope and I designed permissions by profile: who can view, create, approve and pay each case, depending on their station or area.",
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
          "Alta guiada del reclamo, con documentos y fotos adjuntos.",
          "Circuito de aprobaciones según el caso, con bandejas de trabajo por rol.",
          "Bandeja de pagos y carta de resarcimiento lista para imprimir.",
          "Historial de cada caso: quién hizo qué y cuándo.",
          "Avisos por mail en cada cambio de etapa y cierre automático.",
          "Datos listos para Power BI y migración de los casos abiertos del sistema anterior.",
        ],
        en: [
          "Guided claim entry with attached documents and photos.",
          "An approval workflow per case, with role-based work queues.",
          "A payment queue and a print-ready compensation letter.",
          "A history for each case: who did what and when.",
          "Email notifications at each stage change and automatic closing.",
          "Data ready for Power BI, and migration of open cases from the old system.",
        ],
      },
    },
    {
      id: "resultado",
      title: { es: "El resultado", en: "The outcome" },
      body: {
        es: [
          "El proceso pasó de mails y Excel a un circuito único, con trazabilidad y permisos por rol, conectado a Power BI. Está en producción, y después del lanzamiento seguí relevando y entregando las mejoras que pidieron las áreas.",
        ],
        en: [
          "The process went from email and Excel to a single workflow with traceability and role-based permissions, connected to Power BI. It is in production, and after launch I kept gathering and shipping the improvements the teams asked for.",
        ],
      },
    },
  ],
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
    { es: "Alta del reclamo", en: "Claim logged" },
    { es: "Aprobación", en: "Approval" },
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
    { name: "React", where: { es: "Interfaz de la intranet", en: "Intranet UI" } },
    { name: "PHP", where: { es: "API propia", en: "Own API" } },
    { name: "MySQL", where: { es: "Datos y reglas de negocio", en: "Data and business rules" } },
    { name: "Power BI", where: { es: "Tableros del equipo de BI", en: "BI team dashboards" } },
  ],
  more: {
    title: { es: "Otros módulos en los que trabajé", en: "Other modules I worked on" },
    items: [
      { title: { es: "Auditorías de tienda", en: "Store audits" }, text: { es: "Reemplazo de una herramienta low-code por un módulo propio.", en: "Replaced a low-code tool with our own module." }, status: "prod" },
      { title: { es: "Capacitaciones", en: "Training" }, text: { es: "Migración a React e integración de cursos e-learning.", en: "Migration to React and e-learning integration." }, status: "prod" },
      { title: { es: "Gestión de accesos", en: "Access management" }, text: { es: "Permisos por rol administrables desde un panel.", en: "Role-based permissions managed from a panel." }, status: "prod" },
      { title: { es: "Portal de reportes", en: "Reports portal" }, text: { es: "Reportes de Power BI organizados y asignados desde la intranet.", en: "Power BI reports organised and assigned from the intranet." }, status: "prod" },
      { title: { es: "Ausentismos", en: "Absences" }, text: { es: "Relevamiento con varias áreas y plan de entregas incrementales.", en: "Requirements with several teams and an incremental delivery plan." }, status: "stage" },
      { title: { es: "Curso virtual", en: "Online course" }, text: { es: "Video y examen propios, con corrección en el servidor.", en: "Own video and exam, graded on the server." }, status: "stage" },
    ],
  },
  ai: {
    es: "Trabajo con desarrollo asistido por IA, con revisión propia de cada cambio.",
    en: "I use AI-assisted development, reviewing every change myself.",
  },
};
