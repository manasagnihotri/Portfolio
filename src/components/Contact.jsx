import { profile } from "../data/content";

export default function Contact() {
  return (
    <section className="section" id="contact">
      <div className="section-inner">
        <p className="kicker">Contact</p>
        <h2>Write if the work is a fit</h2>
        <p className="lede">
          Open to AI Engineer, Data Scientist, or Data Analyst roles. Email is the fastest path.
        </p>
        <div className="contact-row">
          <a className="btn btn-solid" href={`mailto:${profile.email}`}>
            {profile.email}
          </a>
          <a className="btn btn-ghost" href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn →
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
      </div>
    </section>
  );
}

export function Footer() {
  return (
    <footer className="site-footer">
      Manas Agnihotri · AI Engineer · Columbia University MS Data Science
    </footer>
  );
}
