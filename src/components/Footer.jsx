import logo from '../assets/feed-logo.png'
import { IBAN } from '../data'

export default function Footer() {
  return (
    <footer className="site-footer">
      <div className="wrap">
        <div className="foot-grid">
          <div>
            <div className="fbrand">
              <img className="logo-mark" src={logo} alt="FEED logo" />
              <span className="fn">FEED</span>
            </div>
            <p>A non-profit foundation established and managed by alumni of the University of Engineering and Technology, Lahore — supporting the next generation of engineers.</p>
          </div>
          <div>
            <h4>Explore</h4>
            <ul>
              <li><a href="#impact">Impact</a></li>
              <li><a href="#leadership">Leadership</a></li>
              <li><a href="#documents">Documents</a></li>
              <li><a href="#contact">Contact</a></li>
            </ul>
          </div>
          <div>
            <h4>Transparency</h4>
            <ul>
              <li><a href="#documents">Document Library</a></li>
              <li><a href="#leadership">Governance</a></li>
              <li><a href="#donate">How Donations Are Used</a></li>
              <li><a href="#contact">Contact Us</a></li>
            </ul>
          </div>
          <div>
            <h4>Support FEED</h4>
            <p style={{ marginBottom: '.5rem' }}>Bank transfer only — no online gateway.</p>
            <p style={{ color: '#fff', fontWeight: 600, margin: 0 }}>Faysal Bank</p>
            <p style={{ fontSize: '.82rem', wordBreak: 'break-all' }}>IBAN: {IBAN}</p>
            <a href="#donate" className="btn btn-gold" style={{ marginTop: '.8rem' }}>Donate Now</a>
          </div>
        </div>
        <div className="foot-bottom">
          <span>© 2026 Foundation for Engineering Education Development (FEED). All rights reserved.</span>
          <span>Registered non-profit · Lahore, Pakistan</span>
        </div>
      </div>
    </footer>
  )
}
