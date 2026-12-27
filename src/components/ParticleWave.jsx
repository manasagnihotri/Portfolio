import { useEffect, useRef } from "react";
import usePrefersReducedMotion from "../hooks/usePrefersReducedMotion";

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

export default function ParticleWave() {
  const canvasRef = useRef(null);
  const reduced = usePrefersReducedMotion();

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
      const waves = 4;
      const dots = Math.max(70, Math.floor(width / 14));

      for (let w = 0; w < waves; w += 1) {
        for (let i = 0; i < dots; i += 1) {
          const x = (i / (dots - 1)) * width;
          const y = waveY(x, width, height, time, w);
          const dx = x / width - pointer.x;
          const dy = y / height - pointer.y;
          const dist = Math.sqrt(dx * dx + dy * dy);
          const lift = reduced ? 0 : Math.max(0, 1 - dist * 3.2) * 10;
          const alpha = 0.28 + (1 - w / waves) * 0.5;
          ctx.beginPath();
          ctx.fillStyle = `rgba(232, 232, 226, ${alpha})`;
          ctx.arc(x, y - lift, w === 0 ? 1.35 : 1.05, 0, Math.PI * 2);
          ctx.fill();
        }
      }
    };

    const loop = (timeMs) => {
      if (!running) return;
      draw(timeMs);
      if (!reduced) frame = requestAnimationFrame(loop);
    };

    const onPointer = (event) => {
      const rect = canvas.getBoundingClientRect();
      pointer.x = (event.clientX - rect.left) / rect.width;
      pointer.y = (event.clientY - rect.top) / rect.height;
    };

    resize();
    draw(0);
    if (!reduced) frame = requestAnimationFrame(loop);
    window.addEventListener("resize", resize);
    window.addEventListener("pointermove", onPointer);

    return () => {
      running = false;
      cancelAnimationFrame(frame);
      window.removeEventListener("resize", resize);
      window.removeEventListener("pointermove", onPointer);
    };
  }, [reduced]);

  return <canvas ref={canvasRef} className="hero-canvas" aria-hidden="true" />;
}
