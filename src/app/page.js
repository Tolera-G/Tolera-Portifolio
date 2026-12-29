import About from "../components/About";
import Hero from "../components/Hero";
import Journey from "../components/Journey";
import Contact from "../components/Contact";
export default function Home() {
  return (
    <>
      <main id="top">
        <Hero />
        <About />
        <Journey />
        <Contact />
      </main>
      <Footer />
    </>
  );
}