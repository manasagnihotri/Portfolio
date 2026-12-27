import React, { useEffect, useState } from "react";
import navigationModel from "../models/navigationModel";
import navigationController from "../controllers/navigationController";

export default function NavigationView() {
  const navItems = navigationModel.getNavItems();
  const socialLinks = navigationModel.getSocialLinks();
  const resumeUrl = navigationModel.getResumeUrl();
  const [open, setOpen] = useState(false);
  const [pendingSection, setPendingSection] = useState(null);

  const handleNav = (id) => {
    setOpen(false);
    setPendingSection(id);
  };

  useEffect(() => {
    if (!pendingSection || open) return undefined;
    const sectionId = pendingSection;
    const timer = window.setTimeout(() => {
      navigationController.handleNavClick(sectionId);
      setPendingSection(null);
    }, 50);
    return () => window.clearTimeout(timer);
  }, [pendingSection, open]);

  return (
    <header className="sticky top-0 z-50 border-b border-ink-950/10 bg-paper-50/90 backdrop-blur">
      <div className="mx-auto flex max-w-6xl items-center justify-between px-6 py-4">
        <button
          type="button"
          onClick={() => {
            setOpen(false);
            window.scrollTo({ top: 0, behavior: "smooth" });
          }}
          className="focus-ring font-serif text-lg text-ink-950"
        >
          Manas Agnihotri
        </button>

        <nav className="hidden items-center gap-6 lg:flex" aria-label="Primary">
          {navItems.map((item) => (
            <button
              key={item.id}
              type="button"
              onClick={() => handleNav(item.id)}
              className="focus-ring text-sm font-medium text-ink-700 transition hover:text-ink-950"
            >
              {item.label}
            </button>
          ))}
        </nav>

        <div className="hidden items-center gap-3 lg:flex">
          {socialLinks.map((link) => (
            <a
              key={link.name}
              href={link.url}
              target="_blank"
              rel="noopener noreferrer"
              className="focus-ring text-sm font-medium text-ink-700 hover:text-ink-950"
            >
              {link.name}
            </a>
          ))}
          <a
            href={resumeUrl}
            download
            className="focus-ring rounded-full bg-ink-950 px-4 py-2 text-sm font-semibold text-paper-50 hover:bg-ink-800"
          >
            Resume
          </a>
        </div>

        <button
          type="button"
          className="focus-ring rounded-md border border-ink-950/15 px-3 py-2 text-sm font-medium lg:hidden"
          aria-expanded={open}
          aria-controls="mobile-nav"
          onClick={() => setOpen((value) => !value)}
        >
          {open ? "Close" : "Menu"}
        </button>
      </div>

      {open && (
        <div id="mobile-nav" className="border-t border-ink-950/10 px-6 py-4 lg:hidden">
          <div className="flex flex-col gap-3">
            {navItems.map((item) => (
              <button
                key={item.id}
                type="button"
                onClick={() => handleNav(item.id)}
                className="focus-ring py-1 text-left text-base font-medium text-ink-800"
              >
                {item.label}
              </button>
            ))}
            {socialLinks.map((link) => (
              <a
                key={link.name}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring py-1 text-base font-medium text-ink-800"
              >
                {link.name}
              </a>
            ))}
            <a
              href={resumeUrl}
              download
              className="focus-ring mt-2 inline-flex w-fit rounded-full bg-ink-950 px-4 py-2 text-sm font-semibold text-paper-50"
            >
              Download Resume
            </a>
          </div>
        </div>
      )}
    </header>
  );
}
