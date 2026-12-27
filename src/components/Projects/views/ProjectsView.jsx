import React, { useState } from "react";
import projectsModel from "../models/projectsModel";
import DetailModalView from "../../DetailModal/views/DetailModalView";

export default function ProjectsView() {
  const projects = projectsModel.getProjects();
  const [selectedProject, setSelectedProject] = useState(null);

  return (
    <>
      <section id="projects" className="scroll-mt-24 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="section-kicker">Projects</p>
          <h2 className="section-title mt-3">Selected work, linked to the code</h2>
          <p className="mt-4 max-w-2xl text-ink-700">
            Coursework, hackathon, research, and simulation projects, each linked to its GitHub repository.
          </p>

          <div className="mt-10 grid gap-5 md:grid-cols-2">
            {projects.map((project) => (
              <article
                key={project.title}
                className="flex flex-col rounded-2xl border border-ink-950/10 bg-white p-6 shadow-card"
              >
                <p className="text-xs font-semibold uppercase tracking-[0.14em] text-copper-600">
                  {project.category}
                </p>
                <h3 className="mt-3 font-serif text-2xl text-ink-950">{project.title}</h3>
                <p className="mt-1 text-sm text-ink-700">{project.subtitle}</p>
                <p className="mt-4 flex-1 text-sm leading-6 text-ink-700 md:text-base">
                  {project.description}
                </p>
                <div className="mt-5 flex flex-wrap gap-2">
                  {project.skills.map((skill) => (
                    <span
                      key={skill}
                      className="rounded-full bg-paper-100 px-3 py-1 text-xs font-medium text-ink-800"
                    >
                      {skill}
                    </span>
                  ))}
                </div>
                <div className="mt-6 flex flex-wrap items-center gap-4">
                  {project.links?.map((link) => (
                    <a
                      key={link.url}
                      href={link.url}
                      target="_blank"
                      rel="noopener noreferrer"
                      className="focus-ring text-sm font-semibold text-ink-950 underline decoration-copper-500/50 underline-offset-4"
                    >
                      {link.label}
                    </a>
                  ))}
                  <button
                    type="button"
                    onClick={() => setSelectedProject(project)}
                    className="focus-ring text-sm font-semibold text-ink-700"
                  >
                    Details
                  </button>
                </div>
              </article>
            ))}
          </div>
        </div>
      </section>

      <DetailModalView
        isOpen={!!selectedProject}
        type="project"
        data={selectedProject}
        onClose={() => setSelectedProject(null)}
      />
    </>
  );
}
