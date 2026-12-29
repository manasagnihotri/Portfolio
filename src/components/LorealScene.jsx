import { useEffect, useRef, useState } from "react";
import { loreals } from "../data/content";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

const CLAUSE_STEPS = [
  {
    kicker: "01 · Question",
    title: "A legal question arrives",
    body: "“What does the termination clause require?”",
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
    kicker: "05 · Question",
    title: "A count question arrives",
    body: "“How many PDF files are in folder 05?” Inventory questions need the complete file list, not the passages that happen to rank highest.",
  },
  {
    kicker: "06 · Router",
    title: "The router checks for a supported count",
    body: "If the question matches a supported operation, the hybrid checks arguments and coverage before any SQL runs.",
  },
  {
    kicker: "07 · SQL",
    title: "The count takes validated SQL",
    body: "A prewritten read-only query runs over DuckDB. File inventories and party-role counts use records that passage retrieval can miss.",
  },
  {
    kicker: "08 · Coverage",
    title: "The count comes back with coverage notes",
    body: "If some files are unreadable or missing the needed fields, the answer states which files the result covers.",
  },
];

const BEATS = 9;

function RouteFork({ step, clause }) {
  const routed = step >= 2;
  const ragLive = routed && clause;
  const sqlLive = routed && !clause;

  return (
    <>
      <svg className="route-fork route-fork-desktop" viewBox="0 0 88 168" aria-hidden="true">
        <path
          className={`fork-path${ragLive ? " live" : ""}`}
          d="M4 84 C 34 84, 42 36, 84 36"
          fill="none"
        />
        <path
          className={`fork-path${sqlLive ? " live" : ""}`}
          d="M4 84 C 34 84, 42 132, 84 132"
          fill="none"
        />
        {ragLive && <circle className="fork-dot" r="3.5" cx="84" cy="36" />}
        {sqlLive && <circle className="fork-dot" r="3.5" cx="84" cy="132" />}
      </svg>
      <svg className="route-fork route-fork-mobile" viewBox="0 0 200 40" aria-hidden="true">
        <path
          className={`fork-path${ragLive ? " live" : ""}`}
          d="M100 0 V14 H36 V40"
          fill="none"
        />
        <path
          className={`fork-path${sqlLive ? " live" : ""}`}
          d="M100 0 V14 H164 V40"
          fill="none"
        />
        {ragLive && <circle className="fork-dot" r="3.5" cx="36" cy="40" />}
        {sqlLive && <circle className="fork-dot" r="3.5" cx="164" cy="40" />}
      </svg>
    </>
  );
}

