import { useState, useEffect, useRef } from 'react'
import Header from './components/Header'
import Footer from './components/Footer'
import Icon from './components/Icon'
import useScrollEffects from './useScrollEffects'
import logo from './assets/feed-logo.png'
import teamPhoto from './assets/leadership-team.jpg'
import {
  IBAN, services, stats, members, govPrinciples, docGroups, faqs, timeline,
} from './data'

/* ---------- small pieces ---------- */

function Counter({ target, suffix = '' }) {
  const ref = useRef(null)
  useEffect(() => {
    const el = ref.current
    if (!el) return
    const reduce = window.matchMedia('(prefers-reduced-motion: reduce)').matches
    const run = () => {
      if (reduce) { el.textContent = target.toLocaleString() + suffix; return }
      const dur = 1400
      let start = null
      const step = (ts) => {
        if (!start) start = ts
        const p = Math.min((ts - start) / dur, 1)
        const eased = 1 - Math.pow(1 - p, 3)
        el.textContent = Math.floor(eased * target).toLocaleString() + suffix
        if (p < 1) requestAnimationFrame(step)
        else el.textContent = target.toLocaleString() + suffix
      }
      requestAnimationFrame(step)
    }
    if ('IntersectionObserver' in window) {
      const io = new IntersectionObserver((entries) => {
        entries.forEach((e) => { if (e.isIntersecting) { run(); io.unobserve(el) } })
      }, { threshold: 0.5 })
      io.observe(el)
      return () => io.disconnect()
    }
    run()
  }, [target, suffix])
  return <div className="num" ref={ref}>0</div>
}

function CopyButton({ value }) {
  const [copied, setCopied] = useState(false)
  return (
    <button
      className="copy-btn"
      onClick={() => {
        if (navigator.clipboard) {
          navigator.clipboard.writeText(value).then(() => {
            setCopied(true)
            setTimeout(() => setCopied(false), 1600)
          })
        }
      }}
    >
      {copied ? 'Copied' : 'Copy'}
    </button>
  )
}

function MemberCard({ m }) {
  return (
    <div className="person reveal">
      {m.photo ? (
        <div className="pphoto"><img src={m.photo} alt={m.name} /></div>
      ) : (
        <div className="pavatar">{m.initials}</div>
      )}
      <div className="pinfo">
        <div className="pname">{m.name}</div>
        <div className={`prole${m.role === 'Member' ? ' member' : ''}`}>{m.role}</div>
      </div>
    </div>
  )
}

function ContactForm() {
  const [sent, setSent] = useState(false)
  return (
    <form onSubmit={(e) => { e.preventDefault(); setSent(true) }}>
      <div className="form-row"><label htmlFor="name">Full name</label><input id="name" type="text" required /></div>
      <div className="form-row"><label htmlFor="email">Email address</label><input id="email" type="email" required /></div>
      <div className="form-row"><label htmlFor="subj">Subject</label><input id="subj" type="text" /></div>
      <div className="form-row"><label htmlFor="msg">Message</label><textarea id="msg" rows="5" required /></div>
      <button type="submit" className="btn btn-navy">Send Message</button>
      {sent && (
        <p className="notice" style={{ marginTop: '1rem' }}>
          Thank you. This is a demonstration form — connect it to your email service or a form handler to receive messages.
        </p>
      )}
    </form>
  )
}

/* ---------- page ---------- */

