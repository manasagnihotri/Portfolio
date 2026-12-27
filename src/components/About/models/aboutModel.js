const aboutModel = {
  description: {
    intro:
      "I am finishing an MS in Data Science at Columbia University and looking for full-time roles where I can ship reliable AI and data systems. My work sits at the intersection of retrieval, structured querying, and the data foundations those systems depend on.",
    detail:
      "At L'Oréal I designed a hybrid RAG and Text-to-SQL system for contract questions. I have also built NLP pipelines over biomedical papers, taught graduate GIS and performance-evaluation courses at Columbia, and worked on financial analytics, cloud data engineering, and sales forecasting.",
  },

  highlights: [
    {
      title: "LLM and retrieval systems",
      description:
        "Hybrid RAG, Text-to-SQL, query routing, and evaluation with grounding and coverage checks.",
    },
    {
      title: "NLP for research literature",
      description:
        "Pipelines over 5,000+ biomedical papers, using BioBERT and spaCy to extract therapeutic targets and supporting evidence.",
    },
    {
      title: "Data engineering and automation",
      description:
        "Contract databases, validation workflows, dashboards, and AWS pipelines with S3, Glue, and Redshift.",
    },
  ],

  getAboutData() {
    return {
      description: this.description,
      highlights: this.highlights,
    };
  },
};

export default aboutModel;
