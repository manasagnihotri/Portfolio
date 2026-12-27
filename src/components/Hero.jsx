import ParticleWave from "./ParticleWave";
import { profile } from "../data/content";

export default function Hero() {
  return (
    <section className="hero" id="top">
      <ParticleWave />
      <div className="hero-inner">
        <p className="kicker">AI Engineer · Columbia</p>
        <h1>The AI engineer who routes each question to the right system.</h1>
        <p className="hero-copy">
          Hybrid retrieval and Text-to-SQL for L&apos;Oréal&apos;s legal contracts, plus NLP
          pipelines over research literature.
        </p>
        <div className="hero-actions">
          <a className="btn btn-solid" href="#work">
            See the L&apos;Oréal system →
          </a>
          <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
            GitHub →
          </a>
          <a className="btn btn-orange" href={profile.resume} download>
            Download resume
          </a>
        </div>
        <div className="hero-meta">
          <span>M.S. Data Science, Columbia</span>
          <span>AI Engineer</span>
          <span>{profile.location}</span>
        </div>
      </div>
    </section>
  );
}
