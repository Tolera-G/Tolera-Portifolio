"use client"
import { useState, useEffect } from 'react'
import photo from '../assets/images/tolera-small.jpg'

function Header() {
  const [isOpen, setIsOpen] = useState(false)

  useEffect(() => {
    const close = () => setIsOpen(false)

    const handleKey = (event: KeyboardEvent) => {
      if (event.key === 'Escape') close()
    }

       const handleClick = (event: MouseEvent) => {
      if (!(event.target as HTMLElement).closest('#main-nav, .menu-toggle')) close()
    }

    document.addEventListener('keydown', handleKey)
    document.addEventListener('click', handleClick)
    window.addEventListener('scroll', close, { passive: true })

    return () => {
      document.removeEventListener('keydown', handleKey)
      document.removeEventListener('click', handleClick)
      window.removeEventListener('scroll', close)
    }
  }, [])

  return (
    <header className="site-header">
      <a className="site-name" href="#top">
        <img className="site-photo" src={photo.src} alt="" width="36" height="36" />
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
        <svg viewBox="0 0 24 24" aria-hidden="true" focusable="false">
          <path d="M4 6h16M4 12h16M4 18h16" />
        </svg>
      </button>

      <nav
        id="main-nav"
        aria-label="Main"
        className={isOpen ? 'open' : ''}
        onClick={(event) => {
          if ((event.target as HTMLElement).closest('a')) setIsOpen(false)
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