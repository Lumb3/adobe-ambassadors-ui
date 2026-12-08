import { useRef, useState } from 'react'
import Community from './Community.jsx'
import Events from './Events.jsx'
import HeroU from './HeroU.jsx'
import { ActionLink, Arrow, Brand } from './components.jsx'
import { board, contactEmail, links, resources } from './siteData.js'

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
      <img className="hero-photo" src="/assets/images/creative-commons-workshop.webp" srcSet="/assets/images/creative-commons-workshop-small.webp 1200w, /assets/images/creative-commons-workshop.webp 2400w" sizes="100vw" alt="Three students drawing on a whiteboard at the Adobe Creative Commons" fetchPriority="high" width="2400" height="1800" data-source="client" data-subject="ambassador workshop" />
      <div className="wrap hero-inner">
        <div className="hero-copy hero-text">
          <p className="hero-campus">University of Utah</p>
          <h1 id="hero-title" tabIndex={-1}>Adobe Student<br />Ambassadors</h1>
          <p className="hero-lead">Creative workshops and student projects in Salt Lake City. Open to every major at the U.</p>
          <ActionLink href="#events" onClick={onSeeEvents}>See upcoming events</ActionLink>
        </div>
        <HeroU />
      </div>
    </section>
  )
}

function Resources() {
  return (
    <section id="resources" className="section resources" aria-labelledby="resources-title">
      <div className="wrap">
        <div className="resources-heading">
          <h2 id="resources-title">Creative resources</h2>
          <p>Make a first draft, find a place to work, or learn an Adobe tool.</p>
        </div>
        <div className="resources-layout">
          <figure className="resources-photo">
            <img src="/assets/images/adobe-creative-commons-crop.jpg" width="704" height="1200" alt="The Adobe Creative Commons entrance sign on campus" loading="lazy" decoding="async" data-source="client" data-subject="campus Adobe Creative Commons" />
          </figure>
          <ul className="resource-list">
            {resources.map((resource) => (
              <li key={resource.href}>
                <a href={resource.href}>
                  <div><h3>{resource.title}</h3><p>{resource.description}</p></div>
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

function BoardMember({ member }) {
  const [failedPhoto, setFailedPhoto] = useState(null)
  const initials = member.name.split(/\s+/).slice(0, 2).map((part) => part[0]).join('')
  const photo = member.photo !== failedPhoto ? member.photo : null

  return (
    <li className={`board-member board-member--${member.id}`}>
      <div className={`board-portrait${photo ? ' has-photo' : ''}`} aria-hidden="true">
        <div className="board-portrait-media">
          {photo ? (
            <img src={photo} alt="" loading="lazy" decoding="async" width="640" height="800" onError={() => setFailedPhoto(photo)} />
          ) : <span className="board-initials">{initials}</span>}
        </div>
        <span className="board-guides" />
      </div>
      <div className="board-member-info">
        <h4>{member.name}</h4>
        <p className="board-role">{member.role}</p>
        <p className="board-major">{member.major}</p>
      </div>
    </li>
  )
}

function About() {
  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-intro">
          <div className="about-copy">
            <h2 id="about-title">About us</h2>
            <p className="about-statement">We try creative tools, share what we learn, and help each other finish projects.</p>
            <p>We’re University of Utah students. Every major and skill level is welcome.</p>
          </div>
          <img
            className="about-photo"
            src="/assets/images/about-creative-commons.webp"
            srcSet="/assets/images/about-creative-commons-small.webp 720w, /assets/images/about-creative-commons.webp 1440w"
            sizes="(max-width: 620px) 90vw, (max-width: 1460px) 47vw, 42rem"
            alt="Students working together at the Adobe Creative Commons"
            width="1440"
            height="1080"
            loading="lazy"
            decoding="async"
            data-source="client"
            data-subject="campus workshop"
          />
        </div>
        <div className="board">
          <div className="board-heading">
            <h3>Executive board</h3>
            <p className="detail-label">Sample roster</p>
          </div>
          <ul className="board-list" role="list">
            {board.map((member) => <BoardMember key={member.id} member={member} />)}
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
        <div className="involved-intro">
          <h2 id="involved-title">Get involved</h2>
          <p>Make something with us, help run a workshop, or follow along.</p>
          <figure className="involved-photo">
            <img src="/assets/images/ambassador-table.jpg" width="1120" height="840" alt="The Adobe Student Ambassadors table with student publication samples and event materials" loading="lazy" decoding="async" />
          </figure>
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

function backToTop(event) {
  if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

  event.preventDefault()
  if (window.location.hash !== '#home') window.history.pushState(null, '', '#home')
  document.getElementById('hero-title').focus({ preventScroll: true })
  const reduceMotion = window.matchMedia('(prefers-reduced-motion: reduce)').matches
  window.scrollTo({ top: 0, behavior: reduceMotion ? 'auto' : 'smooth' })
}

function Contact() {
  const [copyStatus, setCopyStatus] = useState('')

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('manual')
    }
  }

  return (
    <footer id="contact" className="footer closing">
      <div className="wrap">
        <div className="footer-main">
          <div><h2>Contact</h2><p>Questions, ideas, or something you’d like us to try?</p></div>
          <div className="footer-actions">
            <button className="text-link copy-email" type="button" onClick={copyEmail}>Copy email address</button>
            <a className="text-link" href={links.feedback}>Share feedback <Arrow external /></a>
            <div className="copy-email-status" role="status">
              {copyStatus === 'copied' && 'Email address copied.'}
              {copyStatus === 'manual' && <>Copy the address manually.<br />{contactEmail}</>}
            </div>
          </div>
        </div>
        <div className="footer-base">
          <Brand footer />
          <a className="text-link back-to-top" href="#home" onClick={backToTop}>Back to top <span aria-hidden="true">↑</span></a>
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
