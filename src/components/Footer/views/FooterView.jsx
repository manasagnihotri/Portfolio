import React from "react";
import footerModel from "../models/footerModel";

export default function FooterView() {
  const info = footerModel.getFooterInfo();
  const copyright = footerModel.getCopyright();

  return (
    <footer className="border-t border-ink-950/10 bg-paper-50 px-6 py-12">
      <div className="mx-auto grid max-w-6xl gap-10 md:grid-cols-3">
        <div>
          <p className="font-serif text-xl text-ink-950">Manas Agnihotri</p>
          <p className="mt-2 text-sm text-ink-700">AI Engineer · New York, NY</p>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-700">Navigate</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li><a className="hover:text-ink-950" href="#about">About</a></li>
            <li><a className="hover:text-ink-950" href="#experience">Experience</a></li>
            <li><a className="hover:text-ink-950" href="#projects">Projects</a></li>
            <li><a className="hover:text-ink-950" href="#contact">Contact</a></li>
          </ul>
        </div>
        <div>
          <p className="text-xs font-semibold uppercase tracking-[0.14em] text-ink-700">Connect</p>
          <ul className="mt-3 space-y-2 text-sm">
            <li>
              <a className="hover:text-ink-950" href={info.linkedinUrl} target="_blank" rel="noopener noreferrer">
                LinkedIn
              </a>
            </li>
            <li>
              <a className="hover:text-ink-950" href={info.githubUrl} target="_blank" rel="noopener noreferrer">
                GitHub
              </a>
            </li>
            <li>
              <a className="hover:text-ink-950" href={`mailto:${info.email}`}>
                {info.email}
              </a>
            </li>
            <li>
              <a className="hover:text-ink-950" href={info.resumeUrl} download>
                Resume
              </a>
            </li>
          </ul>
        </div>
      </div>
      <p className="mx-auto mt-10 max-w-6xl text-sm text-ink-700">{copyright}</p>
    </footer>
  );
}
