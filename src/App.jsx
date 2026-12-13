import Nav from "./components/Nav.jsx";
import Hero from "./components/Hero.jsx";
import Journey from "./components/Journey.jsx";
import Skills from "./components/Skills.jsx";
import Contact from "./components/Contact.jsx";

/** Step 4: Step 2 centered layout, round avatar (no arch), motion skills. */
export default function App() {
  return (
    <div className="bg-ink font-body text-cream antialiased">
      <Nav />
      <Hero />
      <main>
        <Journey />
        <Skills />
      </main>
      <Contact />
    </div>
  );
}
