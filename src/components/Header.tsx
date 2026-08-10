import { NavLink } from 'react-router-dom'
import { navLinks, profile } from '../data/content'
import './Header.css'

type HeaderProps = {
  open: boolean
  onToggle: () => void
  onClose: () => void
}

export function Header({ open, onToggle, onClose }: HeaderProps) {
  return (
    <header className="site-header">
      <div className="container header-inner">
        <NavLink to="/" className="brand" onClick={onClose}>
          <span className="brand-main">
            Rajat<span className="accent">.</span>
          </span>
          <span className="brand-alt" aria-hidden="true">
            R<span className="accent">.</span>Sharma
          </span>
        </NavLink>

        <nav className="desktop-nav" aria-label="Primary">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
            >
              {link.label}
            </NavLink>
          ))}
        </nav>

        <div className="header-actions">
          <a className="btn btn-primary header-resume" href={profile.resumeUrl} download>
            Resume
          </a>
          <NavLink to="/contact" className="btn btn-accent">
            Contact
          </NavLink>
          <button
            type="button"
            className="menu-toggle"
            aria-expanded={open}
            aria-controls="mobile-nav"
            aria-label={open ? 'Close menu' : 'Open menu'}
            onClick={onToggle}
          >
            <span />
            <span />
          </button>
        </div>
      </div>

      <div id="mobile-nav" className={open ? 'mobile-nav open' : 'mobile-nav'}>
        <nav aria-label="Mobile">
          {navLinks.map((link) => (
            <NavLink
              key={link.to}
              to={link.to}
              className={({ isActive }) => (isActive ? 'nav-link active' : 'nav-link')}
              onClick={onClose}
            >
              {link.label}
            </NavLink>
          ))}
          <a className="btn btn-accent" href={profile.resumeUrl} download onClick={onClose}>
            Download Resume
          </a>
        </nav>
      </div>
    </header>
  )
}
