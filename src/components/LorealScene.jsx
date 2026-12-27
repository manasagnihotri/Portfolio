import { useEffect, useMemo, useRef, useState } from "react";
import { loreals } from "../data/content";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const CLAUSE_STEPS = [
  {
    kicker: "01 · Question",
    title: "A legal question arrives",
    body: "“What does the termination clause require?” The panel stays pinned. Scrolling changes what it shows, and the orange trace draws around it.",
  },
  {
    kicker: "02 · Router",
    title: "The router reads the question",
    body: "Clause questions need the contract language itself. The hybrid sends this one toward Quality RAG rather than a count over the file inventory.",
  },
  {
    kicker: "03 · Retrieval",
    title: "The clause takes Quality RAG",
    body: "Chunks of 256 tokens with 64-token overlap, BGE-small-en-v1.5 embeddings, semantic search plus BM25. Gemini 2.5 Flash answers from the assembled passages.",
  },
  {
    kicker: "04 · Sources",
    title: "The answer comes back with passages",
    body: "Quality RAG returns the clause explanation with source references so a reviewer can check the wording against the contracts.",
  },
];

const COUNT_STEPS = [
  {
    kicker: "01 · Question",
    title: "A count question arrives",
    body: "“How many PDF files are in folder 05?” Inventory questions need the complete file list, not the passages that happen to rank highest.",
  },
  {
    kicker: "02 · Router",
    title: "The router checks for a supported count",
    body: "If the question matches a supported operation, the hybrid checks arguments and coverage before any SQL runs.",
  },
  {
    kicker: "03 · SQL",
    title: "The count takes validated SQL",
    body: "A prewritten read-only query runs over DuckDB. File inventories and party-role counts use records that passage retrieval can miss.",
  },
  {
    kicker: "04 · Coverage",
    title: "The count comes back with coverage notes",
    body: "If some files are unreadable or missing the needed fields, the answer states which files the result covers.",
  },
];

function ArchitecturePanel({ mode, step }) {
  const clause = mode === "clause";
  const question = clause ? loreals.clauseQuestion : loreals.countQuestion;
  const routeLabel = step < 2 ? "Route pending" : clause ? "RAG route" : "SQL route";

  return (
    <div className="arch-panel">
      <div className="arch-head">
        <span>Hybrid architecture</span>
        <span>{routeLabel}</span>
      </div>
      <div className="question-bar">{step === 0 ? "Waiting for the question…" : question}</div>
      <div className="arch-flow">
        <div className={`node${step >= 0 ? " active" : ""}`}>
          <strong>Question</strong>
          <small>{step === 0 ? "Arriving" : "Received"}</small>
        </div>
        <div className={`flow-line${step >= 1 ? " live" : ""}`} />
        <div className={`node${step >= 1 ? " active" : ""}`}>
          <strong>Router</strong>
          <small>{step < 1 ? "Idle" : step === 1 ? "Waiting" : clause ? "Clause path" : "Count path"}</small>
        </div>
      </div>
      <div className="paths" style={{ marginTop: 28 }}>
        <div className={`node${step >= 2 && clause ? " active" : ""}${step >= 2 && !clause ? " dim" : ""}`}>
          <strong>Quality RAG</strong>
          <small>256-token chunks · BGE-small · semantic + BM25</small>
        </div>
        <div className={`node${step >= 2 && !clause ? " active" : ""}${step >= 2 && clause ? " dim" : ""}`}>
          <strong>Validated SQL</strong>
          <small>DuckDB · coverage checks · read-only queries</small>
        </div>
      </div>
      {step >= 3 && (
        <div className="answer-card">
          <p className="kicker">{clause ? "Answer · sources attached" : "Answer · coverage attached"}</p>
          <p>
            {clause
              ? "The termination clause is answered from retrieved contract passages, with source references a reviewer can open."
              : "The inventory count is returned from DuckDB, with a note on which files the result covers."}
          </p>
        </div>
      )}
    </div>
  );
}

function Trace({ progress }) {
  const pathRef = useRef(null);
  const [length, setLength] = useState(0);

  useEffect(() => {
    const measure = () => {
      if (pathRef.current) setLength(pathRef.current.getTotalLength());
    };
    measure();
    window.addEventListener("resize", measure);
    return () => window.removeEventListener("resize", measure);
  }, []);

  const drawn = Math.max(0.04, Math.min(1, progress));

  return (
    <svg className="trace-svg" viewBox="0 0 640 520" preserveAspectRatio="none" aria-hidden="true">
      <path
        ref={pathRef}
        d="M28 28 H612 V492 H28 V28"
        fill="none"
        stroke="#E8781E"
        strokeWidth="1.6"
        strokeDasharray={length || 1}
        strokeDashoffset={(length || 1) * (1 - drawn)}
      />
      <circle cx="612" cy={28 + 464 * drawn} r="5" fill="#070707" stroke="#E8781E" strokeWidth="1.6" />
    </svg>
  );
}

export default function LorealScene() {
  const reduced = usePrefersReducedMotion();
  const sceneRef = useRef(null);
  const [mode, setMode] = useState("clause");
  const [progress, setProgress] = useState(0);

  const steps = mode === "clause" ? CLAUSE_STEPS : COUNT_STEPS;
  const step = Math.min(3, Math.floor(progress * 4));
  const current = steps[step];

  useEffect(() => {
    if (reduced) return undefined;
    const node = sceneRef.current;
    if (!node) return undefined;

    const onScroll = () => {
      const rect = node.getBoundingClientRect();
      const sticky = node.querySelector(".pin-sticky");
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

  const switcher = useMemo(
    () => (
      <div className="question-switch" role="group" aria-label="Question type">
        <button
          type="button"
          className="chip"
          aria-pressed={mode === "clause"}
          onClick={() => setMode("clause")}
        >
          Clause question
        </button>
        <button
          type="button"
          className="chip"
          aria-pressed={mode === "count"}
          onClick={() => setMode("count")}
        >
          Count question
        </button>
      </div>
    ),
    [mode]
  );

  if (reduced) {
    return (
      <section className="pin-static" id="work">
        <div className="section-inner">
          <p className="kicker">{loreals.kicker}</p>
          <h2>{loreals.title}</h2>
          <p className="lede">
            Manas designed the hybrid architecture for a six-person Columbia capstone. A router
            sends clause questions to Quality RAG and supported counts to validated SQL over
            DuckDB. Dataset: 533 markdown files after removing fully redacted contracts, across 9
            vendors.
          </p>
          {switcher}
          {steps.map((item, index) => (
            <div className="static-step" key={item.kicker}>
              <div>
                <p className="step-index">{item.kicker}</p>
                <h2>{item.title}</h2>
                <p>{item.body}</p>
              </div>
              <ArchitecturePanel mode={mode} step={index} />
            </div>
          ))}
        </div>
      </section>
    );
  }

  return (
    <section className="pin-scene" id="work" ref={sceneRef}>
      <div className="pin-sticky">
        <div className="pin-copy">
          <p className="kicker">{loreals.kicker} · L&apos;Oréal capstone</p>
          <p className="step-index">{current.kicker}</p>
          <h2>{current.title}</h2>
          <p>{current.body}</p>
          {switcher}
        </div>
        <div className="arch-wrap">
          <ArchitecturePanel mode={mode} step={step} />
          <Trace progress={progress} />
        </div>
      </div>
    </section>
  );
}
