import { useState } from "react";
import { loreals, projects } from "../data/content";

const overview = [
  {
    id: "loreal",
    kicker: "Case study · L'Oréal",
    period: loreals.period,
    title: loreals.title,
    summary:
      "A hybrid system that routes clause questions to Quality RAG and supported counts to validated SQL across 533 contract files.",
    details: [
      "As an AI Engineer at L'Oréal, I designed the hybrid architecture.",
      "Clause questions retrieve 256-token chunks with BGE-small-en-v1.5, semantic search, and BM25.",
      "Supported counts run as read-only queries over DuckDB, with coverage notes on the files included.",
    ],
    tags: ["Hybrid RAG", "Text-to-SQL", "DuckDB", "Query routing"],
    href: loreals.caseStudy,
    hrefLabel: "Read the case study →",
    size: "feature",
  },
  ...projects.map((project) => ({
    ...project,
    hrefLabel: project.href ? "View repository →" : null,
    size:
      project.id === "arinzeh" || project.id === "transformer" || project.id === "rabbit"
        ? "feature"
        : "compact",
  })),
];

const ARINZEH_STEPS = [
  {
    id: "pdf",
    label: "PDF extraction",
    body: "The pipeline starts with 5,000+ biomedical papers whose PDF structures are inconsistent. Extraction turns those varied layouts into research-ready scientific text.",
  },
  {
    id: "nlp",
    label: "BioBERT and spaCy",
    body: "BioBERT and spaCy identify therapeutic targets and trace the supporting evidence across the collection.",
  },
  {
    id: "sql",
    label: "SQL",
    body: "Extracted results load into a SQL evidence store so the targets and supporting passages can be queried.",
  },
  {
    id: "heatmaps",
    label: "Heatmaps",
    body: "Heatmap views of therapeutic targets support querying and interpretation of the evidence.",
  },
];

function isInteractiveTarget(target) {
  return Boolean(target.closest("a, button, input, textarea, select, summary"));
}

function ArinzehPipeline() {
  const [open, setOpen] = useState(false);
  const [step, setStep] = useState(0);
  const current = ARINZEH_STEPS[step];

  return (
    <div className="project-interactive">
      <button
        className="btn btn-ghost"
        type="button"
        aria-expanded={open}
        onClick={() => setOpen((value) => !value)}
      >
        {open ? "Hide the pipeline" : "Show the pipeline"}
      </button>
      {open && (
        <div className="pipeline-panel">
          <div className="pipeline-steps" role="tablist" aria-label="Arinzeh Lab pipeline">
            {ARINZEH_STEPS.map((item, index) => (
              <button
                key={item.id}
                className={`pipeline-step${index === step ? " is-active" : ""}`}
                type="button"
                role="tab"
                aria-selected={index === step}
                onClick={() => setStep(index)}
              >
                <span>{String(index + 1).padStart(2, "0")}</span>
                {item.label}
              </button>
            ))}
          </div>
          <p className="pipeline-copy">{current.body}</p>
        </div>
      )}
    </div>
  );
}

function TransformerViews() {
  const [view, setView] = useState("perplexity");

  return (
    <div className="project-interactive">
      <div className="view-switch" role="tablist" aria-label="Tiny Transformer views">
        <button
          className={`view-switch-btn${view === "perplexity" ? " is-active" : ""}`}
          type="button"
          role="tab"
          aria-selected={view === "perplexity"}
          onClick={() => setView("perplexity")}
        >
          Perplexity
        </button>
        <button
          className={`view-switch-btn${view === "attention" ? " is-active" : ""}`}
          type="button"
          role="tab"
          aria-selected={view === "attention"}
          onClick={() => setView("attention")}
        >
          Attention
        </button>
      </div>
      {view === "perplexity" ? (
        <div className="transformer-panel">
          <p>
            Validation perplexity is 44.48 with positional encoding and 51.49 without it, after 12
            epochs on Tiny Shakespeare. The model has 524K parameters. Seed 42.
          </p>
          <img
            src="/transformer/ablation_comparison.png"
            alt="Validation perplexity with and without positional encoding across training epochs"
          />
        </div>
      ) : (
        <div className="transformer-panel">
          <p>
            Attention heatmaps from the final epoch, across both layers and all four heads. Causal
            masking keeps each query from attending to later tokens.
          </p>
          <img
            src="/transformer/attention_grid.png"
            alt="Attention heatmaps for both layers and four heads at the final epoch"
          />
        </div>
      )}
    </div>
  );
}

function ProjectCard({ project }) {
  const primaryHref = project.href;
  const usefulTabStop = Boolean(primaryHref);

  const openPrimary = () => {
    if (!primaryHref) return;
    window.open(primaryHref, "_blank", "noopener,noreferrer");
  };

  return (
    <article
      className={`project project-${project.size}`}
      tabIndex={usefulTabStop ? 0 : undefined}
      data-sound="project"
      data-sound-focus="project"
      onClick={(event) => {
        if (!primaryHref || isInteractiveTarget(event.target)) return;
        openPrimary();
      }}
      onKeyDown={(event) => {
        if (event.key !== "Enter" && event.key !== " ") return;
        if (isInteractiveTarget(event.target) && event.target !== event.currentTarget) return;
        if (!primaryHref) return;
        event.preventDefault();
        openPrimary();
      }}
    >
      <div>
        <p className="kicker">{project.kicker}</p>
        <p className="lede" style={{ marginTop: 10 }}>
          {project.period}
        </p>
      </div>
      <div>
        <h3>{project.title}</h3>
        <p>{project.summary}</p>
        <ul>
          {project.details.map((detail) => (
            <li key={detail}>{detail}</li>
          ))}
        </ul>
        {project.id === "arinzeh" && <ArinzehPipeline />}
        {project.id === "transformer" && <TransformerViews />}
        <div className="tags">
          {project.tags.map((tag) => (
            <span className="tag" key={tag}>
              {tag}
            </span>
          ))}
        </div>
        {project.href && (
          <p className="project-links">
            <a className="btn btn-ghost" href={project.href} target="_blank" rel="noreferrer">
              {project.hrefLabel}
            </a>
          </p>
        )}
      </div>
    </article>
  );
}

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-inner">
        <p className="kicker">Selected work</p>
        <h2>Projects</h2>
        <p className="lede">
          Case studies, research pipelines, coursework models, and smaller builds.
        </p>
        <div className="project-list">
          {overview.map((project) => (
            <ProjectCard project={project} key={project.id} />
          ))}
        </div>
      </div>
    </section>
  );
}
