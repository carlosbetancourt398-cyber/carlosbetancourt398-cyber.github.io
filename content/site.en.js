/* =====================================================================
   SITE TEXTS — ENGLISH
   Every visible text of the English version lives here.
   The Spanish version is in site.es.js (same keys, translated values).
   NOTE: the <title> and Open Graph tags in index.html are read by
   LinkedIn without running JavaScript, so they are edited by hand.
   ===================================================================== */
window.CONTENT = window.CONTENT || {};
window.CONTENT.en = window.CONTENT.en || {};
window.CONTENT.en.site = {
  lang: "en",
  langName: "English",

  meta: {
    title: "Carlos Alexis Betancourt Matamoros — Financial Analysis & Business Intelligence",
    description: "From spreadsheets to strategy: data analysis and Business Intelligence for finance and business teams."
  },

  person: {
    name: "Carlos Alexis Betancourt Matamoros",
    initials: "CB",
    focus: ["Financial Analysis", "Business Intelligence", "Business Analysis"],
    location: "Nicaragua · Open to remote roles",
    email: "carlosbetancourt398@gmail.com",
    linkedin: "https://www.linkedin.com/in/carlos-betancourt-97532b222",
    cv: "assets/cv/Carlos-Betancourt-CV.pdf"
  },

  ui: {
    navLabel: "Main",
    home: "Home",
    langLabel: "Language",
    menu: "Menu",
    skipLink: "Skip to content",
    enlarge: "enlarge"
  },

  nav: [
    { label: "Work", href: "#work" },
    { label: "Process", href: "#process" },
    { label: "Skills", href: "#skills" },
    { label: "About", href: "#about" },
    { label: "Contact", href: "#contact" }
  ],

  hero: {
    eyebrow: "Portfolio · Data & BI",
    headline: "From spreadsheets to strategy.",
    sub: "Data analysis and Business Intelligence for finance and business teams — clean data, clear dashboards, and recommendations a manager can act on.",
    ctaProjects: "View projects",
    ctaCv: "Download CV",
    ctaLinkedin: "LinkedIn"
  },

  work: {
    index: "01",
    label: "Featured case study",
    labels: {
      sector: "Sector",
      tools: "Tools",
      period: "Period",
      role: "My role",
      question: "The business question",
      context: "Context",
      dataSource: "Source",
      dataPeriod: "Period",
      dataSize: "Size",
      dataCurrency: "Currency",
      process: "How it was built — data & process",
      gallery: "The dashboard",
      galleryHint: "Click any page to enlarge",
      snapshot: "Snapshot",
      findings: "Key findings",
      recommendations: "Recommendations",
      viewPdf: "View full analysis (PDF)",
      downloadPbix: "Download Power BI file (.pbix)",
      liveReport: "Interactive report",
      teamNote: "About this project"
    }
  },

  process: {
    index: "02",
    label: "How I work",
    title: "A simple, repeatable path from question to decision.",
    exampleLabel: "e.g.",
    steps: [
      { name: "Question", text: "Start with the decision the business needs to make, and turn it into questions that data can answer.", example: "Which products, channels, cities and sellers drive profit?" },
      { name: "Data", text: "Find the right sources, then clean and standardize them so every number can be trusted.", example: "Power Query: fixed currency symbols, text-as-number fields and key formats." },
      { name: "Model", text: "Relate the tables in a clear structure and define the measures that answer each question.", example: "Star schema + DAX measures for margin, ticket and rankings." },
      { name: "Visualization", text: "Design dashboards that show the answer first, with filters for anyone who wants to dig deeper.", example: "4 interactive pages filtered by period, channel, category and city." },
      { name: "Recommendation", text: "Translate patterns into concrete, prioritized actions — the part that actually moves the business.", example: "Reprice negative-margin lines, bundle slow movers, plan for September." }
    ]
  },

  skills: {
    index: "03",
    label: "Tools & skills",
    title: "What I work with.",
    scaleLabel: "out of 5",
    groups: [
      { name: "Core tools", items: [
        { name: "Microsoft Excel", level: "Intermediate–Advanced", score: 4 },
        { name: "Power BI", level: "Intermediate", score: 3 }
      ] },
      { name: "Applied in my projects", tags: ["Power Query (data cleaning)", "DAX measures", "Star-schema data modeling", "KPI design", "Dashboard design", "Profitability analysis"] },
      { name: "Organization", tags: ["Notion", "Trello"] },
      { name: "Languages", items: [
        { name: "Spanish", level: "Native", score: 5 },
        { name: "English", level: "Advanced (Versant)", score: 4 }
      ] }
    ]
  },

  about: {
    index: "04",
    label: "About me",
    title: "Finance-minded, data-driven.",
    paragraphs: [
      "I'm a Business Administration student at Universidad Americana (UAM) in Nicaragua, graduating in November 2027, and I also study Marketing & Advertising. I'm drawn to the point where finance meets data: understanding not just how much a business sells, but where it actually makes — or loses — money.",
      "I use Excel and Power BI to turn raw records into dashboards and recommendations that a manager can act on, and I'm looking for opportunities in financial analysis, BI and business analysis, in Nicaragua or with remote international teams."
    ],
    facts: [
      { label: "Education", value: "B.A. Business Administration — UAM, expected Nov 2027", extra: "Also studying Marketing & Advertising — UAM" },
      { label: "Experience", value: "Accounting Analysis Intern", extra: "Contraloría General de la República (Comptroller General of Nicaragua) · Mar–Jun 2025" },
      { label: "Languages", value: "Spanish (native) · English (advanced, Versant)" }
    ]
  },

  contact: {
    index: "05",
    label: "Contact",
    title: "Let's talk data.",
    text: "Open to internships and roles in financial analysis, BI and business analysis. The fastest way to reach me is email or LinkedIn.",
    emailLabel: "Email",
    linkedinLabel: "LinkedIn",
    copy: "Copy email",
    copied: "Copied"
  },

  footer: {
    note: "Designed and built as a static site. Dashboards shown use fictional company data.",
    top: "Back to top"
  },

  lightbox: {
    label: "Image viewer",
    close: "Close",
    prev: "Previous image",
    next: "Next image",
    of: "of"
  }
};
