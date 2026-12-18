/* =====================================================================
   TEXTOS DEL SITIO — ESPAÑOL
   Mismas claves que site.en.js; solo cambian los textos.
   ===================================================================== */
window.CONTENT = window.CONTENT || {};
window.CONTENT.es = window.CONTENT.es || {};
window.CONTENT.es.site = {
  lang: "es",
  langName: "Español",

  meta: {
    title: "Carlos Alexis Betancourt Matamoros — Análisis financiero y Business Intelligence",
    description: "De las hojas de cálculo a la estrategia: análisis de datos y Business Intelligence para equipos de finanzas y negocios."
  },

  person: {
    name: "Carlos Alexis Betancourt Matamoros",
    initials: "CB",
    focus: ["Análisis financiero", "Business Intelligence", "Análisis de negocios"],
    location: "Nicaragua · Disponible para trabajo remoto",
    email: "carlosbetancourt398@gmail.com",
    linkedin: "https://www.linkedin.com/in/carlos-betancourt-97532b222",
    cv: "assets/cv/Carlos-Betancourt-CV.pdf"
  },

  ui: {
    navLabel: "Principal",
    home: "Inicio",
    langLabel: "Idioma",
    menu: "Menú",
    skipLink: "Saltar al contenido",
    enlarge: "ampliar"
  },

  nav: [
    { label: "Proyectos", href: "#work" },
    { label: "Proceso", href: "#process" },
    { label: "Habilidades", href: "#skills" },
    { label: "Sobre mí", href: "#about" },
    { label: "Contacto", href: "#contact" }
  ],

  hero: {
    eyebrow: "Portafolio · Datos y BI",
    headline: "De las hojas de cálculo a la estrategia.",
    sub: "Análisis de datos e Inteligencia de Negocios para equipos de finanzas y negocios: datos limpios, dashboards claros y recomendaciones que un gerente puede poner en práctica.",
    ctaProjects: "Ver proyectos",
    ctaCv: "Descargar CV",
    ctaLinkedin: "LinkedIn"
  },

  work: {
    index: "01",
    label: "Caso de estudio destacado",
    labels: {
      sector: "Sector",
      tools: "Herramientas",
      period: "Periodo",
      role: "Mi rol",
      question: "La pregunta de negocio",
      context: "Contexto",
      dataSource: "Fuente",
      dataPeriod: "Periodo",
      dataSize: "Tamaño",
      dataCurrency: "Moneda",
      process: "Cómo se construyó — datos y proceso",
      gallery: "El dashboard",
      galleryHint: "Haz clic en una página para ampliarla",
      snapshot: "Resumen",
      findings: "Hallazgos clave",
      recommendations: "Recomendaciones",
      viewPdf: "Ver análisis completo (PDF)",
      downloadPbix: "Descargar archivo Power BI (.pbix)",
      liveReport: "Reporte interactivo",
      teamNote: "Sobre este proyecto"
    }
  },

  process: {
    index: "02",
    label: "Cómo trabajo",
    title: "Un camino simple y repetible, de la pregunta a la decisión.",
    exampleLabel: "Ej.",
    steps: [
      { name: "Pregunta", text: "Parto de la decisión que el negocio necesita tomar y la convierto en preguntas que los datos pueden responder.", example: "¿Qué productos, canales, ciudades y vendedores generan utilidad?" },
      { name: "Datos", text: "Busco las fuentes correctas y las limpio y estandarizo para que cada cifra sea confiable.", example: "Power Query: símbolos de moneda, números guardados como texto y formatos de llaves." },
      { name: "Modelo", text: "Relaciono las tablas en una estructura clara y defino las medidas que responden cada pregunta.", example: "Modelo estrella + medidas DAX de margen, ticket y rankings." },
      { name: "Visualización", text: "Diseño dashboards que muestran la respuesta primero, con filtros para quien quiera profundizar.", example: "4 páginas interactivas filtrables por periodo, canal, categoría y ciudad." },
      { name: "Recomendación", text: "Traduzco los patrones en acciones concretas y priorizadas: la parte que realmente mueve al negocio.", example: "Revisar precios de líneas con margen negativo, combinar productos de baja rotación y planificar septiembre." }
    ]
  },

  skills: {
    index: "03",
    label: "Herramientas y habilidades",
    title: "Con qué trabajo.",
    scaleLabel: "de 5",
    groups: [
      { name: "Herramientas principales", items: [
        { name: "Microsoft Excel", level: "Intermedio–avanzado", score: 4 },
        { name: "Power BI", level: "Intermedio", score: 3 }
      ] },
      { name: "Aplicado en mis proyectos", tags: ["Power Query (limpieza de datos)", "Medidas DAX", "Modelado de datos (esquema estrella)", "Diseño de KPIs", "Diseño de dashboards", "Análisis de rentabilidad"] },
      { name: "Organización", tags: ["Notion", "Trello"] },
      { name: "Idiomas", items: [
        { name: "Español", level: "Nativo", score: 5 },
        { name: "Inglés", level: "Avanzado (Versant)", score: 4 }
      ] }
    ]
  },

  about: {
    index: "04",
    label: "Sobre mí",
    title: "Mentalidad financiera, enfoque en datos.",
    paragraphs: [
      "Soy estudiante de Administración de Empresas en la Universidad Americana (UAM) en Nicaragua, con egreso previsto en noviembre de 2027, y también estudio Marketing y Publicidad. Me interesa el punto donde las finanzas se encuentran con los datos: entender no solo cuánto vende un negocio, sino dónde realmente gana — o pierde — dinero.",
      "Uso Excel y Power BI para convertir registros en bruto en dashboards y recomendaciones que un gerente puede poner en práctica, y busco oportunidades en análisis financiero, BI y análisis de negocios, en Nicaragua o con equipos internacionales remotos."
    ],
    facts: [
      { label: "Formación", value: "Lic. en Administración de Empresas — UAM, egreso previsto nov 2027", extra: "También estudio Marketing y Publicidad — UAM" },
      { label: "Experiencia", value: "Pasante de Análisis Contable", extra: "Contraloría General de la República · mar–jun 2025" },
      { label: "Idiomas", value: "Español (nativo) · Inglés (avanzado, Versant)" }
    ]
  },

  contact: {
    index: "05",
    label: "Contacto",
    title: "Hablemos de datos.",
    text: "Abierto a pasantías y puestos en análisis financiero, BI y análisis de negocios. La forma más rápida de contactarme es por correo o LinkedIn.",
    emailLabel: "Correo",
    linkedinLabel: "LinkedIn",
    copy: "Copiar correo",
    copied: "Copiado"
  },

  footer: {
    note: "Sitio estático diseñado y desarrollado a medida. Los dashboards usan datos de una empresa ficticia.",
    top: "Volver arriba"
  },

  lightbox: {
    label: "Visor de imágenes",
    close: "Cerrar",
    prev: "Imagen anterior",
    next: "Imagen siguiente",
    of: "de"
  }
};
