import Nav from "./components/Nav";
import Hero from "./components/Hero";
import LorealOpen from "./components/LorealOpen";
import LorealScene from "./components/LorealScene";
import Projects from "./components/Projects";
import Experience from "./components/Experience";
import Contact, { Footer } from "./components/Contact";

export default function App() {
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
