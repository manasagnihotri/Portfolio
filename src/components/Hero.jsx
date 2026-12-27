import ParticleWave from "./ParticleWave";
import { profile } from "../data/content";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <ParticleWave />
      <div className="hero-inner">
        <p className="kicker">AI Engineer · Columbia University</p>
        <h1>{profile.name}</h1>
        <p className="hero-copy">
          {"I'm looking for a full-time role as an AI Engineer, Data Scientist, or Data Analyst. Graduated from Columbia University, December 2026."}
        </p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#projects">
            See the projects →
          </a>
          <a
            className="btn btn-ghost"
            href={profile.github}
            target="_blank"
            rel="noreferrer"
            data-sound="github"
          >
            GitHub →
          </a>
          <a className="btn btn-orange" href={profile.resume} download data-sound="resume">
            Download resume
          </a>
        </div>
        <div className="hero-meta">
          <span>M.S. Data Science, Columbia University</span>
          <span>AI Engineer</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  );
}
