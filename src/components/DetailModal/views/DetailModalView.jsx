import React, { useEffect } from "react";

export default function DetailModalView({ isOpen, type, data, onClose }) {
  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === "Escape") onClose();
    };
    document.addEventListener("keydown", onKey);
    document.body.style.overflow = "hidden";
    return () => {
      document.removeEventListener("keydown", onKey);
      document.body.style.overflow = "";
    };
  }, [isOpen, onClose]);

  if (!isOpen || !data) return null;

  const isExperience = type === "experience";
  const items = isExperience ? data.achievements : data.outcomes;
  const tags = isExperience ? data.technologies : data.skills;

  return (
    <div
      className="fixed inset-0 z-50 flex items-end justify-center bg-ink-950/60 p-0 md:items-center md:p-6"
      onClick={onClose}
      role="presentation"
    >
      <div
        className="max-h-[92vh] w-full overflow-y-auto rounded-t-2xl bg-paper-50 p-6 shadow-card md:max-w-3xl md:rounded-2xl md:p-8"
        onClick={(event) => event.stopPropagation()}
        role="dialog"
        aria-modal="true"
        aria-labelledby="detail-title"
      >
        <div className="flex items-start justify-between gap-4">
          <div>
            <p className="text-xs font-semibold uppercase tracking-[0.14em] text-copper-600">
              {isExperience ? data.period : data.category}
            </p>
            <h2 id="detail-title" className="mt-2 font-serif text-3xl text-ink-950">
              {data.title}
            </h2>
            <p className="mt-2 text-ink-700">
              {isExperience ? `${data.company} · ${data.location}` : data.subtitle}
            </p>
          </div>
          <button
            type="button"
            onClick={onClose}
            className="focus-ring rounded-full border border-ink-950/15 px-3 py-1 text-sm"
            aria-label="Close details"
          >
            Close
          </button>
        </div>

        {data.detailedDescription && (
          <p className="mt-6 text-base leading-7 text-ink-700">{data.detailedDescription}</p>
        )}

        {items && (
          <ul className="mt-6 space-y-3">
            {items.map((item) => (
              <li key={item} className="flex gap-3 text-sm leading-6 text-ink-800">
                <span className="mt-2 h-1.5 w-1.5 flex-shrink-0 rounded-full bg-copper-500" />
                <span>{item}</span>
              </li>
            ))}
          </ul>
        )}

        {tags && (
          <div className="mt-6 flex flex-wrap gap-2">
            {tags.map((tag) => (
              <span key={tag} className="rounded-full bg-paper-100 px-3 py-1 text-xs font-medium text-ink-800">
                {tag}
              </span>
            ))}
          </div>
        )}

        {!isExperience && data.links && (
          <div className="mt-6 flex flex-wrap gap-4">
            {data.links.map((link) => (
              <a
                key={link.url}
                href={link.url}
                target="_blank"
                rel="noopener noreferrer"
                className="focus-ring text-sm font-semibold text-ink-950 underline decoration-copper-500/50 underline-offset-4"
              >
                View on {link.label}
              </a>
            ))}
          </div>
        )}
      </div>
    </div>
  );
}
