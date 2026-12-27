import { useEffect, useRef, useState } from "react";
import { loreals } from "../data/content";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

function useCountUp(target, active, reduced) {
  const [value, setValue] = useState(reduced ? target : 0);

  useEffect(() => {
    if (reduced) {
      setValue(target);
      return undefined;
    }
    if (!active) return undefined;
    const start = performance.now();
    const duration = 900;
    let frame = 0;
    const tick = (now) => {
      const t = Math.min(1, (now - start) / duration);
      const eased = 1 - (1 - t) * (1 - t);
      setValue(Number((target * eased).toFixed(1)));
      if (t < 1) frame = requestAnimationFrame(tick);
    };
    frame = requestAnimationFrame(tick);
    return () => cancelAnimationFrame(frame);
  }, [active, reduced, target]);

  return value.toFixed(1);
}

export default function Results() {
  const reduced = usePrefersReducedMotion();
  const ref = useRef(null);
  const [active, setActive] = useState(false);
  const hybrid = useCountUp(loreals.scores.hybrid, active, reduced);
  const rag = useCountUp(loreals.scores.rag, active, reduced);
  const sql = useCountUp(loreals.scores.sql, active, reduced);

  useEffect(() => {
    const node = ref.current;
    if (!node) return undefined;
    const observer = new IntersectionObserver(
      ([entry]) => {
        if (entry.isIntersecting) setActive(true);
      },
      { threshold: 0.35 }
    );
    observer.observe(node);
    return () => observer.disconnect();
  }, []);

  return (
    <section className="section" id="results" ref={ref}>
      <div className="section-inner">
        <p className="kicker">Evaluation</p>
        <h2>What the routing changed</h2>
        <p className="lede">
          143 contract questions. Hybrid architecture, Manas&apos;s part of the L&apos;Oréal
          capstone. Mean answer score out of 100, with partial credit.
        </p>
        <div className="score-grid">
          <article className="score-card">
            <div className="value">{hybrid}</div>
            <p>Hybrid: Quality RAG + validated SQL</p>
          </article>
          <article className="score-card">
            <div className="value">{rag}</div>
            <p>Quality RAG alone</p>
          </article>
          <article className="score-card">
            <div className="value">{sql}</div>
            <p>Expanded Text-to-SQL</p>
          </article>
        </div>
        <div className="results-notes">
          <p>
            Seven answers improved: four file-inventory questions, two party-role questions, one
            cost-threshold question. The gain over Quality RAG is {loreals.scores.gain} points.
            Hybrid used SQL for 16 questions and RAG for 127. Every executed hybrid SQL operation
            passed a separate source-based numeric check.
          </p>
          <p>
            <span className="limit-label">Limitation. </span>
            A question asking for the “number of PDF files” missed the count filter, took the RAG
            path, and returned 0 instead of 41.
          </p>
        </div>
        <div className="results-notes">
          <p>
            Dataset context from the report: 546 PDFs and 4,287 pages across 9 vendors. After
            conversion, 13 fully redacted contracts were removed, leaving 533 markdown files.
          </p>
          <div>
            <p className="kicker">Team contributions</p>
            <ul className="team-list">
              {loreals.team.map((member) => (
                <li key={member}>{member}</li>
              ))}
            </ul>
          </div>
        </div>
      </div>
    </section>
  );
}
