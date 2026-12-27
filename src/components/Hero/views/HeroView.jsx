import React from "react";
import heroModel from "../models/heroModel";

export default function HeroView() {
  const hero = heroModel.getHeroData();

  return (
    <section id="top" className="relative overflow-hidden bg-ink-950 text-paper-50">
      <div
        className="pointer-events-none absolute inset-0 opacity-40"
        style={{
          backgroundImage:
            "radial-gradient(circle at 12% 18%, rgba(196,120,58,0.28), transparent 32%), radial-gradient(circle at 88% 8%, rgba(90,130,180,0.18), transparent 28%)",
        }}
      />
      <div className="relative mx-auto grid max-w-6xl gap-12 px-6 py-20 md:grid-cols-[1.4fr_0.8fr] md:py-28">
        <div>
          <p className="mb-5 text-xs font-semibold uppercase tracking-[0.18em] text-copper-400">
            {hero.availability}
          </p>
          <h1 className="font-serif text-5xl font-medium tracking-tight text-white md:text-6xl">
            {hero.name}
          </h1>
          <p className="mt-4 text-xl text-paper-100 md:text-2xl">
            {hero.title}
            <span className="text-paper-200"> · {hero.affiliation}</span>
          </p>
          <p className="mt-6 max-w-2xl text-base leading-7 text-paper-200 md:text-lg">
            {hero.bio}
          </p>
          <div className="mt-8 flex flex-wrap gap-3">
            <a
              href={hero.resumeUrl}
              download
              className="focus-ring inline-flex items-center rounded-full bg-copper-500 px-5 py-2.5 text-sm font-semibold text-ink-950 transition hover:bg-copper-400"
            >
              {hero.resumeLabel}
            </a>
            <a
              href="#projects"
              className="focus-ring inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/50"
            >
              View projects
            </a>
            <a
              href={hero.githubUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/50"
            >
              GitHub
            </a>
            <a
              href={hero.linkedinUrl}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring inline-flex items-center rounded-full border border-white/20 px-5 py-2.5 text-sm font-semibold text-white transition hover:border-white/50"
            >
              LinkedIn
            </a>
          </div>
          <p className="mt-6 text-sm text-paper-200">
            {hero.location} ·{" "}
            <a className="underline decoration-white/30 underline-offset-4 hover:decoration-white" href={`mailto:${hero.email}`}>
              {hero.email}
            </a>
          </p>
        </div>

        <aside className="self-end rounded-2xl border border-white/10 bg-white/5 p-6 backdrop-blur-sm">
          <p className="text-xs font-semibold uppercase tracking-[0.16em] text-copper-400">
            At a glance
          </p>
          <dl className="mt-5 space-y-5">
            {hero.highlights.map((item) => (
              <div key={item.label}>
                <dt className="text-xs uppercase tracking-wider text-paper-200">{item.label}</dt>
                <dd className="mt-1 text-base text-white">{item.value}</dd>
              </div>
            ))}
          </dl>
        </aside>
      </div>
    </section>
  );
}
