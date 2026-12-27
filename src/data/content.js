export const profile = {
  name: "Manas Agnihotri",
  role: "AI Engineer",
  program: "M.S. Data Science, Columbia",
  email: "maa2416@columbia.edu",
  github: "https://github.com/manasagnihotri",
  linkedin: "https://www.linkedin.com/in/manas-agnihotri",
  resume: "/Manas_Agnihotri_Resume.pdf",
  location: "New York, NY",
};

export const loreals = {
  kicker: "Lead case study",
  title: "L'Oréal hybrid RAG + Text-to-SQL",
  role: "Hybrid Architecture",
  period: "Sep 2026 – Dec 2026",
  team: [
    "Jan Barganowski — Quality RAG, data visualization, preliminary analysis",
    "Prajwal Raghunath — GraphRAG",
    "Manas Agnihotri — Hybrid Architecture",
    "Elroy Shi — Text-to-SQL, hybrid model exploration",
    "Zhen Niu — Text-to-SQL, data preprocessing with local OCR",
    "Leo (Honglin) Wang — Data preprocessing with local OCR / Docling, Harness front end",
  ],
  dataset: {
    vendors: 9,
    pdfs: 546,
    pages: 4287,
    markdown: 533,
    redacted: 13,
    questions: 143,
  },
  clauseQuestion: "What does the termination clause require?",
  countQuestion: "How many PDF files are in folder 05?",
  scores: {
    hybrid: 88.1,
    rag: 83.2,
    sql: 7.7,
    gain: 4.9,
  },
  hybridBreakdown: { correct: 119, partial: 14, wrong: 10 },
  ragBreakdown: { correct: 112, partial: 14, wrong: 17 },
  sqlBreakdown: { correct: 10, partial: 2, wrong: 131 },
};

