/* =====================================================================
   PROYECTOS — ESPAÑOL  (versión en inglés: projects.en.js)
   Para agregar un proyecto, copia un bloque { … } y agrega también
   su versión en inglés en projects.en.js.
   Si dejas un campo vacío, ese bloque no aparece.
   ===================================================================== */
window.CONTENT = window.CONTENT || {};
window.CONTENT.es = window.CONTENT.es || {};
window.CONTENT.es.projects = [
  {
    id: "novahogar",
    title: "NovaHogar: Dashboard de ventas y rentabilidad",
    summary: "Una solución completa en Power BI para un fabricante y distribuidor ficticio de electrodomésticos: desde la limpieza de los datos hasta descubrir dónde el negocio gana y dónde pierde dinero.",
    fictionalNote: "Empresa ficticia · datos sintéticos",
    sector: "Electrodomésticos · Manufactura y distribución",
    tools: ["Power BI", "Power Query", "DAX", "Excel"],
    period: "Datos 2023 – 2024 · elaborado jun 2025",
    role: "Construí la solución de Power BI de principio a fin",

    context: "NovaHogar Electrodomésticos, S.A. es una empresa mediana ficticia que ensambla y vende refrigeradoras, lavadoras, televisores, electrodomésticos de cocina y aires acondicionados a través de tiendas físicas, distribuidores autorizados y ventas en línea. Sus retos: demanda desigual durante el año, poca visibilidad del inventario y ninguna claridad sobre qué líneas de producto son realmente rentables.",
    question: "¿Qué productos, canales, ciudades y vendedores generan realmente los ingresos y la utilidad de NovaHogar, y dónde está perdiendo dinero la empresa?",

    data: {
      source: "Datos sintéticos generados con IA (ChatGPT) siguiendo un diseño de esquema estrella definido previamente, con IDs únicos y llaves foráneas válidas, exportados a Excel.",
      period: "Enero 2023 – diciembre 2024",
      size: "1 tabla de hechos de ventas + 5 dimensiones (clientes, productos, empleados, sucursales, inventario) + tabla calendario · 35 clientes",
      currency: "Córdobas nicaragüenses (C$), como se muestra en el dashboard"
    },

    process: [
      {
        name: "Limpieza",
        tool: "Power Query",
        items: [
          "Eliminé el símbolo “$” de los campos numéricos (extraer después del delimitador)",
          "Convertí números guardados como texto a tipo decimal",
          "Agregué prefijos a los IDs para que las llaves sean distintas entre tablas",
          "Cambié las columnas de ID a tipo texto para relaciones consistentes"
        ]
      },
      {
        name: "Modelado",
        tool: "Esquema estrella",
        items: [
          "Tabla de hechos de ventas: fecha, cliente, producto, vendedor, sucursal, canal, cantidad, precio unitario, descuento y total",
          "Relacionada con Clientes, Productos, Empleados, Sucursales e Inventario mediante llaves foráneas",
          "Tabla calendario con jerarquía Año › Trimestre › Mes para los filtros de tiempo",
          "Columna calculada: Total_Venta = (cantidad × precio unitario) − descuento"
        ]
      },
      {
        name: "Medidas",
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
        title: "Rendimiento general de ventas", caption: "KPIs de ingresos, utilidad neta y margen; tendencia mensual 2024 vs 2023; ingresos por canal y ciudad; rentabilidad por categoría y producto." },
      { src: "assets/img/proyecto-1/02-products-customers.jpg", thumb: "assets/img/proyecto-1/02-products-customers-thumb.jpg", w: 1800, h: 945,
        title: "Productos y clientes", caption: "Productos principales, ingresos por categoría y por segmento de cliente, y tabla de clientes con ticket promedio." },
      { src: "assets/img/proyecto-1/03-city-performance.jpg", thumb: "assets/img/proyecto-1/03-city-performance-thumb.jpg", w: 1800, h: 945,
        title: "Desempeño por ciudad", caption: "Mapa de ingresos por ubicación, con la ciudad líder y la sucursal con mejor desempeño." },
      { src: "assets/img/proyecto-1/04-sales-team.jpg", thumb: "assets/img/proyecto-1/04-sales-team-thumb.jpg", w: 1800, h: 945,
        title: "Equipo comercial", caption: "Ventas vs. meta mensual por empleado, sucursales principales y detalle del equipo." }
    ],

    snapshot: [
      { value: "C$114,909", label: "Ingreso bruto" },
      { value: "C$41,028", label: "Utilidad neta" },
      { value: "42K · 40K · 33K", label: "Tienda · Distribuidor · En línea (C$)" },
      { value: "4 páginas", label: "Dashboard interactivo" }
    ],

    findings: [
      { figure: "35.7%", label: "Margen neto",
        text: "C$41,028 de utilidad neta sobre C$114,909 de ingreso bruto. Sano en general, pero muy desigual entre productos." },
      { figure: "−46.1%", label: "Margen en aire acondicionado",
        text: "La categoría generó C$14,291 pero perdió C$6,588. Tres de sus cuatro modelos se venden por debajo del costo; el peor llega a −82.6%." },
      { figure: "C$30K+", label: "Los televisores lideran",
        text: "Los televisores son la categoría #1 y el Smart TV 43″ es el producto con más ingresos. Planchas y freidoras casi no rotan, así que los ingresos dependen de pocos artículos." },
      { figure: "Tipitapa", label: "Ciudad #1 por sucursal",
        text: "Tipitapa, Juigalpa y Masaya lideran los ingresos, mientras que Managua —la capital— queda fuera del top 10. La demanda está más descentralizada de lo esperado." },
      { figure: "Ago → Sep", label: "Pico estacional y caída",
        text: "Los ingresos de 2023 tuvieron un pico fuerte en agosto y cayeron de golpe en septiembre: los picos no se sostienen." }
    ],

    recommendations: [
      { title: "Corregir las líneas con pérdida", text: "Revisar precios, costos de adquisición y descuentos de los modelos de aire acondicionado con margen negativo." },
      { title: "Mover el inventario lento con venta cruzada", text: "Pausar nuevas órdenes de compra de freidoras y planchas y ofrecerlas en combo con el Smart TV 43″ para liberar bodega y recuperar liquidez." },
      { title: "Planificar septiembre", text: "Lanzar un plan promocional después del pico de agosto —descuentos temporales, financiamiento, promociones por volumen y fidelización— para estabilizar los ingresos mensuales." },
      { title: "Reducir la dependencia de un solo vendedor", text: "Documentar las prácticas del mejor vendedor en un manual de buenas prácticas comerciales y usarlo para capacitar al equipo y cerrar la brecha de desempeño." },
      { title: "Crecer donde ya hay demanda", text: "Fortalecer la presencia en las ciudades de alto desempeño fuera de los mercados tradicionales, y cuidar los segmentos Medio y Empresarial —que aportan la mayor parte de los ingresos— mientras se desarrollan los demás." }
    ],

    links: {
      pdf: "assets/docs/novahogar-bi-report.pdf",
      pbix: "assets/docs/novahogar-dashboard.pbix",
      // Enlace "Publicar en web" de Power BI (ver README, sección 5). Vacío = oculto.
      embed: ""
    },

    teamNote: "Proyecto académico del curso de Inteligencia de Negocios de la Universidad Americana (UAM), entregado en junio de 2025 por un equipo de seis personas. Construí la solución de Power BI de principio a fin —limpieza de datos, modelo de datos, medidas DAX y diseño del dashboard— y lideré la mayor parte del análisis."
  }
];
