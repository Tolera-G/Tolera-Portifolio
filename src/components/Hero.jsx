import heroPhoto from '../assets/images/tolera-hero.jpg'
function Hero() {
  return (
    <section className="hero" aria-labelledby="hero-title">
      <div className="hero-text">
        <h1 id="hero-title">Hi, I’m Tolera Girma, a software engineering student who builds practical things and learns by doing.</h1>
        <p>I like turning problems I see around me into practical tools.</p>
        <a className="button" href="#projects">See my projects</a>
      </div>
      <img className="hero-photo" src={heroPhoto.src} alt="Portrait of Tolera Girma" width="280" height="280" />
    </section>
  )
}

export default Hero