import { useEffect, useRef } from 'react'

const filmPath = '/assets/motion/12137344-ink'

export default function HeroFilm({ playing }) {
  const video = useRef(null)

  useEffect(() => {
    if (!playing) return

    const film = video.current
    let visible = false

    function syncPlayback() {
      if (!visible || document.hidden) {
        film.pause()
        return
      }

      if (!film.hasAttribute('src')) {
        if (!film.canPlayType('video/mp4')) return
        const resolution = matchMedia('(max-width: 700px)').matches ? '720' : '1080'
        film.src = `${filmPath}-${resolution}.mp4`
      }
      film.play().catch(() => {}) // The poster remains available if video playback is blocked.
    }

    const observer = new IntersectionObserver(([entry]) => {
      visible = entry.intersectionRatio >= .2
      syncPlayback()
    }, { threshold: .2 })
    observer.observe(film)
    document.addEventListener('visibilitychange', syncPlayback)

    return () => {
      observer.disconnect()
      document.removeEventListener('visibilitychange', syncPlayback)
      film.pause()
    }
  }, [playing])

  return (
    <video ref={video} className="hero-film" poster={`${filmPath}.webp`} muted loop playsInline preload="none" aria-hidden="true" />
  )
}
