import { useEffect, useRef, useState } from "react";
import { playSound } from "../audio/sounds";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import scrollToId from "../utils/scrollToId";

export const WAVE_LINKS = [
  { id: "experiences", label: "Experiences", href: "#experience", targetId: "experience", sound: "experiences" },
  { id: "projects", label: "Projects", href: "#work", targetId: "work", sound: "projects" },
  { id: "about", label: "About", href: "#about", targetId: "about", sound: "about" },
];

function waveY(x, width, height, time, index) {
  const nx = x / width;
  const amp = height * (0.07 + index * 0.018);
  const base = height * (0.62 + index * 0.055);
  return (
    base +
    Math.sin(nx * Math.PI * 2.15 + time * 0.55 + index * 0.7) * amp +
    Math.sin(nx * Math.PI * 4.4 - time * 0.32 + index) * amp * 0.28
  );
}

function nearestWave(strands, x, y, threshold) {
  let best = -1;
  let bestDist = threshold;
  strands.forEach((strand, index) => {
    strand.forEach((point) => {
      const dx = point.x - x;
      const dy = point.y - y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < bestDist) {
        best = index;
        bestDist = dist;
      }
    });
  });
  return best;
}

export default function ParticleWave() {
  const canvasRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const strandsRef = useRef([[], [], []]);
  const activeRef = useRef(-1);
  const pointerRef = useRef({ x: 0, y: 0, inside: false });
  const [active, setActive] = useState(-1);
  const [label, setLabel] = useState(null);

  const setActiveWave = (index, point) => {
    const previous = activeRef.current;
    activeRef.current = index;
    setActive(index);
    if (index >= 0 && point) {
      setLabel({
        text: WAVE_LINKS[index].label,
        x: point.x,
        y: point.y,
      });
    } else if (index < 0) {
      setLabel(null);
    }
    if (index >= 0 && index !== previous) playSound(WAVE_LINKS[index].sound);
  };
  const setActiveWaveRef = useRef(setActiveWave);
  setActiveWaveRef.current = setActiveWave;

  const activate = (index) => {
    if (index < 0) return;
    playSound(WAVE_LINKS[index].sound);
    scrollToId(WAVE_LINKS[index].targetId);
  };

  useEffect(() => {
    const canvas = canvasRef.current;
    if (!canvas) return undefined;
    const ctx = canvas.getContext("2d");
    let frame = 0;
    let running = true;
    const pointer = { x: 0.5, y: 0.5 };

    const resize = () => {
      const rect = canvas.getBoundingClientRect();
      const dpr = Math.min(window.devicePixelRatio || 1, 2);
      canvas.width = Math.floor(rect.width * dpr);
      canvas.height = Math.floor(rect.height * dpr);
      ctx.setTransform(dpr, 0, 0, dpr, 0, 0);
    };

    const draw = (timeMs) => {
      const rect = canvas.getBoundingClientRect();
      const width = rect.width;
      const height = rect.height;
      ctx.clearRect(0, 0, width, height);
      const time = reduced ? 0.8 : timeMs / 1000;
      const waves = WAVE_LINKS.length;
      const dots = Math.max(70, Math.floor(width / 14));
      const strands = [[], [], []];

      for (let w = 0; w < waves; w += 1) {
        for (let i = 0; i < dots; i += 1) {
          const x = (i / (dots - 1)) * width;
          const y = waveY(x, width, height, time, w);
          const dx = x / width - pointer.x;
          const dy = y / height - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const lift = reduced ? 0 : Math.max(0, 1 - dist * 3.2) * 10;
          const hover = activeRef.current === w;
          const alpha = Math.min(0.98, 0.28 + (1 - w / waves) * 0.5 + (hover ? 0.28 : 0));
          const radius = (w === 0 ? 1.35 : 1.05) + (hover ? 0.45 : 0);
          const drawnY = y - lift;
          strands[w].push({ x, y: drawnY });
          ctx.beginPath();
          ctx.fillStyle = `rgba(232, 232, 226, ${alpha})`;
          ctx.arc(x, drawnY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      strandsRef.current = strands;

      if (pointerRef.current.inside) {
        const hit = nearestWave(strands, pointerRef.current.x, pointerRef.current.y, 22);
        if (hit !== activeRef.current) {
          setActiveWaveRef.current(
            hit,
            hit >= 0 ? { x: pointerRef.current.x + 14, y: pointerRef.current.y - 18 } : null
          );
        } else if (hit >= 0) {
          setLabel({
            text: WAVE_LINKS[hit].label,
            x: pointerRef.current.x + 14,
            y: pointerRef.current.y - 18,
          });
        }
        canvas.style.cursor = hit >= 0 ? "pointer" : "default";
      }
    };

    const loop = (timeMs) => {
      if (!running) return;
      draw(timeMs);
      if (!reduced) frame = requestAnimationFrame(loop);
    };

    const localPoint = (event) => {
      const rect = canvas.getBoundingClientRect();
      return {
        x: event.clientX - rect.left,
        y: event.clientY - rect.top,
      };
    };

    const onPointerMove = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
      const point = localPoint(event);
      pointerRef.current = { ...point, inside: true };
      if (reduced) draw(0);
    };

    const onPointerLeave = () => {
      pointerRef.current.inside = false;
      canvas.style.cursor = "default";
      if (document.activeElement && document.activeElement.classList.contains("wave-link")) return;
      setActiveWaveRef.current(-1);
    };

    const onClick = (event) => {
      const point = localPoint(event);
      const hit = nearestWave(strandsRef.current, point.x, point.y, 24);
      if (hit < 0) return;
      event.preventDefault();
      activate(hit);
    };

    resize();
    draw(0);
    if (!reduced) frame = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    canvas.addEventListener("pointermove", onPointerMove);
    canvas.addEventListener("pointerleave", onPointerLeave);
    canvas.addEventListener("click", onClick);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      canvas.removeEventListener("pointermove", onPointerMove);
      canvas.removeEventListener("pointerleave", onPointerLeave);
      canvas.removeEventListener("click", onClick);
    };
  }, [reduced]);

  return (
    <div className="hero-waves">
      <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />
      <nav className="wave-nav" aria-label="Opening sections">
        {WAVE_LINKS.map((wave, index) => (
          <a
            key={wave.id}
            className={`wave-link${active === index ? " is-active" : ""}`}
            href={wave.href}
            aria-label={`${wave.label}, scroll to ${wave.label}`}
            onFocus={() => {
              const strand = strandsRef.current[index];
              const point = strand[Math.floor(strand.length * 0.7)] || { x: 48, y: 80 + index * 28 };
              setActiveWave(index, { x: point.x, y: point.y - 18 });
            }}
            onBlur={() => setActiveWave(-1)}
            onClick={(event) => {
              event.preventDefault();
              activate(index);
            }}
          >
            {wave.label}
          </a>
        ))}
      </nav>
      {label && (
        <span className="wave-label" style={{ left: label.x, top: label.y }}>
          {label.text}
        </span>
      )}
    </div>
  );
}
