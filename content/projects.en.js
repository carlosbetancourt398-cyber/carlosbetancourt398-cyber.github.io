/* =====================================================================
   PROJECTS — ENGLISH  (Spanish version: projects.es.js)
   Add a new project by copying one object below — and add the same
   project, translated, to projects.es.js.
   Images go in assets/img/proyecto-N/ ; documents in assets/docs/.
   The first project in the list is shown as the featured case study;
   any others are shown below it with the same layout.
   Leave a field out (or empty) and its block simply won't appear.
   ===================================================================== */
window.CONTENT = window.CONTENT || {};
window.CONTENT.en = window.CONTENT.en || {};
window.CONTENT.en.projects = [
  {
    id: "novahogar",
    title: "NovaHogar: Sales & Profitability Dashboard",
    summary: "An end-to-end Power BI solution for a fictional home-appliance manufacturer and distributor — from cleaning the data to finding where the business makes and loses money.",
    fictionalNote: "Fictional company · synthetic data",
    sector: "Home appliances · Manufacturing & distribution",
    tools: ["Power BI", "Power Query", "DAX", "Excel"],
    period: "2023 – 2024 data · built Jun 2025",
    role: "Built the Power BI solution end to end",

    context: "NovaHogar Electrodomésticos, S.A. is a fictional mid-sized company that assembles and sells refrigerators, washing machines, TVs, kitchen appliances and air conditioners through physical stores, authorized distributors and online sales. Its challenges: uneven demand across the year, limited visibility of inventory, and no clear view of which product lines are actually profitable.",
    question: "Which products, channels, cities and salespeople really drive NovaHogar's revenue and profit — and where is the company losing money?",

    data: {
      source: "Synthetic dataset generated with AI (ChatGPT) following a predefined star-schema design, with unique IDs and valid foreign keys, exported to Excel.",
      period: "January 2023 – December 2024",
      size: "1 sales fact table + 5 dimensions (customers, products, employees, branches, inventory) + a calendar table · 35 customers",
      currency: "Nicaraguan córdobas (C$), as shown in the dashboard"
    },

    process: [
      {
        name: "Cleaning",
        tool: "Power Query",
        items: [
          "Removed “$” symbols from numeric fields (extract after delimiter)",
          "Converted numbers stored as text to decimal type",
          "Added prefixes to IDs so keys are distinct across tables",
          "Set ID columns to text type for consistent relationships"
        ]
      },
      {
        name: "Modeling",
        tool: "Star schema",
        items: [
          "Sales fact table: date, customer, product, seller, branch, channel, quantity, unit price, discount, total",
          "Related to Customers, Products, Employees, Branches and Inventory through foreign keys",
          "Calendar table with a Year › Quarter › Month hierarchy for time filters",
          "Calculated column: Total_Venta = (quantity × unit price) − discount"
        ]
      },
      {
        name: "Measures",
        tool: "DAX",
        code: [
          "Ingreso Total Bruto =\n    SUM ( Tabla_Ventas[total_venta] )",
          "Utilidad_Neta =\n    [Ingreso Total Bruto] - [Total_Costo]",
          "%_Margen_Neto =\n    DIVIDE ( [Utilidad_Neta], [Ingreso Total Bruto], 0 )",
          "Ticket_Promedio =\n    DIVIDE ( [Ingreso Total Bruto], COUNT ( Tabla_Ventas[id_venta] ), 0 )",
          "Empleado con mejor desempeño =\n    TOPN ( 1,\n        VALUES ( Tabla_Empleados[nombre_empleado] ),\n        CALCULATE ( SUM ( Tabla_Ventas[total_venta] ) ) )"
        ]
      }
    ],

    gallery: [
      { src: "assets/img/proyecto-1/01-sales-overview.jpg", thumb: "assets/img/proyecto-1/01-sales-overview-thumb.jpg", w: 1800, h: 945,
        title: "Sales overview", caption: "Revenue, net profit and margin KPIs; 2024 vs 2023 monthly trend; revenue by channel and city; profitability by category and product." },
      { src: "assets/img/proyecto-1/02-products-customers.jpg", thumb: "assets/img/proyecto-1/02-products-customers-thumb.jpg", w: 1800, h: 945,
        title: "Products & customers", caption: "Top products, revenue by category and customer segment, and a customer table with average ticket." },
      { src: "assets/img/proyecto-1/03-city-performance.jpg", thumb: "assets/img/proyecto-1/03-city-performance-thumb.jpg", w: 1800, h: 945,
        title: "Performance by city", caption: "Map of revenue by location, with the top city and best-performing branch." },
      { src: "assets/img/proyecto-1/04-sales-team.jpg", thumb: "assets/img/proyecto-1/04-sales-team-thumb.jpg", w: 1800, h: 945,
        title: "Sales team", caption: "Sales vs. monthly target per employee, top branches and team detail." }
    ],

    snapshot: [
      { value: "C$114,909", label: "Gross revenue" },
      { value: "C$41,028", label: "Net profit" },
      { value: "42K · 40K · 33K", label: "In-store · Distributor · Online (C$)" },
      { value: "4 pages", label: "Interactive dashboard" }
    ],

    findings: [
      { figure: "35.7%", label: "Net margin",
        text: "C$41,028 of net profit on C$114,909 of gross revenue. Healthy overall — but very uneven across products." },
      { figure: "−46.1%", label: "Air-conditioning margin",
        text: "The category brought in C$14,291 yet lost C$6,588. Three of its four models sell below cost; the worst reaches −82.6%." },
      { figure: "C$30K+", label: "Televisions lead revenue",
        text: "TVs are the #1 category and the Smart TV 43″ is the top product by revenue. Irons and air fryers barely move, so revenue depends on a few items." },
      { figure: "Tipitapa", label: "#1 branch city",
        text: "Tipitapa, Juigalpa and Masaya lead revenue, while Managua — the capital — sits outside the top 10. Demand is more decentralized than expected." },
      { figure: "Aug → Sep", label: "Seasonal spike, then a drop",
        text: "2023 revenue peaked sharply in August and fell abruptly in September: the peaks don't hold." }
    ],

    recommendations: [
      { title: "Fix the loss-making lines", text: "Review prices, acquisition costs and discounts for air-conditioning models with negative margins." },
      { title: "Clear slow movers with cross-selling", text: "Pause new purchase orders for air fryers and irons and bundle them with the Smart TV 43″ to free warehouse space and recover cash." },
      { title: "Plan for September", text: "Run a promotional plan after the August peak — temporary discounts, financing, volume deals, loyalty — to stabilize monthly revenue." },
      { title: "Reduce dependence on one seller", text: "Document the top seller's practices in a sales playbook and use it to train the team and close the performance gap." },
      { title: "Grow where demand already is", text: "Strengthen presence in the high-performing cities outside traditional markets, and protect the Mid and Corporate segments that bring most revenue while developing the others." }
    ],

    links: {
      pdf: "assets/docs/novahogar-bi-report.pdf",
      pbix: "assets/docs/novahogar-dashboard.pbix",
      // Paste the "Publish to web" link from Power BI here to show the live
      // interactive report (see README, section 5). Leave empty to hide it.
      embed: ""
    },

    teamNote: "Academic project for the Business Intelligence course at Universidad Americana (UAM), delivered in June 2025 by a team of six. I built the Power BI solution end to end — data cleaning, data model, DAX measures and dashboard design — and led most of the analysis."
  }

  // ,{ id: "next-project", title: "…", … }   ← add your next project here
];