export const projects = [
  {
    id: "arinzeh",
    kicker: "Research · Columbia",
    title: "Arinzeh Lab NLP pipeline",
    period: "Jan 2026 – May 2026",
    summary:
      "A literature pipeline over 5,000+ biomedical papers: PDF extraction, BioBERT and spaCy information extraction, a SQL evidence store, and heatmap views of therapeutic targets.",
    details: [
      "Handled inconsistent PDF structures and extracted research-ready scientific text from varied layouts.",
      "Used BioBERT and spaCy to identify therapeutic targets and trace supporting evidence across the collection.",
      "Loaded extracted results into SQL and built heatmap visualizations for querying and interpretation.",
    ],
    tags: ["BioBERT", "spaCy", "SQL", "PDF extraction", "Heatmaps"],
    href: null,
    note: "The OA Text Mining repository is private, so this case study is described from the resume and is not linked.",
  },
  {
    id: "rabbit",
    kicker: "Hackathon · Attention track",
    title: "Rabbit Hole Ramp",
    period: "Pioneering Minds AI: Grayscale Hackathon 2026",
    summary:
      "A Chrome extension that notices when work turns into distraction, snapshots the open work session, and uses Claude to write a short re-entry summary so the person can return.",
    details: [
      "Tracks browsing locally, detects a work-to-distraction drift, and stores the open work tabs plus live page content.",
      "Claude Sonnet 4.6 writes a 2–3 sentence summary of what the person was doing and what to do next.",
      "One click closes drift tabs and restores the work session. Built with Suhani Wadhwa as team Hoppers.",
    ],
    tags: ["Chrome MV3", "FastAPI", "Claude", "Local storage"],
    href: "https://github.com/manasagnihotri/Rabbit-Hole-Ramp",
  },
  {
    id: "transformer",
    kicker: "Coursework · Applied Machine Learning",
    title: "Tiny Transformer",
    period: "COMS 4995",
    summary:
      "A decoder-only Tiny Transformer in PyTorch, trained on Tiny Shakespeare for next-token prediction, with a positional-encoding ablation.",
    details: [
      "BPE tokenizer with vocabulary 500, sinusoidal positional encoding, causal multi-head attention, RMSNorm, and residual MLP blocks.",
      "Validation perplexity 44.48 with positional encoding, 51.49 without it. 524K parameters, 12 epochs, seed 42.",
      "Includes attention heatmaps across layers, heads, and epochs, plus sample text generation.",
    ],
    tags: ["PyTorch", "BPE", "Causal attention", "RMSNorm"],
    href: "https://github.com/manasagnihotri/aml-hw3-tiny-transformer",
  },
  {
    id: "thyroid",
    kicker: "ML pipeline · Flask",
    title: "Non-invasive thyroid detector",
    period: "Public repository",
    summary:
      "A Flask app and machine-learning pipeline over UCI thyroid tabular data. Users enter TSH, TT4, T4U, and FTI; Random Forest, XGBoost, and an ensemble return a prediction.",
    details: [
      "Preprocessing, feature selection, and model comparison across logistic regression, decision tree, Random Forest, and XGBoost.",
      "The Flask app serves predictions from saved Random Forest and XGBoost models, with an ensemble average as the primary result.",
      "The repository documents the tool as educational, not a medical device.",
    ],
    tags: ["Flask", "Random Forest", "XGBoost", "UCI"],
    href: "https://github.com/manasagnihotri/Non-Invasive-Thyroid-Detector",
  },
  {
    id: "vehicle",
    kicker: "Simulation · JavaScript",
    title: "Self-driving car simulation",
    period: "Public repository",
    summary:
      "A browser simulation of cars on a multi-lane road. Sensor rays read the road and traffic, and a neural network drives the cars. The best network can be saved and mutated across a population.",
    details: [
      "Each AI car casts five sensor rays and feeds the readings into a feed-forward network.",
      "A population of 100 cars runs together; the car that travels farthest is kept as the best brain.",
      "Dummy traffic cars share the road, and the network can be visualized beside the simulation.",
    ],
    tags: ["JavaScript", "Canvas", "Neural network", "Sensors"],
    href: "https://github.com/manasagnihotri/Autonomous_Vehicle_Management",
  },
  {
    id: "heart",
    kicker: "Clinical ML · Notebook",
    title: "Heart disease detection",
    period: "Public repository",
    summary:
      "A notebook that predicts heart disease from clinical parameters such as age, chest pain type, resting blood pressure, cholesterol, and exercise stress-test fields.",
    details: [
      "The repository frames the task as predicting whether a patient has heart disease from clinical measurements.",
      "The data dictionary covers features including trestbps, chol, thalach, oldpeak, ca, and thal, with target as the label.",
    ],
    tags: ["Python", "Clinical features", "Classification"],
    href: "https://github.com/manasagnihotri/Heart-Disease-Detection-ML",
  },
];

export const experience = [
  {
    title: "AI Engineer",
    org: "L'Oréal",
    place: "New York, NY",
    period: "Sep 2026 – Dec 2026",
    points: [
      "Designed and developed a hybrid RAG + Text-to-SQL system across 533 processed contract files, integrating semantic retrieval and structured aggregations to answer natural-language legal questions with evidence.",
      "Engineered query routing between clause-level retrieval and validated SQL operations, with input validation and source-coverage checks.",
      "Evaluated 143 contract questions; the hybrid reached an 88.1/100 mean answer score, 4.9 points above standalone Quality RAG.",
    ],
  },
  {
    title: "Data & Automation Intern",
    org: "Port Authority of New York & New Jersey",
    place: "Jersey City, NJ",
    period: "Jun 2026 – Sep 2026",
    points: [
      "Built a centralized Contract Services database, automating recordkeeping and validation workflows across operational contract records.",
      "Maintained fare-collection data workflows and built Power BI and Tableau dashboards for operational monitoring and revenue reporting.",
      "Partnered with Rail Transit stakeholders during PATH's contactless fare-payment transition.",
    ],
  },
  {
    title: "AI/NLP Research Assistant",
    org: "Arinzeh Lab, Columbia University",
    place: "New York, NY",
    period: "Jan 2026 – May 2026",
    points: [
      "Architected an NLP pipeline for 5,000+ biomedical research papers with inconsistent PDF structures.",
      "Built a transformer-based extraction framework using BioBERT and spaCy to identify therapeutic targets and supporting evidence.",
      "Integrated extracted results into SQL and created heatmap visualizations for evidence analysis.",
    ],
  },
  {
    title: "Data & Analytics Intern",
    org: "Sidhman Technologies",
    place: "Nashik, India",
    period: "Jan 2025 – May 2025",
    points: [
      "Developed an automated financial data pipeline to preprocess and validate 1,600+ hybrid mutual fund schemes, reducing manual review effort by 40%.",
      "Implemented a risk-adjusted scoring framework using volatility, Sharpe ratios, and performance consistency.",
      "Optimized SQL queries for volatility and Sharpe ratios, improving portfolio selection accuracy by 25%.",
    ],
  },
  {
    title: "Cloud Data Engineering Intern",
    org: "All India Council for Technical Education (AICTE)",
    place: "Chennai, India",
    period: "Aug 2024 – Dec 2024",
    points: [
      "Centralized 20+ years of global fisheries data using AWS S3, Glue, and Redshift.",
      "Implemented data modeling and quality-control checks to standardize historical records.",
      "Reduced transformation time by 60% through optimized ingestion workflows.",
    ],
  },
  {
    title: "AI & ML Intern",
    org: "Nexus Info",
    place: "Coimbatore, India",
    period: "Dec 2023 – Mar 2024",
    points: [
      "Developed a sales forecasting model using Multiple Linear Regression with 98.5% accuracy.",
      "Performed EDA on revenue and seasonality data to inform model architecture.",
      "Deployed the production model with cross-validation and monitoring via PHP integration.",
    ],
  },
];

