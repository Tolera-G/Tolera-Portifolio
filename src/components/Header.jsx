import { useState } from 'react'
import photo from '../assets/images/tolera-small.jpg'
import { useState, useEffect } from 'react'
function Header() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
  const close = () => setIsOpen(false)
  const handleKey = (event) => {
    if (event.key === 'Escape') close()
  }
const handleClick = (event) => {
  if (!event.target.closest('#main-nav, .menu-toggle')) close()
}
  document.addEventListener('keydown', handleKey)
  window.addEventListener('scroll', close, { passive: true })
 document.addEventListener('click', handleClick)
  return () => {
    document.removeEventListener('click', handleClick)
    document.removeEventListener('keydown', handleKey)
    window.removeEventListener('scroll', close)
  }
}, [])

  return (
    <header className="site-header">
      <a className="site-name" href="#top">
        <img className="site-photo" src={photo} alt="" width="36" height="36" />
        <span>Tolera Girma</span>
      </a>
     <button
  className="menu-toggle"
  type="button"
  aria-expanded={isOpen}
  aria-controls="main-nav"
  aria-label="Menu"
  onClick={() => setIsOpen(!isOpen)}
>
      </button>
     <nav
  id="main-nav"
  aria-label="Main"
  className={isOpen ? 'open' : ''}
  onClick={(event) => {
    if (event.target.closest('a')) setIsOpen(false)
  }}
>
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