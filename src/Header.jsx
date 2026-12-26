import photo from '../assets/images/tolera-small.jpg'

function Header() {
  return (
    <header className="site-header">
      <a className="site-name" href="#top">
        <img className="site-photo" src={photo} alt="" width="36" height="36" />
        <span>Tolera Girma</span>
      </a>
      <button className="menu-toggle" type="button" aria-expanded="false" aria-controls="main-nav" aria-label="Menu">
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>
      <nav id="main-nav" aria-label="Main">
        <ul>
          <li><a href="#about">About</a></li>
          <li><a href="#journey">My Journey</a></li>
          <li><a href="#projects">Projects</a></li>
          <li><a href="#contact">Contact</a></li>
        </ul>
      </nav>
    </header>
  )
}

export default Header