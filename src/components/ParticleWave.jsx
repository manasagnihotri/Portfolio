import { useEffect, useRef, useState } from "react";
import { playSound } from "../audio/sounds";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import scrollToId from "../utils/scrollToId";

export const WAVE_LINKS = [
  { id: "experiences", label: "Experiences", href: "#experience", targetId: "experience", sound: "experiences" },
  { id: "projects", label: "Projects", href: "#work", targetId: "work", sound: "projects" },
  { id: "about", label: "About", href: "#about", targetId: "about", sound: "about" },
];

function helixPoint(x, width, height, time, index) {
  const nx = x / width;
  const turns = 2.15;
  const angle = nx * Math.PI * 2 * turns + time * 0.55 + index * ((Math.PI * 2) / 3);
  const radius = height * (width < 700 ? 0.07 : 0.11);
  const y3 = Math.sin(angle) * radius;
  const z3 = Math.cos(angle) * radius;
  const focal = height * 1.35;
  const scale = focal / (focal + z3);
  const axis = height * (width < 700 ? 0.2 : 0.34);
  return {
    x: x + z3 * 0.08,
    y: axis + y3 * scale,
    z: z3,
    scale,
  };
}

function nearestWave(strands, x, y, threshold) {
  let best = -1;
  let bestDist = threshold;
  let bestZ = Infinity;
  strands.forEach((strand, index) => {
    strand.forEach((point) => {
      const dx = point.x - x;
      const dy = point.y - y;
      const dist = Math.sqrt(dx * dx + dy * dy);
      if (dist < bestDist - 0.4 || (Math.abs(dist - bestDist) <= 0.4 && point.z < bestZ)) {
        best = index;
        bestDist = dist;
        bestZ = point.z;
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
      const time = reduced ? 0.7 : timeMs / 1000;
      const waves = WAVE_LINKS.length;
      const dots = Math.max(88, Math.floor(width / 12));
      const strands = [[], [], []];
      const drawn = [];

      for (let w = 0; w < waves; w += 1) {
        for (let i = 0; i < dots; i += 1) {
          const x = (i / (dots - 1)) * width;
          const point = helixPoint(x, width, height, time, w);
          const dx = point.x / width - pointer.x;
          const dy = point.y / height - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const lift = reduced ? 0 : Math.max(0, 1 - dist * 3.2) * 8;
          const depth = (point.z / (height * 0.11) + 1) / 2;
          const hoverBoost = activeRef.current === w ? 0.5 : 0;
          const alpha = Math.min(0.96, 0.22 + (1 - depth) * 0.62 + hoverBoost);
          const radius = (w === 0 ? 1.45 : 1.2) * (0.72 + (1 - depth) * 0.7) + (activeRef.current === w ? 0.35 : 0);
          const drawnPoint = { ...point, y: point.y - lift, alpha, radius, wave: w };
          strands[w].push(drawnPoint);
          drawn.push(drawnPoint);
        }
      }

      strandsRef.current = strands;

      for (let i = 0; i < dots; i += 4) {
        for (let w = 0; w < waves; w += 1) {
          const a = strands[w][i];
          const b = strands[(w + 1) % waves][i];
          if (!a || !b) continue;
          const rungAlpha = 0.08 + (activeRef.current === w || activeRef.current === (w + 1) % waves ? 0.1 : 0);
          ctx.beginPath();
          ctx.strokeStyle = `rgba(232, 232, 226, ${rungAlpha})`;
          ctx.lineWidth = 1;
          ctx.moveTo(a.x, a.y);
          ctx.lineTo(b.x, b.y);
          ctx.stroke();
        }
      }

      drawn.sort((a, b) => b.z - a.z);
      drawn.forEach((point) => {
        ctx.beginPath();
        ctx.fillStyle = `rgba(244, 244, 240, ${point.alpha})`;
        ctx.arc(point.x, point.y, point.radius, 0, Math.PI * 2);
        ctx.fill();
      });

      if (pointerRef.current.inside) {
        const hit = nearestWave(strands, pointerRef.current.x, pointerRef.current.y, 22);
        if (hit !== activeRef.current) {
          const anchor = hit >= 0 ? strands[hit][Math.floor(strands[hit].length * 0.72)] : null;
          setActiveWaveRef.current(hit, hit >= 0 ? { x: pointerRef.current.x + 14, y: pointerRef.current.y - 18 } : anchor);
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
