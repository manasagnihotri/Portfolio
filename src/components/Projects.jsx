import { projects } from "../data/content";

export default function Projects() {
  return (
    <section className="section" id="projects">
      <div className="section-inner">
        <p className="kicker">Selected work</p>
        <h2>Shorter case studies</h2>
        <p className="lede">
          Research, coursework, and public repositories. Descriptions follow the resume or the
          repository itself.
        </p>
        <div className="project-list">
          {projects.map((project) => (
            <article className="project" key={project.id}>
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
                {project.note && <p>{project.note}</p>}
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
