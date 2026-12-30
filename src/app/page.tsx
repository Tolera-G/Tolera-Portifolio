import About from "../components/About";
import Footer from "../components/Footer";
import Hero from "../components/Hero";
import Journey from "../components/Journey";
import Contact from "../components/Contact";
import Projects from "../components/Projects";
import Header from "../components/Header";
export default function Home() {
  return (
    <>
      <Header />
      <main id="top">
        <Hero />
        <About />
        <Journey />
        <Projects />
        <Contact />
      </main>
      <Footer />
    </>
  );
}