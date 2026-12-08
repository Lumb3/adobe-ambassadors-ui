import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import Community from './Community.jsx'
import Events from './Events.jsx'
import HeroU from './HeroU.jsx'
import { letter } from './HeroUArtwork.jsx'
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

  function goToSection(event) {
    if (event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

    const hash = event.currentTarget.hash
    const destination = document.getElementById(hash.slice(1))
    if (!destination) return

    event.preventDefault()
    setOpen(false)
    if (window.location.hash !== hash) window.history.pushState(null, '', hash)
    const heading = destination.querySelector('h1, h2')
    if (heading) {
      heading.tabIndex = -1
      heading.focus({ preventScroll: true })
    }
    destination.scrollIntoView({ block: 'start', behavior: 'auto' })
  }

  return (
    <header className="site-header" onKeyDown={closeOnEscape}>
      <div className="wrap header-inner">
        <Brand onClick={goToSection} />
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <span className="menu-glyph" aria-hidden="true" />
        </button>
        <nav id="site-navigation" className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation">
          {navigation.map(([label, href]) => <a key={href} href={href} onClick={goToSection}>{label}</a>)}
          <a className="nav-join" href="#get-involved" onClick={goToSection}>Get involved <Arrow external /></a>
        </nav>
      </div>
    </header>
  )
}

function Hero({ onSeeEvents }) {
  useEffect(() => {
    const root = document.documentElement
    if (!root.classList.contains('intro-loading')) return

    let cancelled = false
    let readyTimer
    let finishTimer

    function finish() {
      root.classList.remove('intro-loading', 'intro-reveal')
    }

    function reveal() {
      if (cancelled || !root.classList.contains('intro-loading') || root.classList.contains('intro-reveal')) return
      root.classList.add('intro-reveal')
      finishTimer = window.setTimeout(finish, 580)
    }

    const deadline = window.setTimeout(reveal, Math.max(0, 800 - performance.now()))
    document.fonts.load('950 1em "DM Sans"').catch(() => []).then(() => {
      if (!cancelled) readyTimer = window.setTimeout(reveal, Math.max(0, 680 - performance.now()))
    })
    window.addEventListener('keydown', finish, { once: true })

    return () => {
      cancelled = true
      window.clearTimeout(deadline)
      window.clearTimeout(readyTimer)
      window.clearTimeout(finishTimer)
      window.removeEventListener('keydown', finish)
    }
  }, [])

  return (
    <section id="home" className="hero" data-enter aria-labelledby="hero-title">
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <p className="hero-campus">Adobe Student Ambassadors at the U</p>
          <h1 id="hero-title" tabIndex={-1}>
            <span className="hero-line"><span>Creative</span></span>{' '}
            <span className="hero-line"><span>workshops</span></span>{' '}
            <span className="hero-line"><span>for students</span></span>
          </h1>
          <div className="hero-caption">
            <p className="hero-lead">Make things, try new tools, and meet creative people at the University of Utah. <span className="hero-eligibility">Open to all majors at the U.</span></p>
            <ActionLink href="#events" onClick={onSeeEvents}>Find your next workshop</ActionLink>
          </div>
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
        <ul className="resource-list">
          {resources.map((resource) => (
            <li key={resource.href} data-resource={resource.id}>
              <a href={resource.href}>
                {resource.image && <img className="resource-photo" src={resource.image} width={resource.width} height={resource.height} alt={resource.alt} loading="lazy" decoding="async" />}
                <div className="resource-copy">
                  <div><h3>{resource.title}</h3><p>{resource.description}</p></div>
                  <Arrow external />
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

const portraitStyles = ['vector', 'motion', 'print', 'halftone']

function BoardMember({ member, position }) {
  const [failedPhoto, setFailedPhoto] = useState(null)
  const initials = member.name.trim().split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join('')
  const photo = member.photo !== failedPhoto ? member.photo : null

  return (
    <li className="board-member" data-portrait-style={portraitStyles[position % portraitStyles.length]}>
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
            src="/assets/images/creative-commons-workshop.webp"
            srcSet="/assets/images/creative-commons-workshop-small.webp 1200w, /assets/images/creative-commons-workshop.webp 2400w"
            sizes="(max-width: 620px) 90vw, (max-width: 1460px) 47vw, 42rem"
            alt="Three students drawing together on a whiteboard at the Adobe Creative Commons"
            width="2400"
            height="1800"
            loading="lazy"
            decoding="async"
            data-source="client"
            data-subject="ambassador workshop"
          />
        </div>
        <div className="board">
          <h3 id="board-title" className="board-heading">Executive board</h3>
          <ul className="board-list" role="list" aria-labelledby="board-title">
            {board.map((member, position) => <BoardMember key={member.id} member={member} position={position} />)}
          </ul>
        </div>
      </div>
    </section>
  )
}

function GetInvolved() {
  return (
    <section id="get-involved" className="section involved" aria-labelledby="involved-title">
      <div className="wrap">
        <div className="involved-intro">
          <h2 id="involved-title">Get involved</h2>
          <p>Bring an idea, a draft, or just your curiosity. There’s room for all three.</p>
        </div>
        <div className="involved-layout">
          <div className="involved-invitation">
            <h3>Become an ambassador</h3>
            <p>Meet other students and help bring creative workshops to campus.</p>
            <ActionLink href={links.application} external>Apply as an ambassador</ActionLink>
          </div>
          <figure className="involved-photo">
            <img src="/assets/images/ambassador-table.jpg" width="1120" height="840" alt="The Adobe Student Ambassadors table with student publication samples and event materials" loading="lazy" decoding="async" />
          </figure>
        </div>
        <ul className="opportunities">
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
          <svg className="footer-art" viewBox="30 16 190 178" aria-hidden="true">
            <path d={letter} fill="var(--coral)" transform="translate(8 8)" />
            <path d={letter} fill="var(--lavender)" />
          </svg>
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

  useLayoutEffect(() => {
    const id = window.location.hash.slice(1)
    if (!id || id === 'home') return
    // The fragment target is available once React has mounted the page.
    document.getElementById(id)?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [])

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
