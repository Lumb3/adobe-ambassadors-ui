import { useEffect, useRef, useState } from 'react'
import { Arrow } from './components.jsx'
import HeroUArtwork from './HeroUArtwork.jsx'

const techniques = [
  {
    id: 'illustrator',
    app: 'Illustrator',
    artwork: 'A coral U with anchor points and handles tracing its curves',
    lesson: 'Draw with the Pen tool',
    href: 'https://www.adobe.com/learn/illustrator/web/draw-vector-paths-with-pen-pencil-tools',
  },
  {
    id: 'photoshop',
    app: 'Photoshop',
    artwork: 'Delicate Arch and a Canyonlands night sky layered inside the U',
    lesson: 'Combine photos with masks',
    href: 'https://www.adobe.com/learn/photoshop/web/selection-layer-mask-for-compositing',
  },
  {
    id: 'indesign',
    app: 'InDesign',
    artwork: 'A large red U printed across a two-page magazine spread',
    lesson: 'Set margins and columns',
    href: 'https://www.adobe.com/learn/indesign/web/margins-and-columns',
  },
  {
    id: 'after-effects',
    app: 'After Effects',
    artwork: 'A U with staggered outlines that show positions in a motion sequence',
    lesson: 'Animate with keyframes',
    href: 'https://www.adobe.com/learn/after-effects/web/animate-group-layers',
  },
  {
    id: 'lightroom',
    app: 'Lightroom',
    artwork: 'Utah aspens on both sides of a U, in grayscale and in warm fall color',
    lesson: 'Color-grade a photo',
    href: 'https://www.adobe.com/learn/lightroom-cc/web/adjust-photo-tone-with-color-grading',
  },
  {
    id: 'fresco',
    app: 'Fresco',
    artwork: 'A U painted with overlapping blue and coral watercolor washes',
    lesson: 'Paint with live brushes',
    href: 'https://helpx.adobe.com/fresco/desktop/draw-paint-animate-and-share/live-brushes.html',
  },
]

const rotationDelay = 3600

export default function HeroU() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(false)
  const [reducedMotion, setReducedMotion] = useState(() => window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const [visible, setVisible] = useState(false)
  const artwork = useRef(null)
  const technique = techniques[index]

  useEffect(() => {
    const preference = window.matchMedia('(prefers-reduced-motion: reduce)')
    const update = () => setReducedMotion(preference.matches)
    preference.addEventListener('change', update)
    return () => preference.removeEventListener('change', update)
  }, [])

  useEffect(() => {
    const observer = new IntersectionObserver(([entry]) => setVisible(entry.isIntersecting), { threshold: 0.5 })
    observer.observe(artwork.current)
    return () => observer.disconnect()
  }, [])

  useEffect(() => {
    if (!playing || reducedMotion || !visible) return

    let timer
    function scheduleRotation() {
      window.clearInterval(timer)
      if (!document.hidden) {
        timer = window.setInterval(() => setIndex((previous) => (previous + 1) % techniques.length), rotationDelay)
      }
    }

    scheduleRotation()
    document.addEventListener('visibilitychange', scheduleRotation)
    return () => {
      window.clearInterval(timer)
      document.removeEventListener('visibilitychange', scheduleRotation)
    }
  }, [playing, reducedMotion, visible])

  function pause() {
    setPlaying(false)
  }

  function togglePlayback() {
    if (!playing) setIndex((previous) => (previous + 1) % techniques.length)
    setPlaying(!playing)
  }

  return (
    <div ref={artwork} className="hero-u" role="group" aria-label="Explore Adobe techniques">
      <HeroUArtwork active={technique.id} label={technique.artwork} />
      <div className="hero-u-details">
        <label className="hero-u-label" htmlFor="hero-u-app">Adobe app</label>
        <div className="hero-u-controls">
          <select id="hero-u-app" value={index} onFocus={pause} onChange={(event) => {
            pause()
            setIndex(Number(event.target.value))
          }}>
            {techniques.map(({ app }, position) => <option key={app} value={position}>{app}</option>)}
          </select>
          {!reducedMotion && (
            <button type="button" className="hero-u-playback" onClick={togglePlayback} aria-label={playing ? 'Pause style rotation' : 'Play style rotation'} data-playing={playing}>
              <span aria-hidden="true" className={playing ? 'pause-icon' : 'play-icon'} />
            </button>
          )}
        </div>
        <a className="hero-u-lesson" href={technique.href} onFocus={pause}>
          {technique.lesson}<Arrow external />
        </a>
      </div>
    </div>
  )
}
