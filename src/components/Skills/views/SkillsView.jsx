import React from "react";
import skillsModel from "../models/skillsModel";

export default function SkillsView() {
  const skillCategories = skillsModel.getSkillCategories();

  return (
    <section id="skills" className="scroll-mt-24 bg-paper-100 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">Skills</p>
        <h2 className="section-title mt-3">Technical skills</h2>
        <div className="mt-10 grid gap-5 md:grid-cols-2">
          {skillCategories.map((category) => (
            <article
              key={category.title}
              className="rounded-2xl border border-ink-950/10 bg-white p-6 shadow-card"
            >
              <h3 className="font-semibold text-ink-950">{category.title}</h3>
              <div className="mt-4 flex flex-wrap gap-2">
                {category.skills.map((skill) => (
                  <span
                    key={skill}
                    className="rounded-full border border-ink-950/10 bg-paper-50 px-3 py-1 text-sm text-ink-800"
                  >
                    {skill}
                  </span>
                ))}
              </div>
            </article>
          ))}
        </div>
      </div>
    </section>
  );
}
