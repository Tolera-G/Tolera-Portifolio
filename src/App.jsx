import Footer from './components/Footer'
import Header from './components/Header'
import Hero from './components/Hero'
import About from './components/About'
import Journey from './components/Journey'
function App() {
  return (
        <>
      <Header />
      
      <main id="top">
        <Hero />
        <About />
        <Journey />
      </main>
      <Footer />
    </>
  )
}

export default App