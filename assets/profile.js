/* Structured professional data. Both pages render from this file.
   Edit content here, not in the HTML. */
window.PROFILE = {
  name: "Karel Chromý",
  positioning: "Technology & Delivery Executive",
  statement: "Technology. People. Impact.",
  summary: "I combine engineering depth with delivery leadership and organisational design. Over seventeen years I have moved from analytics and enterprise data platforms to leading the teams and operating models that deliver them, for clients in pharma, retail, telco and consumer goods.",
  email: "karel.chromy@joyfulcraftsmen.com",
  linkedin: null,
  location: "Prague, Czech Republic",
  updated: "December 2026",

  snapshot: [
    { value: "17", unit: "years", text: "in data and technology, since 2009" },
    { value: "8", unit: "years", text: "leading delivery and data teams, since 2018" },
    { value: "30+", unit: "clients", text: "in pharma, retail, telco and consumer goods" },
    { value: "Data & AI", unit: "", text: "enterprise platforms on dbt, Snowflake and Databricks" }
  ],

  capabilities: [
    { title: "Technology strategy", text: "Choosing what to build, on which platform, and when to stop.",
      items: ["Data & AI strategy", "Technology portfolio", "Enterprise data architecture", "Innovation and R&D"] },
    { title: "Delivery excellence", text: "Making delivery predictable for clients and sustainable for the team.",
      items: ["Project portfolio governance", "Delivery operating models", "Resource and capacity management", "Quality, predictability and project economics"] },
    { title: "People & organisation", text: "Building teams that grow their own leaders.",
      items: ["Technical leadership", "Competency and seniority frameworks", "Hiring and team building", "Organisational design"] },
    { title: "Business impact", text: "Connecting technology decisions with what the client pays for.",
      items: ["Technology consulting", "Strategic partnerships (Google Cloud, Snowflake)", "Pre-sales and solution design", "Customer value creation"] }
  ],

  roles: [
    { period: "Nov 2025 – present", title: "Head of Delivery", org: "Revolt BI, integrated into Joyful Craftsmen in 2026", featured: true,
      scope: "Responsible for the whole delivery organisation: tech leads, project managers and consultants across all client engagements.",
      points: [
        "Led the delivery side of the integration of Revolt BI into Joyful Craftsmen: one team structure under tech leads, with clear reporting lines.",
        "Built the operating model used for planning the merged company: roles, capacity, cost and revenue per position.",
        "Introduced portfolio governance with weekly PMO reporting, a staffing process and a seniority framework.",
                "Runs hiring, onboarding and the company-wide knowledge-sharing programme."
      ] },
    { period: "2018 – 2025", title: "Technical and team leadership", org: "Revolt BI", featured: true,
      scope: "Grew from data engineer to lead data architect and team leader in a data consultancy.",
      points: [
        "Lead architect and analytics engineer on a multi-year enterprise data platform for a global pharmaceutical company, overseeing a rotating team of more than ten engineers.",
        "Led a team of data consultants: development plans, staffing and coaching.",
        "Technical pre-sales and solution design; administered the Google Cloud partnership.",
        "Delivered BI and data platforms for e-commerce and retail clients."
      ] },
    { period: "2015 – 2018", title: "Business Analyst", org: "O2 Czech Republic", featured: false,
      scope: "Company-wide analytics: a quality dashboard with KPIs and action plans, and analytics for a programme that simplified almost 500 systems." },
    { period: "2009 – 2014", title: "Client Service Analyst and Project Manager", org: "PPM Factum", featured: false,
      scope: "Ran retail monitoring programmes for Nestlé, Kraft Foods, Henkel, Ahold and Red Bull, from setup with the client to final recommendations." }
  ],

  cases: [
    { tag: "Organisational development", title: "Integrating two delivery organisations",
      context: "Revolt BI was acquired and integrated into Joyful Craftsmen in 2026. Two delivery teams with different habits had to become one.",
      challenge: "Keep client work running while agreeing a single structure, a single way of planning and clear responsibilities.",
      contribution: "I designed the team structure under tech leads, built the operating model for planning capacity and economics, and set up portfolio governance with weekly reporting.",
      outcome: "One delivery organisation with shared team structure, reporting and planning model." },
    { tag: "Enterprise data platform", title: "A multi-year data platform for a global pharmaceutical company",
      context: "A global pharmaceutical company needed governed data products for quality, operations and compliance, built by an external team.",
      challenge: "Regulated data, many stakeholders and a team that changed over the years, without losing consistency.",
      contribution: "As lead architect I set the data models and dbt development standards, led architecture decisions and onboarded more than ten engineers who rotated through the engagement.",
      outcome: "Data products delivered and run from 2019 to 2025, across several programmes on the same standards." },
    { tag: "Delivery transformation", title: "From hand-built pipelines to an engineered workflow",
      context: "A COVID-19 incidence and prevalence data product ran on AWS Glue pipelines with hand-written SQL.",
      challenge: "The solution was hard to test, document and hand over as it grew.",
      contribution: "I defined the data product and its quality framework, then led the migration to dbt and Airflow and wrote the team's dbt playbook: automated tests, monitoring, documentation and versioning.",
      outcome: "The product moved to dbt and Airflow, and the playbook became the team's standard for later work." },
    { tag: "Technology leadership", title: "Growing engineers through knowledge sharing",
      context: "In a consultancy, people learn mostly on client projects, and knowledge stays in one team.",
      challenge: "Spread what each project learns across the company and give people a visible growth path.",
      contribution: "I organised company-wide knowledge-sharing sessions and delivery meetups, introduced a seniority framework and coached tech leads.",
      outcome: "Knowledge sharing became a regular part of the company calendar." },
    { tag: "AI & innovation", title: "Bringing AI into data delivery",
      context: "AI-assisted engineering changes how data teams design, build and review work.",
      challenge: "Move from individual experiments to practices a delivery team can rely on.",
      contribution: "I lead internal R&D on AI-assisted engineering and agentic workflows and run AI use-case discovery with clients.",
      outcome: "Ongoing. I will add results here once they can be measured." }
  ],

  expertise: [
    { area: "Data platforms", items: ["Snowflake", "Databricks", "Google Cloud and BigQuery", "AWS data services", "Keboola"] },
    { area: "Analytics engineering", items: ["dbt", "SQLMesh", "Dimensional and domain data modelling", "Data quality and testing"] },
    { area: "AI & intelligent automation", items: ["AI-assisted engineering", "Agentic workflows with Claude", "AI use-case discovery"] },
    { area: "Architecture & engineering", items: ["Data platform architecture", "Migrations and modernisation", "Orchestration with Airflow", "CI/CD for data"] },
    { area: "Technology governance", items: ["Engineering standards and playbooks", "Code and design reviews", "Seniority frameworks", "Technology partnerships"] }
  ],

  education: [
    { school: "Czech Technical University in Prague", detail: "Faculty of Nuclear Sciences and Physical Engineering. Mathematical modelling.", years: "2005 – 2009" },
    { school: "University of South Bohemia", detail: "Faculty of Economics. Mathematical modelling in economics.", years: "2007 – 2010" }
  ],
  languages: "Czech (native), English (professional)",

  /* ---------- detailed experience page ---------- */
  areas: [
    { id: "pharma", name: "Pharma and healthcare" },
    { id: "ecom", name: "E-commerce and retail" },
    { id: "tech", name: "Technology and services" },
    { id: "telco", name: "Telecommunications" },
    { id: "fmcg", name: "Consumer goods and market research" },
    { id: "public", name: "Public sector" },
    { id: "lead", name: "Leadership and delivery" }
  ],
  history: [
    { period: "Nov 2025 – present", title: "Head of Delivery", org: "Revolt BI, integrated into Joyful Craftsmen in 2026" },
    { period: "2023 – 2025", title: "Lead architect and analytics engineer, team leader", org: "Revolt BI" },
    { period: "2019 – 2023", title: "Data modeler and team leader", org: "Revolt BI" },
    { period: "2018 – 2019", title: "Data engineer and BI developer", org: "Revolt BI" },
    { period: "2015 – 2018", title: "Business Analyst", org: "O2 Czech Republic" },
    { period: "2009 – 2014", title: "Client Service Analyst and Project Manager", org: "PPM Factum" }
  ],
  historicalTech: ["Tableau", "Power BI", "GoodData", "MicroStrategy", "Spotfire", "Qlik", "WhereScape", "SAP BW", "Redshift", "AWS Glue", "Excel and VBA", "PowerDesigner"]
};

