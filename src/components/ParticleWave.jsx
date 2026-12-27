import { useEffect, useRef, useState } from "react";
import { playSound } from "../audio/sounds";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";
import scrollToId from "../utils/scrollToId";

export const WAVE_LINKS = [
  { id: "experiences", label: "Experiences", href: "#experience", targetId: "experience", sound: "experiences" },
  { id: "projects", label: "Projects", href: "#work", targetId: "work", sound: "projects" },
  { id: "about", label: "About", href: "#about", targetId: "about", sound: "about" },
];

const REST = { r: 232, g: 232, b: 226 };
const ACTIVE = { r: 232, g: 120, b: 30 };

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

function mixChannel(from, to, amount) {
  return Math.round(from + (to - from) * amount);
}

function textRects(canvas) {
  const canvasRect = canvas.getBoundingClientRect();
  return [".hero h1", ".hero-copy"]
    .map((selector) => document.querySelector(selector))
    .filter(Boolean)
    .map((node) => {
      const rect = node.getBoundingClientRect();
      return {
        left: rect.left - canvasRect.left - 8,
        right: rect.right - canvasRect.left + 8,
        top: rect.top - canvasRect.top - 6,
        bottom: rect.bottom - canvasRect.top + 6,
      };
    });
}

function overText(x, y, rects) {
  return rects.some((rect) => x >= rect.left && x <= rect.right && y >= rect.top && y <= rect.bottom);
}

export default function ParticleWave() {
  const canvasRef = useRef(null);
  const reduced = usePrefersReducedMotion();
  const strandsRef = useRef([[], [], []]);
  const activeRef = useRef(-1);
  const hoverMixRef = useRef([0, 0, 0]);
  const pointerRef = useRef({ x: 0, y: 0, inside: false });
  const drawRef = useRef(() => {});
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
    if (reduced) drawRef.current(performance.now());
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
    let lastTime = 0;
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
      const dt = lastTime ? Math.min(0.05, (timeMs - lastTime) / 1000) : 0.016;
      lastTime = timeMs;
      const ease = reduced ? 1 : 1 - Math.exp(-dt * 9);
      hoverMixRef.current = hoverMixRef.current.map((amount, index) => {
        const target = activeRef.current === index ? 1 : 0;
        return amount + (target - amount) * ease;
      });

      ctx.clearRect(0, 0, width, height);
      const time = reduced ? 0.8 : timeMs / 1000;
      const waves = WAVE_LINKS.length;
      const dots = Math.max(70, Math.floor(width / 14));
      const strands = [[], [], []];
      const protectedText = textRects(canvas);

      for (let w = 0; w < waves; w += 1) {
        const mix = hoverMixRef.current[w];
        for (let i = 0; i < dots; i += 1) {
          const x = (i / (dots - 1)) * width;
          const y = waveY(x, width, height, time, w);
          const dx = x / width - pointer.x;
          const dy = y / height - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const lift = reduced ? 0 : Math.max(0, 1 - dist * 3.2) * 10;
          const drawnY = y - lift;
          const faded = overText(x, drawnY, protectedText);
          const baseAlpha = 0.28 + (1 - w / waves) * 0.5;
          const alpha = Math.min(0.98, baseAlpha + mix * 0.22) * (faded ? 0.16 : 1);
          const radius = (w === 0 ? 1.35 : 1.05) + mix * 0.4;
          const red = mixChannel(REST.r, ACTIVE.r, mix);
          const green = mixChannel(REST.g, ACTIVE.g, mix);
          const blue = mixChannel(REST.b, ACTIVE.b, mix);
          strands[w].push({ x, y: drawnY });

          if (mix > 0.02 && !faded) {
            ctx.beginPath();
            ctx.fillStyle = `rgba(${ACTIVE.r}, ${ACTIVE.g}, ${ACTIVE.b}, ${0.16 * mix})`;
            ctx.arc(x, drawnY, radius + 2.4, 0, Math.PI * 2);
            ctx.fill();
          }

          ctx.beginPath();
          ctx.fillStyle = `rgba(${red}, ${green}, ${blue}, ${alpha})`;
          ctx.arc(x, drawnY, radius, 0, Math.PI * 2);
          ctx.fill();
        }
      }

      strandsRef.current = strands;

      const keyboardFocus = document.activeElement && document.activeElement.classList.contains("wave-link");
      if (pointerRef.current.inside && !keyboardFocus) {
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

    drawRef.current = draw;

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
      if (reduced) draw(performance.now());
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
    draw(performance.now());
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
