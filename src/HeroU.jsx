import { useEffect, useRef, useState } from 'react'
import { Arrow } from './components.jsx'
import HeroUArtwork from './HeroUArtwork.jsx'

const techniques = [
  {
    id: 'illustrator',
    app: 'Illustrator',
    artwork: 'A U cut from coral stripes, blue shapes, and a golden offset layer',
    lesson: 'draw with the Pen tool',
    href: 'https://www.adobe.com/learn/illustrator/web/draw-vector-paths-with-pen-pencil-tools',
  },
  {
    id: 'photoshop',
    app: 'Photoshop',
    artwork: 'Delicate Arch and a Canyonlands night sky layered inside the U',
    lesson: 'combine photos with masks',
    href: 'https://www.adobe.com/learn/photoshop/web/selection-layer-mask-for-compositing',
  },
  {
    id: 'indesign',
    app: 'InDesign',
    artwork: 'A large red U printed across a two-page magazine spread',
    lesson: 'set margins and columns',
    href: 'https://www.adobe.com/learn/indesign/web/margins-and-columns',
  },
  {
    id: 'after-effects',
    app: 'After Effects',
    artwork: 'A U with staggered outlines that show positions in a motion sequence',
    lesson: 'animate with keyframes',
    href: 'https://www.adobe.com/learn/after-effects/web/animate-group-layers',
  },
  {
    id: 'lightroom',
    app: 'Lightroom',
    artwork: 'Utah aspens on both sides of a U, in grayscale and in warm fall color',
    lesson: 'color-grade a photo',
    href: 'https://www.adobe.com/learn/lightroom-cc/web/adjust-photo-tone-with-color-grading',
  },
  {
    id: 'fresco',
    app: 'Fresco',
    artwork: 'A U painted with overlapping blue and coral watercolor washes',
    lesson: 'paint with live brushes',
    href: 'https://helpx.adobe.com/fresco/desktop/draw-paint-animate-and-share/live-brushes.html',
  },
]

export default function HeroU() {
  const [index, setIndex] = useState(0)
  const [playing, setPlaying] = useState(() => !window.matchMedia('(prefers-reduced-motion: reduce)').matches)
  const stage = useRef(null)
  const technique = techniques[index]

  useEffect(() => {
    if (!playing) return

    let visible = false
    let timer

    function updateTimer() {
      window.clearInterval(timer)
      if (visible && !document.hidden) {
        timer = window.setInterval(() => setIndex((current) => (current + 1) % techniques.length), 3600)
      }
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .5
      updateTimer()
    }, { threshold: .5 })

    observer.observe(stage.current)
    document.addEventListener('visibilitychange', updateTimer)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', updateTimer)
      window.clearInterval(timer)
    }
  }, [playing])

  function nextArtwork() {
    setIndex((current) => (current + 1) % techniques.length)
  }

  function remix() {
    setPlaying(false)
    nextArtwork()
  }

  function togglePlayback() {
    if (!playing) nextArtwork()
    setPlaying((current) => !current)
  }

  return (
    <div className="hero-u" data-mode={technique.id} role="group" aria-label="Explore Adobe techniques">
      <div className="artboard-stage" ref={stage}>
        <button type="button" className="artboard" onClick={remix} aria-labelledby="artboard-action">
          <span className="artboard-canvas">
            <HeroUArtwork active={technique.id} label={technique.artwork} />
            <span className="artboard-selection" aria-hidden="true">
              <i /><i /><i /><i />
            </span>
          </span>
          <span id="artboard-action" className="artboard-action">Remix the U <span aria-hidden="true">→</span></span>
        </button>
        <button type="button" className="artboard-playback" onClick={togglePlayback} aria-label={playing ? 'Pause artwork playback' : 'Play artwork automatically'} data-playing={playing}>
          <svg width="16" height="16" viewBox="0 0 16 16" aria-hidden="true">
            <path fill="currentColor" d={playing ? 'M3 2h3v12H3Zm7 0h3v12h-3Z' : 'M4 2l10 6-10 6Z'} />
          </svg>
        </button>
      </div>
      <div className="artboard-tools">
        <p className="artboard-mode" role="status" aria-live={playing ? 'off' : undefined}>
          {technique.app}<span className="sr-only">. {technique.artwork}</span>
        </p>
        <a className="hero-u-lesson text-link" href={technique.href}>
          <span>Learn to {technique.lesson}</span><Arrow external />
        </a>
      </div>
    </div>
  )
}
