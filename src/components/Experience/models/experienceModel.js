const experienceModel = {
  experiences: [
    {
      title: "AI Engineer",
      company: "L'Oréal",
      location: "New York, NY",
      period: "Sep 2026 – Dec 2026",
      achievements: [
        "Designed and developed a hybrid RAG + Text-to-SQL system across 533 processed contract files, integrating semantic retrieval and structured aggregations to answer natural-language legal questions with evidence.",
        "Engineered intelligent query routing between clause-level retrieval and validated SQL operations, with input validation and source-coverage checks to prevent unsupported counts and strengthen answer reliability for contract questions.",
        "Evaluated 143 contract questions; the hybrid reached an 88.1/100 mean answer score, improving on standalone Quality RAG by 4.9 points and improving 7 benchmark answers on file counts, party roles, and cost thresholds.",
      ],
      detailedDescription:
        "At L'Oréal, I designed and developed a hybrid RAG + Text-to-SQL system over 533 processed contract files. The system combines semantic retrieval with structured aggregations so natural-language legal questions are answered with evidence. I built query routing between clause-level retrieval and validated SQL operations, with input validation and source-coverage checks to prevent unsupported counts. On an evaluation of 143 contract questions, the hybrid reached an 88.1/100 mean answer score, 4.9 points above standalone Quality RAG.",
      technologies: [
        "RAG",
        "Text-to-SQL",
        "Hybrid Retrieval",
        "Query Routing",
        "LLM Evaluation",
        "Python",
        "SQL",
      ],
    },
    {
      title: "Data & Automation Intern",
      company: "Port Authority of New York & New Jersey",
      location: "Jersey City, NJ",
      period: "Jun 2026 – Sep 2026",
      achievements: [
        "Built a centralized Contract Services database, automating recordkeeping and validation workflows to improve data consistency, accessibility, and auditability across operational contract records and audit workflows.",
        "Maintained fare-collection data workflows and built Power BI and Tableau dashboards for operational monitoring, revenue reporting, and reliable access to transit performance indicators.",
        "Partnered with Rail Transit stakeholders during PATH's contactless fare-payment transition, translating operational requirements into standardized workflows, customer communications, and implementation guidance.",
      ],
      detailedDescription:
        "At the Port Authority of New York & New Jersey, I built a centralized Contract Services database and automated recordkeeping and validation workflows. I maintained fare-collection data workflows and built Power BI and Tableau dashboards for operational monitoring and revenue reporting. I also worked with Rail Transit stakeholders during PATH's transition to contactless fare payment.",
      technologies: [
        "SQL",
        "Database Design",
        "Data Validation",
        "Power BI",
        "Tableau",
        "Workflow Automation",
      ],
    },
    {
      title: "Teaching Assistant II - GIS and Spatial Analysis",
      company: "QMSS Department, Columbia University",
      location: "New York City, NY",
      period: "Jan 2026 – Present",
      achievements: [
        "Facilitate technical labs for a graduate-level cohort, guiding students through complex spatial data workflows and the implementation of Geographic Information Systems (GIS) in social science research.",
        "Mentor students in advanced spatial modeling, providing hands-on support for Exploratory Spatial Data Analysis (ESDA), spatially weighted regressions, and space-time models.",
        "Optimize student learning by troubleshooting R-based spatial packages and clarifying data binning methodologies such as Quantile and Jenks Natural Breaks.",
      ],
      detailedDescription:
        "As a Teaching Assistant for this graduate course, I support the instruction of advanced spatial statistics and GIS techniques applied to social demography and public policy. The course bridges the gap between traditional social science and geographic data science, focusing on how location-based data can reveal patterns in social phenomena. My role involves assisting students in mastering the transition from raw spatial data to sophisticated visualizations, including choropleth maps, cartograms, and micromaps. I provide technical guidance on building and managing spatial databases and help students implement complex statistical models that account for spatial autocorrelation and temporal shifts. By facilitating weekly labs, I ensure students can independently use open-source software to perform high-level exploratory data analysis and predictive modeling on real-world social datasets.",
      technologies: ["GIS", "R", "Spatial Analysis", "QGIS", "Teaching"],
    },
    {
      title: "AI/NLP Research Assistant",
      company: "Arinzeh Lab, Columbia University",
      location: "New York, NY",
      period: "Jan 2026 – May 2026",
      achievements: [
        "Architected a scalable NLP processing pipeline for 5,000+ biomedical research papers, handling inconsistent PDF structures and automating extraction of research-ready scientific text.",
        "Built a transformer-based information extraction framework using BioBERT and spaCy to identify therapeutic targets and trace supporting scientific evidence.",
        "Integrated extracted research results into a SQL database and created heatmap visualizations to support structured querying and evidence analysis.",
      ],
      detailedDescription:
        "In the Arinzeh Lab at Columbia, I built an NLP pipeline to process more than 5,000 biomedical research papers with inconsistent PDF structures. I developed a transformer-based information extraction framework using BioBERT and spaCy to identify therapeutic targets and trace supporting evidence. I loaded the extracted results into a SQL database and created heatmap visualizations for structured querying and evidence analysis.",
      technologies: [
        "NLP",
        "BioBERT",
        "spaCy",
        "Information Extraction",
        "PDF Processing",
        "SQL",
        "Data Visualization",
      ],
    },
    {
      title: "Teaching Assistant - Modeling and Performance Evaluation",
      company: "Computer Science Department, Columbia University",
      location: "New York City, NY",
      period: "Sept 2025 – Dec 2025",
      achievements: [
        "Managed academic operations and grading for a cohort of 60 students, ensuring the application of system modeling concepts.",
        "Facilitated technical problem-solving sessions focusing on system architecture efficiency and performance optimization.",
        "Evaluated complex data models to identify system bottlenecks, a skill directly transferable to optimizing municipal service delivery and government operations.",
      ],
      detailedDescription:
        "In this role, I served as a Teaching Assistant for a core graduate course focused on the mathematical modeling of systems where uncertainty plays a critical role. The course emphasizes the use of stochastic processes to evaluate the performance of industrial and service systems. My responsibilities included supporting students as they navigated complex topics such as discrete and continuous-time Markov chains, birth-death processes, and various queueing models (M/M/1, M/G/1). I was responsible for grading weekly assignments, ensuring that students correctly applied performance metrics like throughput, utilization, and mean waiting times to evaluate system efficiency. By acting as a bridge between theoretical probability and practical performance evaluation, I helped students develop the analytical tools necessary for operations research and systems engineering.",
      technologies: [
        "Stochastic Processes",
        "Queueing Models",
        "Performance Evaluation",
        "Teaching",
      ],
    },
    {
      title: "Data & Analytics Intern",
      company: "Sidhman Technologies",
      location: "Nashik, India",
      period: "Jan 2025 – May 2025",
      achievements: [
        "Developed an automated financial data pipeline to preprocess and validate 1,600+ hybrid mutual fund schemes, reducing manual review effort by 40% through reusable analytical checks and structured workflows.",
        "Implemented a risk-adjusted scoring framework using volatility, Sharpe ratios, and performance consistency to automate fund evaluation and produce comparable investment-performance rankings.",
        "Optimized SQL queries for volatility and Sharpe ratios, improving portfolio selection accuracy by 25%.",
        "Designed standardized validation and analytical workflows that made financial data more consistent across reporting stages.",
      ],
      detailedDescription:
        "At Sidhman Technologies, I built an automated pipeline to preprocess and validate more than 1,600 hybrid mutual fund schemes, reducing manual review effort by 40%. I implemented a risk-adjusted scoring framework using volatility, Sharpe ratios, and performance consistency, and optimized SQL queries for those metrics, improving portfolio selection accuracy by 25%. I also standardized validation workflows so fund comparisons stayed consistent across reporting stages.",
      technologies: [
        "Python",
        "SQL",
        "Data Validation",
        "Financial Analytics",
        "Automation",
      ],
    },
    {
      title: "Cloud Data Engineering Intern",
      company: "All India Council for Technical Education (AICTE)",
      location: "Chennai, India",
      period: "Aug 2024 – Dec 2024",
      achievements: [
        "Centralized 20+ years of global fisheries data using AWS S3, Glue, and Redshift, building a durable analytical data foundation for downstream processing and sustainability reporting.",
        "Reduced transformation time by 60% through optimized ingestion workflows.",
        "Implemented data modeling and quality-control checks to standardize historical records, preserve schema consistency, and support reliable access to structured data.",
      ],
      detailedDescription:
        "At AICTE, I centralized more than 20 years of global fisheries data using AWS S3, Glue, and Redshift. I reduced transformation time by 60% through optimized ingestion workflows, and implemented data modeling and quality-control checks to standardize historical records, preserve schema consistency, and support reliable access for reporting and historical analysis.",
      technologies: [
        "AWS S3",
        "AWS Glue",
        "Amazon Redshift",
        "ETL",
        "Data Modeling",
        "Data Quality",
      ],
    },
    {
      title: "AI & ML Intern",
      company: "Nexus Info",
      location: "Coimbatore, India",
      period: "Dec 2023 – Mar 2024",
      achievements: [
        "Developed sales forecasting model using Multiple Linear Regression with 98.5% accuracy.",
        "Performed EDA on revenue and seasonality data to inform model architecture.",
        "Deployed production model with cross-validation and monitoring via PHP integration.",
      ],
      detailedDescription:
        "At Nexus Info, I built an end-to-end sales forecasting solution using machine learning techniques. This started with exploratory data analysis to understand revenue patterns and seasonality trends. I then developed a Multiple Linear Regression model that achieved 98.5% accuracy, making it production-ready for real business decision-making.",
      technologies: [
        "Python",
        "Machine Learning",
        "Statistical Analysis",
        "Regression Models",
        "PHP",
        "Production Deployment",
        "Data Visualization",
      ],
    },
  ],

  getExperiences() {
    return this.experiences;
  },

  getExperienceById(index) {
    return this.experiences[index];
  },
};

export default experienceModel;
