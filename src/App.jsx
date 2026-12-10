import { useEffect, useEffectEvent, useLayoutEffect, useRef, useState } from 'react'
import { flushSync } from 'react-dom'
import Blogs, { BlogPost } from './Blogs.jsx'
import Events from './Events.jsx'
import HeroFilm from './HeroFilm.jsx'
import HeroU from './HeroU.jsx'
import { letter } from './HeroUArtwork.jsx'
import { ActionLink, Brand } from './components.jsx'
import { contactEmail, getBoardMembers, links, resources } from './siteData.js'

const navigation = [
  ['Events', '#events'], ['Blogs', '#blogs'], ['Resources', '#resources'], ['About', '#about'], ['Contact', '#contact'],
]

function Header({ home }) {
  const [open, setOpen] = useState(false)
  const toggle = useRef(null)
  const page = home ? '' : '/'

  function closeOnEscape(event) {
    if (event.key === 'Escape' && open) {
      setOpen(false)
      toggle.current.focus()
    }
  }

  function goToSection(event) {
    if (!home || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return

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
        <Brand href={`${page}#home`} onClick={goToSection} />
        <button ref={toggle} type="button" className="menu-toggle" aria-expanded={open} aria-controls="site-navigation" onClick={() => setOpen(!open)}>
          {open ? 'Close' : 'Menu'} <span className="menu-glyph" aria-hidden="true" />
        </button>
        <nav id="site-navigation" className={open ? 'nav is-open' : 'nav'} aria-label="Main navigation">
          {navigation.map(([label, hash]) => <a key={hash} href={`${page}${hash}`} onClick={goToSection}>{label}</a>)}
          <a className="nav-join" href={`${page}#get-involved`} onClick={goToSection}>Get involved</a>
        </nav>
      </div>
    </header>
  )
}

function Hero({ onSeeEvents }) {
  const [playing, setPlaying] = useState(() => !matchMedia('(prefers-reduced-motion: reduce)').matches && !navigator.connection?.saveData)

  useEffect(() => {
    const preference = matchMedia('(prefers-reduced-motion: reduce)')
    function reduceMotion() {
      if (preference.matches) setPlaying(false)
    }
    preference.addEventListener('change', reduceMotion)
    return () => preference.removeEventListener('change', reduceMotion)
  }, [])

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
    document.fonts.load('850 1em "DM Sans"').catch(() => []).then(() => {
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
      <HeroFilm playing={playing} />
      <div className="wrap hero-inner">
        <div className="hero-copy">
          <h1 id="hero-title" tabIndex={-1}>
            <span className="hero-line"><span>Creative workshops</span></span>{' '}
            <span className="hero-line"><span>for students</span></span>
          </h1>
          <div className="hero-caption">
            <p className="hero-lead">Try new tools and make things with other University of Utah students. All majors are welcome.</p>
            <ActionLink href="#events" onClick={onSeeEvents}>
              <span className="workshop-cta-window">
                <span className="workshop-cta-track">
                  Find a workshop
                  <span aria-hidden="true">Find a workshop</span>
                </span>
              </span>
            </ActionLink>
          </div>
        </div>
        <HeroU playing={playing} onPlaybackChange={setPlaying} />
      </div>
    </section>
  )
}

function Resources() {
  return (
    <section id="resources" className="section resources" aria-labelledby="resources-title">
      <div className="wrap">
        <h2 id="resources-title" className="resources-heading">Creative resources</h2>
        <ul className="resource-list">
          {resources.map((resource) => (
            <li key={resource.href} data-resource={resource.id}>
              <a href={resource.href}>
                {resource.image && <img className="resource-photo" src={resource.image} width={resource.width} height={resource.height} alt={resource.alt} loading="lazy" decoding="async" />}
                <div className="resource-copy">
                  <div><h3>{resource.title}</h3><p>{resource.description}</p></div>
                </div>
              </a>
            </li>
          ))}
        </ul>
      </div>
    </section>
  )
}

function BoardMember({ member }) {
  const [failedPhoto, setFailedPhoto] = useState(null)
  const initials = member.name.trim().split(/\s+/).slice(0, 2).map((part) => Array.from(part)[0]).join('')
  const photo = member.photo !== failedPhoto ? member.photo : null

  return (
    <li className="board-member">
      <div className="board-portrait" aria-hidden="true">
        <div className="board-portrait-media">
          {photo ? (
            <img src={photo} alt="" loading="lazy" decoding="async" onError={() => setFailedPhoto(photo)} />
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
  const [members, setMembers] = useState(null)
  const [loadError, setLoadError] = useState(false)

  useEffect(() => {
    const controller = new AbortController()
    getBoardMembers(controller.signal)
      .then((rows) => {
        if (!controller.signal.aborted) setMembers(rows)
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoadError(true)
      })
    return () => controller.abort()
  }, [])

  let boardStatus = ''
  if (loadError) boardStatus = 'The executive board could not be loaded.'
  else if (!members) boardStatus = 'Loading board members…'
  else if (!members.length) boardStatus = 'No board members are listed yet.'

  return (
    <section id="about" className="section about" aria-labelledby="about-title">
      <div className="wrap">
        <div className="about-intro">
          <div className="about-copy">
            <h2 id="about-title">About us</h2>
            <p className="about-statement">We try creative tools, share what we learn, and help each other finish projects.</p>
            <p>We’re University of Utah students, and you don’t need prior experience to join us.</p>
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
          <div role="status">{boardStatus}</div>
          {members?.length > 0 && (
            <ul className="board-list" role="list" aria-labelledby="board-title">
              {members.map((member) => <BoardMember key={member.id} member={member} />)}
            </ul>
          )}
        </div>
      </div>
    </section>
  )
}

function GetInvolved() {
  return (
    <section id="get-involved" className="section involved" aria-labelledby="involved-title">
      <div className="wrap">
        <div className="involved-layout">
          <div className="involved-copy">
            <div className="involved-intro">
              <h2 id="involved-title">Get involved</h2>
              <p>Bring an idea, a draft, or just your curiosity. There’s room for all three.</p>
            </div>
            <div className="involved-invitation">
              <h3>Become an ambassador</h3>
              <p>Meet other students and help bring creative workshops to campus.</p>
              <ActionLink href={links.application}>Apply as an ambassador</ActionLink>
            </div>
          </div>
          <figure className="involved-photo">
            <img src="/assets/images/ambassador-table.jpg" width="1120" height="840" alt="The Adobe Student Ambassadors table with student publication samples and event materials" loading="lazy" decoding="async" />
          </figure>
        </div>
        <ul className="opportunities">
          <li><h3>Join the executive board</h3><p>Plan events, support student projects, and help shape the program.</p><a className="text-link" href={links.application}>Apply to the board</a></li>
          <li><h3>Follow the community</h3><p>See what we’re making and get updates between workshops.</p><a className="text-link" href={links.instagram}>Find us on Instagram</a></li>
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

function Contact({ home }) {
  const [copyStatus, setCopyStatus] = useState('')
  const [revealed, setRevealed] = useState(null)
  const content = useRef(null)

  useEffect(() => {
    if (!('IntersectionObserver' in window)) return

    const revealThreshold = .15
    const observer = new IntersectionObserver(([entry]) => {
      if (entry.intersectionRatio >= revealThreshold) {
        setRevealed(true)
      } else if (!entry.isIntersecting && entry.boundingClientRect.top >= window.innerHeight) {
        setRevealed(false)
      }
    }, { threshold: [0, revealThreshold] })

    observer.observe(content.current)
    return () => observer.disconnect()
  }, [])

  async function copyEmail() {
    try {
      await navigator.clipboard.writeText(contactEmail)
      setCopyStatus('copied')
    } catch {
      setCopyStatus('manual')
    }
  }

  return (
    <footer id="contact" className="footer" data-revealed={revealed ?? undefined}>
      <div className="wrap" ref={content}>
        <div className="footer-main">
          <div><h2>Contact</h2><p>Questions, ideas, or something you’d like us to try?</p></div>
          <svg className="footer-art" viewBox="30 16 190 178" aria-hidden="true">
            <path d={letter} fill="var(--coral)" transform="translate(8 8)" />
            <path d={letter} fill="var(--lavender)" />
          </svg>
          <div className="footer-actions">
            <button className="text-link copy-email" type="button" onClick={copyEmail}>Copy email address</button>
            <a className="text-link" href={links.feedback}>Share feedback</a>
            <div className="copy-email-status" role="status">
              {copyStatus === 'copied' && 'Email address copied.'}
              {copyStatus === 'manual' && <>Copy the address manually.<br />{contactEmail}</>}
            </div>
          </div>
        </div>
        <div className="footer-base">
          <Brand footer href={home ? '#home' : '/#home'} />
          <a className="text-link back-to-top" href={home ? '#home' : '#main'} onClick={home ? backToTop : undefined}>Back to top</a>
        </div>
      </div>
    </footer>
  )
}

function Home() {
  const [eventPeriod, setEventPeriod] = useState('upcoming')

  useLayoutEffect(() => {
    const previous = window.history.state?.blogReturn
    if (previous) {
      window.scrollTo({ top: previous.top, behavior: 'instant' })
      const frame = requestAnimationFrame(() => {
        document.getElementById(previous.postId)?.closest('a')?.focus({ preventScroll: true })
      })
      return () => cancelAnimationFrame(frame)
    }

    const id = window.location.hash.slice(1)
    if (!id || id === 'home') return
    // The fragment target is available once React has mounted the page.
    document.getElementById(id === 'community' ? 'blogs' : id)?.scrollIntoView({ block: 'start', behavior: 'instant' })
  }, [])

  return (
    <>
      <Hero onSeeEvents={() => setEventPeriod('upcoming')} />
      <Events period={eventPeriod} onPeriodChange={setEventPeriod} />
      <Blogs />
      <Resources />
      <About />
      <GetInvolved />
    </>
  )
}

function readPage() {
  return { slug: new URLSearchParams(window.location.search).get('post'), animate: true }
}

function canAnimateBlogNavigation() {
  return typeof document.startViewTransition === 'function' && !matchMedia('(prefers-reduced-motion: reduce)').matches
}

export default function App() {
  const [{ slug, animate }, setPage] = useState(readPage)
  const activeTransition = useRef(null)
  const openedPostHere = useRef(false)
  const home = slug === null

  function animateBlogNavigation(update) {
    activeTransition.current?.skipTransition()
    const transition = document.startViewTransition(update)
    activeTransition.current = transition
    transition.finished.finally(() => {
      if (activeTransition.current === transition) activeTransition.current = null
    })
  }

  const restorePage = useEffectEvent(() => {
    const next = readPage()
    const update = () => flushSync(() => setPage(next))
    const returningToBlogs = !home && next.slug === null && (window.history.state?.blogReturn || window.location.hash === '#blogs')

    if (returningToBlogs && canAnimateBlogNavigation()) animateBlogNavigation(update)
    else update()
  })

  useEffect(() => {
    const onPopState = () => restorePage()
    window.addEventListener('popstate', onPopState)
    return () => window.removeEventListener('popstate', onPopState)
  }, [])

  function followBlogLink(event) {
    if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
    const link = event.target.closest('.blog-link, .blog-back')
    if (!link || !canAnimateBlogNavigation()) return

    event.preventDefault()
    if (activeTransition.current) return
    const destination = new URL(link.href)

    if (!home) {
      if (openedPostHere.current && window.history.state?.fromBlogs) {
        window.history.back()
      } else {
        animateBlogNavigation(() => {
          window.history.pushState(null, '', destination)
          flushSync(() => setPage(readPage()))
          document.getElementById('blogs-title').focus({ preventScroll: true })
        })
      }
      return
    }

    const blogReturn = { top: window.scrollY, postId: link.id }
    // Restore the list position when it has been rendered for the return transition.
    window.history.scrollRestoration = 'manual'
    window.history.replaceState({ ...window.history.state, blogReturn }, '', '#blogs')

    animateBlogNavigation(() => {
      window.history.pushState({ fromBlogs: true }, '', destination)
      window.history.scrollRestoration = 'auto'
      openedPostHere.current = true
      flushSync(() => setPage({ slug: destination.searchParams.get('post'), animate: false }))
      document.getElementById('post-title').focus({ preventScroll: true })
      window.scrollTo({ top: 0, behavior: 'instant' })
    })
  }

  return (
    <>
      <a className="skip-link" href="#main">Skip to content</a>
      <Header home={home} />
      <main id="main" tabIndex={-1} onClick={followBlogLink}>
        {home ? <Home /> : <BlogPost slug={slug} animate={animate} />}
      </main>
      <Contact home={home} />
    </>
  )
}
