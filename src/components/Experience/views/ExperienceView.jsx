import React, { useState } from "react";
import experienceModel from "../models/experienceModel";
import DetailModalView from "../../DetailModal/views/DetailModalView";

export default function ExperienceView() {
  const experiences = experienceModel.getExperiences();
  const [selectedExperience, setSelectedExperience] = useState(null);

  return (
    <>
      <section id="experience" className="scroll-mt-24 bg-paper-100 px-6 py-20">
        <div className="mx-auto max-w-6xl">
          <p className="section-kicker">Experience</p>
          <h2 className="section-title mt-3">Industry, research, teaching, and internships</h2>
          <p className="mt-4 max-w-2xl text-ink-700">
            AI engineering, data, NLP, and teaching work, listed from newest to oldest.
          </p>

          <ol className="mt-10 space-y-5">
            {experiences.map((exp) => (
              <li key={`${exp.company}-${exp.period}`}>
                <article className="rounded-2xl border border-ink-950/10 bg-white p-6 shadow-card md:p-8">
                  <div className="flex flex-col gap-3 md:flex-row md:items-start md:justify-between">
                    <div>
                      <h3 className="font-serif text-2xl text-ink-950">{exp.title}</h3>
                      <p className="mt-1 text-ink-700">
                        {exp.company} · {exp.location}
                      </p>
                    </div>
                    <p className="text-sm font-medium text-copper-600">{exp.period}</p>
                  </div>
                  <ul className="mt-5 space-y-3">
                    {exp.achievements.map((achievement) => (
                      <li key={achievement} className="flex gap-3 text-sm leading-6 text-ink-700 md:text-base">
                        <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-copper-500" />
                        <span>{achievement}</span>
                      </li>
                    ))}
                  </ul>
                  <button
                    type="button"
                    onClick={() => setSelectedExperience(exp)}
                    className="focus-ring mt-5 text-sm font-semibold text-ink-950 underline decoration-copper-500/50 underline-offset-4"
                  >
                    Role details
                  </button>
                </article>
              </li>
            ))}
          </ol>
        </div>
      </section>

      <DetailModalView
        isOpen={!!selectedExperience}
        type="experience"
        data={selectedExperience}
        onClose={() => setSelectedExperience(null)}
      />
    </>
  );
}
