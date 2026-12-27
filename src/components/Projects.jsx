import { loreals, projects } from "../data/content";

const overview = [
  {
    id: "loreal",
    kicker: "Capstone · L'Oréal",
    period: loreals.period,
    title: loreals.title,
    summary:
      "A hybrid system that routes clause questions to Quality RAG and supported counts to validated SQL across 533 contract files.",
    details: [
      "Manas designed the hybrid architecture for the Columbia University capstone.",
      "Clause questions retrieve 256-token chunks with BGE-small-en-v1.5, semantic search, and BM25.",
      "Supported counts run as read-only queries over DuckDB, with coverage notes on the files included.",
    ],
    tags: ["Hybrid RAG", "Text-to-SQL", "DuckDB", "Query routing"],
    href: null,
  },
  ...projects,
];

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-inner">
        <p className="kicker">Selected work</p>
        <h2>Projects</h2>
        <p className="lede">
          Capstone systems, research pipelines, coursework models, and smaller builds.
        </p>
        <div className="project-list">
          {overview.map((project) => (
            <article
              className="project"
              key={project.id}
              tabIndex={0}
              data-sound="project"
              data-sound-focus="project"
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
                <div className="tags">
                  {project.tags.map((tag) => (
                    <span className="tag" key={tag}>
                      {tag}
                    </span>
                  ))}
                </div>
                {project.href && (
                  <p style={{ marginTop: 16 }}>
                    <a className="btn btn-ghost" href={project.href} target="_blank" rel="noreferrer">
                      View repository →
                    </a>
                  </p>
                )}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