export default function App() {
  useScrollEffects()
  const gearStyle = { backgroundImage: `url(${logo})` }

  return (
    <>
      <Header />
      <main id="top">

        {/* HERO */}
        <section id="hero" className="hero">
          <div className="gear" style={gearStyle} />
          <div className="wrap">
            <span className="badge">Founded &amp; Supported by UET Alumni</span>
            <h1>Supporting Future Engineers Through Alumni Leadership</h1>
            <p className="lede">FEED is a non-profit initiative established by UET alumni to support education, research, student development, and future opportunities for the next generation of engineers.</p>
            <div className="hero-actions">
              <a href="#donate" className="btn btn-gold">Donate Now</a>
              <a href="#leadership" className="btn btn-outline-light">Learn More</a>
            </div>
          </div>
        </section>

        {/* TRUST STRIP */}
        <div className="trust-strip">
          <div className="wrap">
            <span><Icon name="shield" stroke="#D9BC6E" /> <b>100%</b>&nbsp;of donations fund educational initiatives</span>
            <span><Icon name="scale" stroke="#D9BC6E" /> Independently&nbsp;<b>governed &amp; documented</b></span>
            <span><Icon name="graduation" stroke="#D9BC6E" /> Rooted in&nbsp;<b>UET Lahore</b></span>
          </div>
        </div>

        {/* WHAT WE DO */}
        <section className="bg-mist">
          <div className="wrap">
            <div className="section-head center reveal">
              <span className="eyebrow">What We Do</span>
              <h2>How FEED supports UET students</h2>
              <p>Every programme is designed, funded and guided by alumni who understand exactly what the next generation of engineers needs to succeed.</p>
            </div>
            <div className="grid grid-4">
              {services.map((s) => (
                <div className="card reveal" key={s.title}>
                  <div className="ico"><Icon name={s.icon} /></div>
                  <h3>{s.title}</h3>
                  <p>{s.desc}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* IMPACT */}
        <section id="impact" className="bg-navy">
          <div className="wrap">
            <div className="section-head center reveal">
              <span className="eyebrow on-dark">Our Impact</span>
              <h2>Measurable results, transparently reported</h2>
            </div>
            <div className="stats">
              {stats.map((s) => (
                <div className="stat" key={s.label}>
                  <Counter target={s.target} suffix={s.suffix} />
                  <div className="lbl">{s.label}</div>
                </div>
              ))}
            </div>
            <p className="center" style={{ color: '#9fb0cf', fontSize: '.85rem', marginTop: '2rem' }}>
              Figures reflect cumulative activity to date and are detailed in our published reports. Replace with your verified numbers.
            </p>
          </div>
        </section>

        {/* DONATE */}
        <section id="donate" className="bg-mist">
          <div className="wrap">
            <div className="donate-block">
              <div className="reveal">
                <span className="eyebrow">Support FEED</span>
                <h2>Be the Reason Someone Graduates</h2>
                <p className="lead">Every contribution directly supports educational development, student opportunities, research initiatives, and future engineering leaders.</p>
                <div className="notice"><Icon name="shield" stroke="#2c5b43" strokeWidth={1.7} /> 100% of donations are utilised for educational and developmental initiatives.</div>
                <p style={{ marginTop: '1.2rem', fontSize: '.9rem', color: 'var(--muted)' }}>
                  FEED accepts contributions by bank transfer only. There is no online payment gateway — your gift goes directly to the foundation account.
                </p>
              </div>
              <div className="bank-card reveal">
                <div className="bc-head">
                  <span className="b-name">Faysal Bank</span>
                  <span style={{ fontSize: '.78rem', color: 'var(--gold-soft)' }}>Bank Transfer Only</span>
                </div>
                <div className="bc-body">
                  <div className="field"><div className="k">Account Title</div><div className="v">Foundation for Engineering Education Development</div></div>
                  <div className="field"><div className="k">IBAN</div><div className="v">{IBAN}<CopyButton value={IBAN} /></div></div>
                  <div className="field"><div className="k">Bank</div><div className="v">Faysal Bank Limited</div></div>
                  <p style={{ fontSize: '.82rem', color: 'var(--muted)', margin: '.4rem 0 0' }}>No payment gateway. No online payment integration. Bank transfer details only.</p>
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* LEADERSHIP */}
        <section id="leadership" className="bg-mist">
          <div className="wrap">
            <div className="section-head center reveal">
              <span className="eyebrow">Leadership &amp; Governance</span>
              <h2>Led by alumni, governed with accountability</h2>
              <p>FEED is directed by an elected committee of UET graduates and operates under clear, documented principles.</p>
            </div>
            <div className="team-photo reveal"><img src={teamPhoto} alt="FEED Executive Committee" /></div>
            <p className="team-cap">FEED Executive Committee · members of the alumni-elected leadership team.</p>

            <div className="people" style={{ marginTop: '42px' }}>
              {members.map((m) => <MemberCard m={m} key={m.name} />)}
            </div>

            <div className="grid grid-2" style={{ marginTop: '48px', gap: '48px', alignItems: 'start' }}>
              <div className="reveal">
                <h3 style={{ fontSize: '1.3rem' }}>Organisation &amp; structure</h3>
                <p style={{ color: 'var(--muted)' }}>
                  FEED is structured around an elected Executive Committee. The President provides strategic leadership; the Vice President deputises; the General Secretary manages operations and records; the Finance Secretary safeguards and reports on funds; and Members contribute oversight and programme support. This separation ensures no single individual controls both decisions and money.
                </p>
              </div>
              <div className="reveal">
                <h3 style={{ fontSize: '1.3rem' }}>Governance principles</h3>
                <ul className="checklist" style={{ marginTop: '1rem' }}>
                  {govPrinciples.map((p) => <li key={p}>{p}</li>)}
                </ul>
              </div>
            </div>

            <div className="card reveal" style={{ marginTop: '32px', borderLeft: '3px solid var(--gold)' }}>
              <h3>Accountability Statement</h3>
              <p style={{ margin: 0 }}>
                FEED is committed to transparency, accountability, and responsible utilisation of all contributions. Funds are directed solely toward educational and developmental initiatives, and our governance records are open for review.
              </p>
            </div>
          </div>
        </section>

        {/* DOCUMENTS */}
        <section id="documents">
          <div className="wrap">
            <div className="section-head center reveal">
              <span className="eyebrow">Transparency &amp; Document Library</span>
              <h2>Our records, open for review</h2>
              <p>An organised repository of FEED's governance documents, reports and project records — each available to review.</p>
            </div>

            {docGroups.map((g, gi) => (
              <div key={g.heading}>
                <h3 style={{ marginBottom: '1rem' }} className="reveal">{g.heading}</h3>
                <div className="docs" style={{ marginBottom: gi < docGroups.length - 1 ? '48px' : 0 }}>
                  {g.docs.map((d) => (
                    <div className="doc reveal" key={d.title}>
                      <div className="dbody">
                        <h3>{d.title}</h3>
                        <p>{d.desc}</p>
                        <div className="dactions">
                          <a className="view" href={d.view} target="_blank" rel="noopener noreferrer">Review</a>
                        </div>
                      </div>
                    </div>
                  ))}
                </div>
              </div>
            ))}

            <div className="notice" style={{ marginTop: '36px', textAlign: 'center' }}>
              <Icon name="shield" stroke="#2c5b43" strokeWidth={1.7} /> FEED is committed to transparency, accountability, and responsible utilisation of all contributions.
            </div>
          </div>
        </section>

        {/* TIMELINE */}
        <section id="message-full" className="bg-mist">
          <div className="wrap">
            <div className="section-head center reveal"><span className="eyebrow">Our Journey</span><h2>The growth of FEED</h2></div>
            <div className="timeline">
              {timeline.map((t) => (
                <div className="tl-item reveal" key={t.yr}>
                  <div className="yr">{t.yr}</div>
                  <p>{t.text}</p>
                </div>
              ))}
            </div>
          </div>
        </section>

        {/* CONTACT */}
        <section id="contact">
          <div className="wrap">
            <div className="contact-grid">
              <div className="reveal">
                <span className="eyebrow">Send a Message</span>
                <h2>Get in touch</h2>
                <ContactForm />
              </div>
              <div className="reveal">
                <span className="eyebrow">Reach Us Directly</span>
                <h2>Contact details</h2>
                <div className="info-line"><div className="ii"><Icon name="mail" /></div><div><div className="it">Email</div><div className="iv"><a href="mailto:feeduetpk@gmail.com">feeduetpk@gmail.com</a></div></div></div>
                <div className="info-line"><div className="ii"><Icon name="phone" /></div><div><div className="it">Phone</div><div className="iv"><a href="tel:+923018473838">0301 8473838</a></div></div></div>
                <div className="info-line"><div className="ii"><Icon name="pin" /></div><div><div className="it">Office</div><div className="iv">c/o UET Alumni, University of Engineering and Technology, G.T. Road, Lahore, Pakistan</div></div></div>
                <div style={{ marginTop: '1.2rem', borderRadius: 'var(--radius)', overflow: 'hidden', border: '1px solid var(--line)' }}>
                  <iframe
                    title="UET Lahore location"
                    width="100%"
                    height="240"
                    style={{ border: 0, display: 'block' }}
                    loading="lazy"
                    referrerPolicy="no-referrer-when-downgrade"
                    src="https://www.google.com/maps?q=University+of+Engineering+and+Technology+Lahore&output=embed"
                  />
                </div>
              </div>
            </div>
          </div>
        </section>

        {/* FAQ */}
        <section id="faq" className="bg-mist">
          <div className="wrap">
            <div className="section-head center reveal"><span className="eyebrow">Questions</span><h2>Frequently asked questions</h2></div>
            <div className="faq">
              {faqs.map((f) => (
                <details className="reveal" key={f.q}>
                  <summary>{f.q}</summary>
                  <p>{f.a}</p>
                </details>
              ))}
            </div>
          </div>
        </section>

        {/* CTA */}
        <section className="cta-band">
          <div className="gear" style={gearStyle} />
          <div className="wrap">
            <h2>Together We Can Build the Next Generation of Engineers</h2>
            <p>Join the alumni who are already investing in the students walking the same path we once did.</p>
            <a href="#donate" className="btn btn-gold">Donate Today</a>
          </div>
        </section>

      </main>
      <Footer />
    </>
  )
}
