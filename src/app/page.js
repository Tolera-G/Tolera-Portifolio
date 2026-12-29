import Hero from "../components/Hero";
import Journey from "../components/Journey";
export default function Home() {
  return (
    <>
      <main id="top">
        <Hero />
        <About />
        <Journey />
      </main>
      <Footer />
    </>
  );
}