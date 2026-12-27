import Nav from "./components/Nav";
import Hero from "./components/Hero";
import LorealScene from "./components/LorealScene";
import Results from "./components/Results";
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
        <LorealScene />
        <Results />
        <Projects />
        <Experience />
        <Contact />
      </main>
      <Footer />
    </>
  );
}
