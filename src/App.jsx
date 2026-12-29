import { useEffect } from "react";
import { playSound, unlockSound } from "./audio/sounds";
import Nav from "./components/Nav";
import Hero from "./components/Hero";
import LorealOpen from "./components/LorealOpen";
import LorealScene from "./components/LorealScene";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact, { Footer } from "./components/Contact";
import scrollToId from "./utils/scrollToId";

function scrollToHash() {
  const id = window.location.hash.replace(/^#/, "");
  if (!id) return;
  scrollToId(id, { instant: true });
}

export default function App() {
  useEffect(() => {
    const frame = window.requestAnimationFrame(() => {
      window.requestAnimationFrame(scrollToHash);
    });
    const timers = [80, 240, 600].map((delay) => window.setTimeout(scrollToHash, delay));
    window.addEventListener("hashchange", scrollToHash);
    return () => {
      window.cancelAnimationFrame(frame);
      timers.forEach((timer) => window.clearTimeout(timer));
      window.removeEventListener("hashchange", scrollToHash);
    };
  }, []);

  useEffect(() => {
    const unlock = () => unlockSound();
    const onPointerOver = (event) => {
      const target = event.target.closest("[data-sound]");
      if (!target) return;
      if (event.relatedTarget && target.contains(event.relatedTarget)) return;
      playSound(target.getAttribute("data-sound"));
    };
    const onClick = (event) => {
      unlockSound();
      const target = event.target.closest("[data-sound]");
      if (!target) return;
      playSound(target.getAttribute("data-sound"));
    };
    const onFocusIn = (event) => {
      const target = event.target.closest("[data-sound-focus]");
      if (!target) return;
      playSound(target.getAttribute("data-sound-focus"));
    };

    window.addEventListener("pointerdown", unlock);
    window.addEventListener("keydown", unlock);
    document.addEventListener("pointerover", onPointerOver);
    document.addEventListener("click", onClick);
    document.addEventListener("focusin", onFocusIn);
    return () => {
      window.removeEventListener("pointerdown", unlock);
      window.removeEventListener("keydown", unlock);
      document.removeEventListener("pointerover", onPointerOver);
      document.removeEventListener("click", onClick);
      document.removeEventListener("focusin", onFocusIn);
    };
  }, []);

  return (
    <>
      <a className="skip-link" href="#work">
        Skip to work
      </a>
      <Nav />
      <main>
        <Hero />
        <LorealOpen />
        <LorealScene />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