(function(){
const PPM="Client service analyst and project manager at PPM Factum";
const O2="Business analyst at O2 Czech Republic";
const P=[
/* Pharma */
{a:"pharma",c:"MSD",t:"MRL data platform on dbt",y:[2023,2026],h:5100,r:"Lead analytics engineer and solution architect",k:["dbt","SQL","Data modelling","CI/CD","Git"],
 d:"Multi-year build and run of data products for MSD's MRL area (quality, operational and compliance). I combined hands-on modelling with a dedicated architecture role and oversaw a rotating team of more than ten engineers and analysts.",
 p:["Designed the data models and dbt development standards the team works with","Architecture reviews and technical decisions","Onboarded and mentored engineers joining the project, coordinated parallel workstreams","Day-to-day communication with client stakeholders"]},
{a:"pharma",c:"MSD",t:"Control Tower, enterprise modelling in WhereScape",y:[2022,2023],h:960,r:"Data modeler",k:["WhereScape","Data modelling","SQL"],
 d:"Data modeler for an enterprise WhereScape solution. I analysed business needs and implemented them in a robust data environment.",
 p:["Modelling approach, mapping and testing","Access management, scheduling and orchestration","Planning and release process, revisions and templates"]},
{a:"pharma",c:"MSD",t:"Fortify, COVID-19 incidence and prevalence",y:[2020,2023],h:2250,r:"Data modeler and data engineer",k:["AWS S3","AWS Glue","DynamoDB","dbt","Airflow","Data quality"],
 d:"Data models and pipelines behind a custom COVID-19 application. I built the models for the ingested sources, set up AWS pipelines with SQL transformations and defined the final data product. Later I helped migrate the solution to dbt and Airflow and wrote the team's dbt playbook.",
 p:["Data product definition: increments, history, orchestration, privileges, naming conventions","Standards for master data, transformation patterns, reusable libraries, lineage and metadata","Data quality framework with technical and business tests, warning and critical alerts and anomaly notes","dbt playbook: no DDL, automated tests, monitoring, snapshots, docs, seeds, macros, versioning"]},
{a:"pharma",c:"MSD",t:"LDASH, worldwide labeling dashboard",y:[2020,2022],h:4150,r:"Data modeler and BI developer",k:["Data modelling","SQL","BI","CI/CD"],
 d:"A data product and BI reports that give near-real-time visibility of MSD's global labeling process, including artwork and promotional materials, with a tailored view for each user persona.",
 p:["Clearer view of label extensions, artwork implementation and how label information reaches promotional materials","Helped reduce inventory discards and response times to health authorities","Defined all data product parameters and set up CI/CD","Coordinated data validation across several teams and reconciled changes in the sources"]},
{a:"pharma",c:"MSD",t:"GCC analytics, insights and automation",y:[2019,2020],h:820,r:"Data modeler",k:["Data modelling","SQL"],
 d:"My first MSD engagement: data modelling for the GCC analytics, insights and automation programme.",p:[]},
{a:"pharma",c:"MSD",t:"Unified drug database for the scheduling and release tool",y:[2020,2020],h:20,r:"Data modeler",k:["Fuzzy matching","Jaro–Winkler","Data modelling"],
 d:"Matched several drug databases into one primary database, using weighted key attributes, text functions and Jaro–Winkler distance. Defined the ingest and transformation process and the layers of the unified model.",p:[]},
{a:"pharma",c:"BTL Medical Development",t:"Data use cases for a medical device maker",y:[2023,2024],h:170,r:"Data consultant",k:["Business analysis","Data modelling"],
 d:"Identified and developed data use cases with the client's teams.",p:[]},

/* E-commerce */
{a:"ecom",c:"Mall.cz, later Allegro",t:"Call center reporting and BI support",y:[2018,2026],h:640,r:"BI developer, later support lead",k:["Tableau","Keboola","Daktela"],
 d:"Central call center dashboards for the Mall Group e-shops, with KPIs and operator performance across countries and brands. I built them and kept supporting them through the Allegro acquisition.",
 p:["Daktela extractor for Keboola and international switchboard reporting","Tableau server administration","Change requests and support from 2021 to 2026"]},
{a:"ecom",c:"Mall.cz",t:"Domain model and SAP BW reporting migration",y:[2018,2019],h:930,r:"Data engineer and BI developer",k:["Keboola","Snowflake","SAP BW","Tableau"],
 d:"Analysed the existing ETL, designed a new domain model and implemented it in Keboola. On top of it I migrated finance, logistics and commercial reporting from SAP BW and Analyzer to Tableau.",p:[]},
{a:"ecom",c:"Mall.cz",t:"Unit economics model",y:[2019,2019],h:50,r:"Data engineer",k:["Keboola","Tableau"],d:"Quarterly changes to the unit economics model, critical-path analysis and BI syncs.",p:[]},
{a:"ecom",c:"MallPay",t:"Daktela reporting migration",y:[2020,2022],h:10,r:"Data engineer and project manager",k:["Daktela","Keboola","Tableau"],d:"Moved call center reporting for MallPay to Tableau with Keboola syncs.",p:[]},
{a:"ecom",c:"Košík.cz",t:"Warehouse and top-line reporting, SAP migration",y:[2018,2019],h:630,r:"BI developer and data engineer",k:["Keboola","GoodData","Tableau","SAP"],
 d:"Operational reporting for the warehouse and logistics of an online grocer, then the migration of all reporting to the new SAP data.",
 p:["Real-time KPIs: slot closing, pallet delays, route creation versus first pick, vehicle returns","Piece-rate pay model built from attendance and shift data","Reporting for sales, marketing and the warehouse rebuilt on SAP, with KPI documentation","Move to a new Tableau server, Keboola and Tableau training for the client's team"]},
{a:"ecom",c:"Letgo",t:"Root cause analysis and analytical support",y:[2018,2019],h:370,r:"BI developer and project manager",k:["SQL","MicroStrategy"],d:"Root cause analysis followed by monthly analytical support for an online marketplace.",p:[]},
{a:"ecom",c:"IMAGE CARE",t:"Top-line and logistics dashboards",y:[2019,2020],h:110,r:"Data engineer, BI developer and project manager",k:["Keboola","Tableau"],d:"Top-line and logistics dashboards, including stock turnover for the Le Premier brand.",p:[]},
{a:"ecom",c:"Zoot",t:"Keboola datamart and GoodData reporting",y:[2019,2020],h:60,r:"Data engineer and project manager",k:["Keboola","GoodData"],d:"Built a Keboola datamart and moved reporting onto it.",p:[]},
{a:"ecom",c:"Epico",t:"BI pipeline from scratch",y:[2020,2022],h:40,r:"BI developer and project manager",k:["Keboola","Snowflake","Tableau"],d:"End-to-end BI for a growing e-commerce brand: current-state analysis, pipeline, reports and onboarding of the client's team.",p:[]},
{a:"ecom",c:"Witty Trade",t:"BI pipeline from scratch",y:[2020,2020],h:26,r:"Data engineer and BI developer",k:["Keboola","Tableau"],d:"Current-state analysis and the first version of the client's BI pipeline.",p:[]},
{a:"ecom",c:"Sportisimo",t:"Marketing dashboard",y:[2018,2018],h:null,r:"Data engineer and BI developer",k:["Tableau"],d:"Marketing performance dashboard for a sporting goods retailer.",p:[]},
{a:"ecom",c:"Vilgain, Mall south, Slevomat and others",t:"Data stack migrations and assessments",y:[2025,2026],h:10,r:"Solution architect",k:["Snowflake","dbt","Keboola"],d:"Short senior engagements: a Snowflake and dbt migration for Vilgain, a Keboola platform migration and proof of concept for Mall south (Mimovrste), and data stack modernisation assessments for Slevomat and others.",p:[]},

/* FMCG */
{a:"fmcg",c:"Nestlé",t:"Store check programme",y:[2009,2014],h:3290,r:PPM,k:["Excel","VBA","Databases","Reporting"],
 d:"I ran the market monitoring programme end to end: setup and negotiation with the client, data checks and optimisation, and the final presentations and recommendations. Along the way I improved data quality and made the reporting faster.",p:[]},
{a:"fmcg",c:"Nestlé",t:"KPIs for sales representatives",y:[2009,2014],h:760,r:PPM,k:["KPI design","Reporting"],d:"Defined and reported performance KPIs for the field sales team.",p:[]},
{a:"fmcg",c:"Nestlé",t:"Pricing, out-of-stock and pet food analyses",y:[2009,2014],h:1230,r:PPM,k:["Pricing analysis","Reporting"],d:"Pricing analysis, out-of-stock monitoring at gas stations and a dedicated pet food category study.",p:[]},
{a:"fmcg",c:"Ahold",t:"Pricing analysis and store checks",y:[2009,2014],h:1870,r:PPM,k:["Pricing analysis","Reporting"],d:"Regular competitive pricing analysis and in-store monitoring for a grocery retailer.",p:[]},
{a:"fmcg",c:"Kraft Foods",t:"Store check",y:[2009,2014],h:960,r:PPM,k:["Reporting","Team management"],d:"Analysed and set up the data reporting, managed the field team and redesigned the client reports so they were easier to read and use.",p:[]},
{a:"fmcg",c:"Henkel",t:"Store check",y:[2009,2014],h:640,r:PPM,k:["Excel","VBA","Databases"],d:"Set up the reporting; checked, exported and imported incoming data; processed it in a database; and made reporting faster with macros and advanced pivot tables.",p:[]},
{a:"fmcg",c:"Red Bull",t:"Store checks, pub and bar audits, mystery shopping",y:[2009,2014],h:750,r:PPM,k:["Reporting"],d:"Retail and on-trade monitoring for an energy drink brand.",p:[]},
{a:"fmcg",c:"Omega Pharma",t:"Mystery shopping and drugstore out-of-stock",y:[2009,2014],h:430,r:PPM,k:["Reporting"],d:"Mystery shopping and out-of-stock monitoring in drugstores.",p:[]},
{a:"fmcg",c:"dm drogerie",t:"Store check",y:[2013,2014],h:230,r:PPM,k:["Reporting"],d:"In-store monitoring for a drugstore chain.",p:[]},
{a:"fmcg",c:"Reckitt Benckiser",t:"Store check",y:[2009,2014],h:170,r:PPM,k:["Reporting"],d:"In-store monitoring of shelf presence.",p:[]},
{a:"fmcg",c:"Philips",t:"Data mining",y:[2009,2014],h:180,r:PPM,k:["Data mining"],d:"Exploratory data mining on research data.",p:[]},

/* Telco */
{a:"telco",c:"O2 Czech Republic",t:"Quality dashboard",y:[2015,2018],h:2320,r:O2,k:["KPI design","SQL","Dashboards"],d:"Built and ran the company quality dashboard: defined the KPIs, set action steps for improvement and evaluated the results.",p:[]},
{a:"telco",c:"O2 Czech Republic",t:"Simple Online Company transformation",y:[2015,2018],h:1340,r:O2,k:["Business analysis","Process analysis"],d:"Analytics for a large transformation that standardised and simplified almost 500 telco systems.",p:[]},
{a:"telco",c:"O2 Czech Republic",t:"Fixed and mobile delivery performance",y:[2015,2018],h:1040,r:O2,k:["SQL","Analysis"],d:"Analysis of delivery and installation performance for fixed and mobile services.",p:[]},
{a:"telco",c:"O2 Czech Republic",t:"Early churn and retention",y:[2015,2018],h:860,r:O2,k:["SQL","Analysis"],d:"Analyses of early churn drivers and retention activities.",p:[]},
{a:"telco",c:"O2 Czech Republic",t:"Call center and third-party partners",y:[2015,2018],h:740,r:O2,k:["SQL","Analysis"],d:"Performance analysis of the call center and of cooperation with external partners.",p:[]},
{a:"telco",c:"O2 Czech Republic",t:"Payments, hardware and sales code analyses",y:[2015,2018],h:1170,r:O2,k:["SQL","Analysis"],d:"Ad hoc analyses of payments, hardware sales and compliance with the sales code.",p:[]},
{a:"telco",c:"O2 Czech Republic",t:"New data platform migration",y:[2026,2026],h:18,r:"Senior migration architect",k:["Architecture","Migration"],d:"Senior architecture support for the migration to O2's new data platform.",p:[]},

/* Leadership */
{a:"lead",c:"Revolt BI, integrated into Joyful Craftsmen",t:"Head of Delivery",y:[2025,2026],h:null,r:"Head of Delivery",k:["Delivery management","Staffing","Hiring"],
 d:"Leads the delivery organisation, including its integration into Joyful Craftsmen in 2026.",
 p:["Portfolio, staffing, seniority framework and weekly PMO reporting","Hiring and onboarding","Delivery model and tooling, including the rollout of Productive","Google Cloud partner administration"]},
{a:"lead",c:"Revolt BI",t:"Team leader and people development",y:[2018,2025],h:null,r:"Team leader",k:["People development","Coaching"],d:"Led a team of data consultants: one-to-ones, development plans, project staffing and internal operations.",p:[]},
{a:"lead",c:"Revolt BI / Joyful Craftsmen",t:"Knowledge sharing and education",y:[2019,2026],h:null,r:"Organiser and speaker",k:["Knowledge sharing","Training"],d:"Organised company-wide knowledge-sharing sessions and delivery meetups, co-hosted Snowflake events and trained colleagues and clients in Tableau and Keboola.",p:[]},
{a:"lead",c:"Revolt BI",t:"Pre-sales and technical sales",y:[2023,2025],h:null,r:"Technical pre-sales",k:["Pre-sales","Solution design"],d:"Technical support for sales: discovery calls, solution proposals and estimates.",p:[]},

/* Tech */
{a:"tech",c:"IDC CEMA",t:"Data warehouse development",y:[2024,2026],h:460,r:"Data architect and technical lead",k:["Data warehouse","Data modelling","Architecture"],d:"Long-term support of IDC's data warehouse development: architecture guidance, reviews of the delivery team's work and bi-weekly syncs with the client.",p:[]},
{a:"tech",c:"Credaris",t:"Data project for a lending platform",y:[2026,2026],h:22,r:"Solution architect",k:["Architecture"],d:"Weekly architecture syncs and guidance for the delivery team.",p:[]},
{a:"tech",c:"Plaček Group",t:"Proof of value on ERP and WMS data",y:[2025,2025],h:12,r:"Solution architect",k:["ERP","WMS","Proof of value"],d:"Proof of value combining ERP and warehouse management data.",p:[]},
{a:"tech",c:"Sharp Poland",t:"BI platform proof of concept",y:[2021,2021],h:26,r:"Data engineer",k:["Keboola","Snowflake","Tableau","SAP"],d:"Proof of concept of a Keboola, Snowflake and Tableau stack connected to SAP, focused on logistics performance.",p:[]},
{a:"tech",c:"Keboola",t:"Platform operations support",y:[2020,2021],h:10,r:"Data engineer",k:["Keboola"],d:"Support tickets, extractor and transformation fixes, and training.",p:[]},
{a:"tech",c:"AIMTEC, QUENYA, TPF Group",t:"Tableau implementations and analyses",y:[2019,2020],h:6,r:"BI developer",k:["Tableau"],d:"A Tableau implementation for AIMTEC, Tableau support for QUENYA and the Travelking analysis for TPF Group.",p:[]},

/* Public */
{a:"public",c:"Hlídač státu",t:"Pro bono insolvency analysis",y:[2019,2019],h:60,r:"BI developer and project manager",k:["SQL","Tableau"],d:"Pro bono analysis of insolvency data for the Czech public-spending watchdog.",p:[]}
];


window.PROFILE.projects = P;
})();

