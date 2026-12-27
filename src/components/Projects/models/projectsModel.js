const projectsModel = {
  projects: [
    {
      title: "Rabbit Hole Ramp",
      category: "LLM application",
      subtitle: "Chrome extension and FastAPI backend",
      description:
        "Chrome extension that detects when browsing drifts from work to distracting sites, snapshots open work tabs, and uses Claude to write a short re-entry summary. One click restores the work session.",
      skills: ["JavaScript", "Chrome MV3", "Python", "FastAPI", "Claude API"],
      detailedDescription:
        "Rabbit Hole Ramp is a Manifest V3 Chrome extension with a FastAPI backend. It tracks browsing locally, detects work-to-distraction transitions, and snapshots open work tabs with short page snippets. The backend sends that context to Claude, which returns a 2–3 sentence summary of what the user was doing and what to do next. One click closes the distraction tabs and restores the work tabs. Browsing data stays in chrome.storage.local. Built with team Hoppers for the Pioneering Minds AI: Grayscale Hackathon 2026, Attention Track.",
      outcomes: [
        "Drift detection for work-to-distraction transitions",
        "AI re-entry summaries generated from saved work-tab context",
        "One-click restore of the work session",
        "Browsing data stored locally in the browser",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/manasagnihotri/Rabbit-Hole-Ramp",
        },
      ],
    },
    {
      title: "Tiny Transformer for Next-Token Prediction",
      category: "Deep learning",
      subtitle: "Applied Machine Learning, COMS 4995",
      description:
        "Decoder-only transformer in PyTorch, trained on Tiny Shakespeare, with a BPE tokenizer, causal multi-head attention, attention visualizations, and a positional-encoding ablation.",
      skills: ["Python", "PyTorch", "Transformers", "NLP"],
      detailedDescription:
        "A PyTorch implementation of a decoder-only transformer for next-token prediction on the Tiny Shakespeare corpus. The project includes a subword BPE tokenizer with a vocabulary of 500, sinusoidal positional encoding, causal multi-head self-attention, and RMSNorm with residual MLP blocks. Training tracks validation perplexity, and attention heatmaps are visualized across layers, heads, and epochs. An ablation study compares the model with and without positional encoding.",
      outcomes: [
        "Validation perplexity of 44.48 with positional encoding, versus 51.49 without",
        "524K parameters, trained for 12 epochs",
        "Attention heatmaps across layers, heads, and training epochs",
        "Fixed seed and saved configs for reproducibility",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/manasagnihotri/aml-hw3-tiny-transformer",
        },
      ],
    },
    {
      title: "From Trees to Neural Networks",
      category: "Machine learning",
      subtitle: "Bank Marketing classification",
      description:
        "Comparison of gradient-boosted trees, logistic regression, and multilayer perceptrons for predicting term-deposit subscription on the UCI Bank Marketing dataset.",
      skills: ["Python", "XGBoost", "scikit-learn", "Jupyter"],
      detailedDescription:
        "Applied Machine Learning homework comparing gradient-boosted trees, logistic regression, and multilayer perceptrons on the UCI Bank Marketing dataset. The task is to predict whether a client subscribes to a term deposit. The notebook drops the duration field because it leaks the target, then covers loss curves, feature importance, parameter sensitivity, architecture comparison, and precision-recall curves.",
      outcomes: [
        "Compared GBDT, logistic regression, and MLP models on the same task",
        "Feature importance and parameter sensitivity analysis",
        "Precision-recall comparison across models",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/manasagnihotri/HW2",
        },
      ],
    },
    {
      title: "Non-Invasive Thyroid Detector",
      category: "Machine learning",
      subtitle: "UCI tabular data and Flask app",
      description:
        "Predicts thyroid disease from hormone measurements using random forest and XGBoost, served through a Flask app with probability bars and risk levels.",
      skills: ["Python", "scikit-learn", "XGBoost", "Flask"],
      detailedDescription:
        "An end-to-end machine learning pipeline on the UCI thyroid dataset: preprocessing, feature selection, and model comparison across logistic regression, decision tree, random forest, and XGBoost. The selected random forest and XGBoost models are served through a Flask app. Users enter four hormone measurements (TSH, TT4, T4U, and FTI) and receive predictions from random forest, XGBoost, and an ensemble of the two, with probability bars and color-coded risk levels.",
      outcomes: [
        "Compared four model families and selected random forest and XGBoost",
        "Flask interface with predictions from three model options",
        "Probability visualization and risk-level interpretation",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/manasagnihotri/Non-Invasive-Thyroid-Detector",
        },
      ],
    },
    {
      title: "OA Text Mining",
      category: "NLP research",
      subtitle: "PubMed pipeline and evidence heatmaps",
      description:
        "Python pipeline that retrieves osteoarthritis abstracts from PubMed, extracts entities and directional relations, and visualizes co-occurrence and effect direction as heatmaps.",
      skills: ["Python", "PubMed", "SQLite", "NLP", "Heatmaps"],
      detailedDescription:
        "A Python pipeline for text mining osteoarthritis literature. It fetches PubMed abstracts into SQLite, splits sentences, recognizes entities, extracts directional relations, and produces co-occurrence and directional heatmaps. A drill-down command returns the PMID and sentence behind a selected pair. The repository documents dictionary matching and heuristic negation as current limitations.",
      outcomes: [
        "PubMed abstract retrieval stored in SQLite",
        "Sentence-level entity and relation extraction",
        "Co-occurrence and directional interaction heatmaps",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/manasagnihotri/oa-text-mining",
        },
      ],
    },
    {
      title: "Self-Driving Car Simulation",
      category: "Simulation",
      subtitle: "Browser neural-network driving",
      description:
        "JavaScript browser simulation of self-driving cars that sense lane borders and traffic, steer with a neural network, and keep the best network in local storage.",
      skills: ["JavaScript", "Canvas", "Neural Networks", "Simulation"],
      detailedDescription:
        "A browser simulation of self-driving cars, written in JavaScript with HTML canvas. Cars use ray sensors to detect road borders and traffic, a feed-forward neural network to choose controls, and a mutation loop across a population of cars. The best network can be saved to or discarded from local storage. A second canvas visualizes the active network.",
      outcomes: [
        "Sensor-driven driving in a multi-lane road simulation",
        "Neural network control with population mutation",
        "Live visualization of the best car's network",
      ],
      links: [
        {
          label: "GitHub",
          url: "https://github.com/manasagnihotri/Autonomous_Vehicle_Management",
        },
      ],
    },
  ],

  getProjects() {
    return this.projects;
  },

  getProjectById(index) {
    return this.projects[index];
  },
};

export default projectsModel;