function ArchitecturePanel({ mode, step }) {
  const clause = mode === "clause";
  const question = clause ? loreals.clauseQuestion : loreals.countQuestion;
  const routeLabel = step < 2 ? "Route pending" : clause ? "RAG route" : "SQL route";
  const routed = step >= 2;

  return (
    <div className="arch-panel">
      <div className="arch-head">
        <span>Hybrid architecture</span>
        <span>{routeLabel}</span>
      </div>
      <div className="question-bar">{step === 0 ? "Waiting for the question…" : question}</div>
      <div className="route-map">
        <div className={`node route-question${step >= 0 ? " active" : ""}`}>
          <strong>Question</strong>
          <small>{step === 0 ? "Arriving" : "Received"}</small>
        </div>
        <div className={`route-stem${step >= 1 ? " live" : ""}`} aria-hidden="true" />
        <div className={`node route-router${step >= 1 ? " active" : ""}`}>
          <strong>Router</strong>
          <small>{step < 1 ? "Idle" : step === 1 ? "Waiting" : clause ? "Clause path" : "Count path"}</small>
        </div>
        <RouteFork step={step} clause={clause} />
        <div
          className={`node route-rag${routed && clause ? " active" : ""}${routed && !clause ? " dim" : ""}${
            !routed ? " pending" : ""
          }`}
        >
          <strong>Quality RAG</strong>
          <small>256-token chunks · BGE-small · semantic + BM25</small>
        </div>
        <div
          className={`node route-sql${routed && !clause ? " active" : ""}${routed && clause ? " dim" : ""}${
            !routed ? " pending" : ""
          }`}
        >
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

function EvaluationPanel({ active, reduced }) {
  const hybrid = useCountUp(loreals.scores.hybrid, active, reduced);
  const rag = useCountUp(loreals.scores.rag, active, reduced);
  const sql = useCountUp(loreals.scores.sql, active, reduced);

  return (
    <div className="arch-panel eval-panel">
      <div className="arch-head">
        <span>Evaluation</span>
        <span>143 questions</span>
      </div>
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
      <div className="eval-notes">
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
        <p>
          Dataset: 546 PDFs and 4,287 pages across 9 vendors. After conversion, 13 fully
          redacted contracts were removed, leaving 533 markdown files.
        </p>
        <p>
          <a
            className="case-study-link"
            href={loreals.caseStudy}
            target="_blank"
            rel="noreferrer"
          >
            Read the case study →
          </a>
        </p>
      </div>
    </div>
  );
}

function beatFromProgress(progress) {
  return Math.min(BEATS - 1, Math.floor(progress * BEATS));
}

export default function LorealScene() {
  const reduced = usePrefersReducedMotion();
  const sceneRef = useRef(null);
  const [progress, setProgress] = useState(0);

  const beat = beatFromProgress(progress);
  const evaluating = beat >= 8;
  const mode = beat < 4 ? "clause" : "count";
  const step = beat < 4 ? beat : Math.min(3, beat - 4);
  const current = beat < 4 ? CLAUSE_STEPS[beat] : COUNT_STEPS[Math.min(3, beat - 4)];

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

  if (reduced) {
    return (
      <section className="pin-static" id="loreal">
        <div className="section-inner">
          <p className="kicker">{loreals.kicker}</p>
          <h2>{loreals.title}</h2>
          <p className="lede">
            As an AI Engineer at L&apos;Oréal, I designed the hybrid architecture. A router sends
            clause questions to Quality RAG and supported counts to validated SQL over DuckDB.
            Dataset: 533 markdown files after removing 13 fully redacted contracts from 546 PDFs,
            across 9 vendors.
          </p>
          {[...CLAUSE_STEPS.map((item, index) => ({ item, mode: "clause", step: index })),
            ...COUNT_STEPS.map((item, index) => ({ item, mode: "count", step: index }))].map(
            ({ item, mode: stepMode, step: stepIndex }) => (
              <div className="static-step" key={item.kicker}>
                <div>
                  <p className="step-index">{item.kicker}</p>
                  <h2>{item.title}</h2>
                  <p>{item.body}</p>
                </div>
                <ArchitecturePanel mode={stepMode} step={stepIndex} />
              </div>
            )
          )}
          <div className="static-eval">
            <p className="kicker">Evaluation</p>
            <h2>What the routing changed</h2>
            <p className="lede">
              143 contract questions. I designed the hybrid architecture. Mean answer score out of
              100, with partial credit.
            </p>
            <EvaluationPanel active reduced />
          </div>
        </div>
      </section>
    );
  }

  return (
    <section className="pin-scene" id="loreal" ref={sceneRef}>
      <div className={`pin-sticky${evaluating ? " is-eval" : ""}`}>
        <div className="pin-copy">
          <p className="kicker">{loreals.kicker} · L&apos;Oréal</p>
          {evaluating ? (
            <>
              <p className="step-index">09 · Evaluation</p>
              <h2>What the routing changed</h2>
              <p>
                143 contract questions. I designed the hybrid architecture. Mean answer score out of
                100, with partial credit.
              </p>
              <p>
                <a
                  className="case-study-link"
                  href={loreals.caseStudy}
                  target="_blank"
                  rel="noreferrer"
                >
                  Read the case study →
                </a>
              </p>
            </>
          ) : (
            <>
              <p className="step-index">{current.kicker}</p>
              <h2>{current.title}</h2>
              <p>{current.body}</p>
            </>
          )}
        </div>
        <div className="arch-wrap">
          <div className={`scene-stage${evaluating ? " show-eval" : ""}`}>
            {evaluating ? (
              <div className="scene-eval">
                <EvaluationPanel active reduced={false} />
              </div>
            ) : (
              <div className="scene-arch">
                <ArchitecturePanel mode={mode} step={step} />
              </div>
            )}
          </div>
          <Trace progress={progress} />
        </div>
      </div>
    </section>
  );
}