/* ---------- career data page (shares only, no hours shown) ---------- */
window.PROFILE.career = {
  /* tracked effort per year by industry (relative weights; 2009–2018 estimated from weighted records) */
  byYear: {"2009":{"fmcg":1068},"2010":{"fmcg":1762},"2011":{"fmcg":2240},"2012":{"fmcg":2600},"2013":{"fmcg":2391},"2014":{"fmcg":2089},"2015":{"telco":2044},"2016":{"telco":1885},"2017":{"telco":2082},"2018":{"ecom":907,"lead":256,"tech":4,"telco":973},"2019":{"ecom":1502,"lead":720,"pharma":532,"public":60,"tech":3},"2020":{"ecom":121,"lead":369,"pharma":1480,"tech":8},"2021":{"ecom":30,"lead":415,"pharma":2744,"tech":26},"2022":{"ecom":21,"lead":683,"pharma":2614},"2023":{"pharma":1240,"ecom":42,"lead":624},"2024":{"pharma":2531,"lead":580,"tech":125,"ecom":64},"2025":{"pharma":2384,"lead":540,"tech":292,"ecom":173},"2026":{"pharma":98,"lead":2027,"tech":75,"ecom":97,"telco":18}},
  /* share of effort by activity: whole career vs. 2026 */
  roleShift: [
    ["Leadership, delivery management and meetings", 14646, 1793],
    ["Hands-on engineering, architecture and analysis", 21431, 285],
    ["People development and education", 4230, 145],
    ["Sales and pre-sales", 344, 70],
    ["Other, including R&D", 3542, 23]
  ],
  /* technologies over time; ranges derived from the project list */
  tech: [
    ["Excel and VBA", ["Excel","VBA","Excel / VBA"]],
    ["SQL", ["SQL"]],
    ["Tableau", ["Tableau"]],
    ["Keboola", ["Keboola"]],
    ["GoodData", ["GoodData"]],
    ["Snowflake", ["Snowflake"]],
    ["AWS", ["AWS S3","AWS Glue","DynamoDB"]],
    ["WhereScape", ["WhereScape"]],
    ["dbt", ["dbt"]],
    ["Airflow", ["Airflow"]],
    ["AI-assisted engineering", ["AI"]]
  ]
};
window.PROFILE.projects.push({a:"lead",c:"Revolt BI / Joyful Craftsmen",t:"AI in data delivery",y:[2025,2026],h:null,r:"R&D lead",k:["AI","Claude","Agentic workflows"],d:"Internal R&D on AI-assisted engineering and agentic workflows, and AI use-case discovery with clients.",p:[]});
