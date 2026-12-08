import { useState } from 'react'
import './Navbar.css'

const navLinks = [
  { label: 'Home', href: '#home' },
  { label: 'About', href: '#about' },
  { label: 'Skills', href: '#skills' },
  { label: 'Projects', href: '#projects' },
  { label: 'Certifications', href: '#certifications' },
  { label: 'Contact', href: '#contact' },
]

function Navbar() {
  const [menuOpen, setMenuOpen] = useState(false)

  const handleLinkClick = () => {
    setMenuOpen(false)
  }

  return (
    <header className="navbar">
      <div className="container navbar-container">
        <a href="#home" className="navbar-brand" onClick={handleLinkClick}>
          <span className="navbar-monogram" aria-hidden="true">
            SM
          </span>
          <span className="navbar-name">Sreenidhi Muppidi</span>
        </a>

        <button
          type="button"
          className="navbar-toggle"
          aria-label="Toggle navigation menu"
          aria-expanded={menuOpen}
          onClick={() => setMenuOpen((prev) => !prev)}
        >
          <span
            className={`navbar-toggle-bar ${menuOpen ? 'bar-top-open' : ''}`}
          />
          <span
            className={`navbar-toggle-bar ${menuOpen ? 'bar-mid-open' : ''}`}
          />
          <span
            className={`navbar-toggle-bar ${menuOpen ? 'bar-bot-open' : ''}`}
          />
        </button>

        <nav
          className={`navbar-nav ${menuOpen ? 'navbar-nav-open' : ''}`}
          aria-label="Primary navigation"
        >
          <ul className="navbar-links">
            {navLinks.map((link) => (
              <li key={link.label}>
                <a
                  href={link.href}
                  className="navbar-link"
                  onClick={handleLinkClick}
                >
                  {link.label}
                </a>
              </li>
            ))}
          </ul>
        </nav>
      </div>
    </header>
  )
}

export default Navbar
