import { useState } from "react";
import { profile } from "../data/content";

const links = [
  { href: "#projects", label: "Work" },
  { href: "#experience", label: "Experience" },
  { href: "#about", label: "About" },
];

export default function Nav() {
  const [open, setOpen] = useState(false);

  const close = () => setOpen(false);

  const goTo = (event, href) => {
    if (!href.startsWith("#")) return;
    event.preventDefault();
    close();
    const id = href.slice(1);
    const target = document.getElementById(id);
    if (!target) return;
    const top = target.getBoundingClientRect().top + window.scrollY - 76;
    const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
    window.scrollTo({ top, behavior: reduced ? "auto" : "smooth" });
  };

  return (
    <header className="site-nav">
      <a className="nav-name" href="#top" onClick={close}>
        {profile.name}
      </a>
      <nav className="nav-links" aria-label="Primary">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={(event) => goTo(event, link.href)}>
            {link.label}
          </a>
        ))}
      </nav>
      <div className="nav-actions">
        <a className="btn btn-ghost" href={profile.github} target="_blank" rel="noreferrer">
          GitHub
        </a>
        <a className="btn btn-solid" href={profile.resume} download>
          Resume →
        </a>
        <button
          className="menu-toggle"
          type="button"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>
      <nav id="mobile-nav" className={`mobile-nav${open ? " open" : ""}`} aria-label="Mobile">
        {links.map((link) => (
          <a key={link.href} href={link.href} onClick={(event) => goTo(event, link.href)}>
            {link.label}
          </a>
        ))}
        <a href={profile.github} target="_blank" rel="noreferrer" onClick={close}>
          GitHub
        </a>
        <a href={profile.linkedin} target="_blank" rel="noreferrer" onClick={close}>
          LinkedIn
        </a>
      </nav>
    </header>
  );
}
