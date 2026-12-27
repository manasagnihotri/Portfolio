import React from "react";
import educationModel from "../models/educationModel";

export default function EducationView() {
  const educationList = educationModel.getEducation();

  return (
    <section id="education" className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">Education</p>
        <h2 className="section-title mt-3">Columbia MS, finishing December 2026</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {educationList.map((edu) => (
            <article
              key={edu.degree}
              className="rounded-2xl border border-ink-950/10 bg-white p-6 shadow-card md:p-8"
            >
              <p className="text-sm font-medium text-copper-600">{edu.period}</p>
              <h3 className="mt-3 font-serif text-2xl text-ink-950">{edu.degree}</h3>
              <p className="mt-2 text-ink-700">
                {edu.institution} · {edu.location}
              </p>
              <p className="mt-4 text-sm leading-6 text-ink-700">{edu.description}</p>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
