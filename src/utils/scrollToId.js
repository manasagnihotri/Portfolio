export default function scrollToId(id, { instant = false } = {}) {
  const target = document.getElementById(id);
  if (!target) return;
  const reduced = window.matchMedia("(prefers-reduced-motion: reduce)").matches;
  const top = target.getBoundingClientRect().top + window.scrollY - 12;
  window.scrollTo({ top, behavior: instant || reduced ? "auto" : "smooth" });
}