export const teaching = [
  {
    title: "Teaching Assistant II — GIS and Spatial Analysis",
    org: "QMSS Department, Columbia University",
    period: "Jan 2026 – Present",
    points: [
      "Facilitate technical labs for a graduate cohort working through spatial data workflows and GIS in social science research.",
      "Mentor students in exploratory spatial data analysis, spatially weighted regressions, and space-time models.",
      "Support R-based spatial packages and data binning methods such as quantile and Jenks natural breaks.",
    ],
  },
  {
    title: "Teaching Assistant — Modeling and Performance Evaluation",
    org: "Computer Science Department, Columbia University",
    period: "Sept 2025 – Dec 2025",
    points: [
      "Managed academic operations and grading for a cohort of 60 students.",
      "Facilitated problem-solving sessions on system architecture efficiency and performance optimization.",
      "Supported discrete and continuous-time Markov chains, birth-death processes, and queueing models.",
    ],
  },
];

export const education = [
  {
    degree: "Master of Science in Data Science",
    school: "Columbia University",
    place: "New York City, NY",
    period: "Aug 2025 – Dec 2026",
    notes:
      "Relevant coursework: Statistics, Exploratory Data Analysis, Applied Machine Learning, Algorithms for Data Science.",
  },
  {
    degree: "Bachelor of Technology in Computer Science and Engineering",
    school: "SRM Institute of Science and Technology",
    place: "Chennai, India",
    period: "Jun 2021 – May 2025",
    notes:
      "Relevant coursework: Database Management, Data Structures, Artificial Intelligence, Machine Learning.",
  },
];

export const skills = [
  {
    title: "LLM & agentic systems",
    items: [
      "RAG",
      "Hybrid retrieval",
      "Text-to-SQL",
      "Agentic query routing",
      "LLM evaluation",
      "Context grounding",
    ],
  },
  {
    title: "Retrieval & NLP",
    items: [
      "Embeddings",
      "BM25",
      "Vector search",
      "BioBERT",
      "spaCy",
      "BGE-small-en-v1.5",
      "Semantic search",
      "Source citations",
    ],
  },
  {
    title: "Frameworks & backend",
    items: [
      "Python",
      "SQL",
      "LangChain",
      "LlamaIndex",
      "Flask",
      "DuckDB",
      "Neo4j",
      "NetworkX",
      "REST APIs",
    ],
  },
  {
    title: "Cloud & data systems",
    items: [
      "AWS S3",
      "AWS Glue",
      "AWS Redshift",
      "Snowflake",
      "ETL/ELT",
      "Data modeling",
      "Input validation",
      "Data quality",
    ],
  },
  {
    title: "Evaluation & reliability",
    items: [
      "Golden datasets",
      "LLM-as-judge",
      "Answer grounding",
      "Citation quality",
      "Coverage checks",
      "Testing",
    ],
  },
];
