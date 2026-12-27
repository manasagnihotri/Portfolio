import React from "react";
import aboutModel from "../models/aboutModel";

export default function AboutView() {
  const aboutData = aboutModel.getAboutData();

  return (
    <section id="about" className="scroll-mt-24 px-6 py-20">
      <div className="mx-auto max-w-6xl">
        <p className="section-kicker">About</p>
        <h2 className="section-title mt-3">Building systems that can show their work</h2>
        <div className="mt-8 grid gap-10 lg:grid-cols-[1.1fr_0.9fr]">
          <div className="space-y-5 text-base leading-7 text-ink-700 md:text-lg">
            <p>{aboutData.description.intro}</p>
            <p>{aboutData.description.detail}</p>
          </div>
          <div className="grid gap-4">
            {aboutData.highlights.map((highlight) => (
              <article
                key={highlight.title}
                className="rounded-2xl border border-ink-950/10 bg-white p-5 shadow-card"
              >
                <h3 className="font-semibold text-ink-950">{highlight.title}</h3>
                <p className="mt-2 text-sm leading-6 text-ink-700">{highlight.description}</p>
              </article>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
