const skillsModel = {
  skillCategories: [
    {
      title: "LLM and agentic systems",
      skills: [
        "RAG",
        "Hybrid Retrieval",
        "Text-to-SQL",
        "Agentic Query Routing",
        "LLM Evaluation",
        "Context Grounding",
      ],
    },
    {
      title: "Retrieval and NLP",
      skills: [
        "Embeddings",
        "BM25",
        "Vector Search",
        "BioBERT",
        "spaCy",
        "BGE-small-en-v1.5",
        "Semantic Search",
        "Source Citations",
      ],
    },
    {
      title: "Frameworks and backend",
      skills: [
        "Python",
        "SQL",
        "LangChain",
        "LlamaIndex",
        "Flask",
        "DuckDB",
        "Neo4j",
        "NetworkX",
        "REST APIs",
        "API Integration",
      ],
    },
    {
      title: "Cloud and data systems",
      skills: [
        "AWS (S3, Glue, Redshift)",
        "Snowflake",
        "ETL/ELT Pipelines",
        "Data Modeling",
        "Input Validation",
        "Data Quality",
        "Power BI",
        "Tableau",
      ],
    },
    {
      title: "Evaluation and reliability",
      skills: [
        "Golden Datasets",
        "LLM-as-Judge",
        "Answer Grounding",
        "Citation Quality",
        "Coverage Checks",
        "Testing",
      ],
    },
  ],

  getSkillCategories() {
    return this.skillCategories;
  },
};

export default skillsModel;
