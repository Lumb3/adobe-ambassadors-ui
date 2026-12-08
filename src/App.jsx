import { useEffect, useRef, useState } from 'react'
import Community from './Community.jsx'
import Events from './Events.jsx'
import { ActionLink, Arrow, Brand } from './components.jsx'
import { board, links, resources } from './siteData.js'

const navigation = [
  ['Events', '#events'], ['Community', '#community'], ['Resources', '#resources'], ['About', '#about'], ['Contact', '#contact'],
]

function Header() {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <div className="wrap header-inner">
        <Brand onClick={() => setOpen(false)} />
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <span className="menu-glyph" aria-hidden="true" />
        </button>
        <nav id="site-navigation" className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation">
          {navigation.map(([label, href]) => <a key={href} href={href} onClick={() => setOpen(false)}>{label}</a>)}
          <a className="nav-join" href="#get-involved" onClick={() => setOpen(false)}>Get involved <Arrow external /></a>
        </nav>
      </div>
    </header>
  )
}

function Hero({ onSeeEvents }) {
  return (
    <section id="home" className="hero hero--photo" data-enter aria-labelledby="hero-title">
      <img className="hero-photo" src="/images/workshop.jpg" srcSet="/images/workshop-small.jpg 768w, /images/workshop.jpg 1536w" sizes="100vw" alt="Students sorting sketches and prints around a shared worktable" fetchPriority="high" width="1536" height="1024" data-source="generated" data-subject="creative workshop" />
      <div className="wrap hero-inner">
        <div className="hero-copy hero-text">
          <p className="hero-campus">University of Utah</p>
          <h1 id="hero-title">Adobe Student<br />Ambassadors</h1>
          <p className="hero-lead">Creative workshops and student projects in Salt Lake City. Open to every major at the U.</p>
          <ActionLink href="#events" onClick={onSeeEvents}>See upcoming events</ActionLink>
        </div>
      </div>
    </section>
  )
}

function Resources() {
  return (
    <section id="resources" className="section resources" aria-labelledby="resources-title">
      <div className="wrap resources-layout">
        <div>
          <h2 id="resources-title">Creative resources</h2>
          <p>Tools and tutorials for your next project.</p>
        </div>
        <div className="resource-directory">
          <ul className="resource-list">
            {resources.map((resource) => (
              <li key={resource.href}>
                <a href={resource.href}>
                  <span><strong>{resource.title}</strong><span>{resource.description}</span></span>
                  <Arrow external />
                </a>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function About() {
  useEffect(() => {
    if (document.getElementById('site-moments')) return

    // Load the public module after React mounts the statement it animates.
    const script = document.createElement('script')
    script.id = 'site-moments'
    script.type = 'module'
    script.src = '/assets/moments/moments.js'
    document.head.append(script)
  }, [])

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap about-layout">
        <div className="about-intro">
          <h2 id="about-title">About us</h2>
          <p className="mo-wh__text" data-moment="word-highlight">We’re University of Utah students who make time to try creative tools, share what we learn, and help <strong>each other</strong> finish projects.</p>
          <p>Students from every major and at every skill level are welcome.</p>
        </div>
        <div className="board">
          <h3>Executive board</h3>
          <p className="detail-label">Sample roster</p>
          <ul className="board-list">
            {board.map((member) => (
              <li key={member.name}>
                <span><strong>{member.name}</strong><span>{member.major}</span></span>
                <span>{member.role}</span>
              </li>
            ))}
          </ul>
        </div>
      </div>
    </section>
  )
}

function GetInvolved() {
  return (
    <section id="get-involved" className="section involved" aria-labelledby="involved-title">
      <div className="wrap involved-layout">
        <div>
          <h2 id="involved-title">Get involved</h2>
          <p>Join the community, help run it, or follow along.</p>
        </div>
        <ul className="opportunities">
          <li><h3>Become an ambassador</h3><p>Meet other students and help bring creative workshops to campus.</p><ActionLink href={links.application} external>Apply as an ambassador</ActionLink></li>
          <li><h3>Join the executive board</h3><p>Plan events, support student projects, and help shape the program.</p><a className="text-link" href={links.application}>Apply to the board <Arrow external /></a></li>
          <li><h3>Follow the community</h3><p>See what we’re making and get updates between workshops.</p><a className="text-link" href={links.instagram}>Find us on Instagram <Arrow external /></a></li>
        </ul>
      </div>
    </section>
  )
}

function Contact() {
  return (
    <footer id="contact" className="footer closing">
      <div className="wrap">
        <div className="footer-main">
          <div><h2>Contact</h2><p>Questions, ideas, or something you’d like us to try?</p></div>
          <div className="footer-actions">
            <a className="text-link" href={links.email}>Email the team <Arrow external /></a>
            <a className="text-link" href={links.feedback}>Share feedback <Arrow external /></a>
          </div>
        </div>
        <div className="footer-base">
          <Brand footer />
          <span>Workshop and zine imagery by ImageGen</span>
          <a className="text-link back-to-top" href="#home">Back to top <span aria-hidden="true">↑</span></a>
        </div>
      </div>
    </footer>
  )
}

export default function App() {
  const [eventPeriod, setEventPeriod] = useState('upcoming')

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header />
      <main id="main" tabIndex={-1}>
        <Hero onSeeEvents={() => setEventPeriod('upcoming')} />
        <Events period={eventPeriod} onPeriodChange={setEventPeriod} />
        <Community />
        <Resources />
        <About />
        <GetInvolved />
      </main>
      <Contact />
    </>
  )
}
