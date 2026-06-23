import { useState } from 'react'
import logo from '../assets/feed-logo.png'

const LINKS = [
  ['#impact', 'Impact'],
  ['#leadership', 'Leadership'],
  ['#documents', 'Documents'],
  ['#contact', 'Contact'],
]

export default function Header() {
  const [open, setOpen] = useState(false)
  return (
    <header className="site-header">
      <div className="topbar">
        <div className="wrap">
          <div className="tb-left">Foundation for Engineering Education Development · UET Lahore Alumni</div>
          <div className="tb-right">
            <a href="mailto:feeduetpk@gmail.com">feeduetpk@gmail.com</a>
            <a href="#donate">Donate</a>
          </div>
        </div>
      </div>
      <div className="wrap">
        <nav className="nav" aria-label="Primary">
          <a className="brand" href="#top">
            <img className="logo-mark" src={logo} alt="FEED logo" />
            <span className="bt-name">FEED</span>
          </a>
          <ul className={`menu${open ? ' open' : ''}`}>
            {LINKS.map(([href, label]) => (
              <li key={href}>
                <a href={href} onClick={() => setOpen(false)}>{label}</a>
              </li>
            ))}
          </ul>
          <a href="#donate" className="btn btn-gold nav-cta">Donate Now</a>
          <button
            className="burger"
            aria-label="Menu"
            aria-expanded={open}
            onClick={() => setOpen((o) => !o)}
          >
            <span></span><span></span><span></span>
          </button>
        </nav>
      </div>
    </header>
  )
}
