import { useEffect, useRef, useState } from "react";
import { loreals } from "../data/content";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

export default function LorealOpen() {
  const reduced = usePrefersReducedMotion();
  const sceneRef = useRef(null);
  const [progress, setProgress] = useState(reduced ? 1 : 0);

  useEffect(() => {
    if (reduced) return undefined;
    const node = sceneRef.current;
    if (!node) return undefined;

    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const sticky = node.querySelector(".open-sticky");
      const stickyHeight = sticky ? sticky.offsetHeight : window.innerHeight;
      const total = Math.max(node.offsetHeight - stickyHeight, 1);
      const traveled = Math.min(Math.max(-rect.top, 0), total);
      setProgress(traveled / total);
    };

    onScroll();
    window.addEventListener("scroll", onScroll, { passive: true });
    window.addEventListener("resize", onScroll);
    return () => {
      window.removeEventListener("scroll", onScroll);
      window.removeEventListener("resize", onScroll);
    };
  }, [reduced]);

  return (
    <section
      className={`loreal-open${reduced ? " is-static" : ""}`}
      id="work"
      ref={sceneRef}
      style={{ "--open": progress }}
    >
      <div className="open-sticky">
        <article className="open-card">
          <p className="kicker">Case study · L&apos;Oréal</p>
          <h2>{loreals.title}</h2>
          <p>
            As an AI Engineer at L&apos;Oréal, I designed a hybrid architecture across 533 markdown
            files and 9 vendors. A router sends clause questions to Quality RAG and supported counts
            to validated SQL.
          </p>
          <div className="open-preview" aria-hidden="true">
            <span>Question</span>
            <span>Router</span>
            <span>Quality RAG</span>
            <span>Validated SQL</span>
          </div>
        </article>
      </div>
    </section>
  );
}
