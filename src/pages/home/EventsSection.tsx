import { useEffect, useState } from 'react'
import { ArrowUpRight, Clock3, MapPin, Video } from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading'
import { formatEventDate, formatEventSchedule, getEventLocationUrl, getHomeEvents } from '../../lib/events.data'
import type { HomeEvent } from '../../lib/events.data'

type EventsState =
  | { status: 'loading' }
  | { status: 'success'; events: HomeEvent[] }
  | { status: 'error' }

const themes = ['peach', 'lilac', 'green'] as const

function getEventTheme(id: string) {
  // Vary colors by ID so they don't change on a re-render or refresh.
  const hash = Array.from(id).reduce((value, character) => (value * 31 + character.charCodeAt(0)) >>> 0, 0)
  return themes[hash % themes.length]
}

function getEventIllustration(title: string) {
  if (/meetup|coffee/i.test(title)) return '/images/student-meetup.svg'
  if (/challenge/i.test(title)) return '/images/poster-design-challenge.svg'
  return '/images/workshop-design.svg'
}

function EventCard({ event }: { event: HomeEvent }) {
  const href = `/events/${encodeURIComponent(event.id)}`
  const locationHref = getEventLocationUrl(event.location_url)
  const LocationIcon = event.is_online ? Video : MapPin
  const locationContent = <><LocationIcon size={14} aria-hidden="true" /><span>{event.location}</span></>

  return (
    <article className="event-card" data-theme={getEventTheme(event.id)}>
      <div className="event-art">
        <img src={getEventIllustration(event.title)} alt="" loading="lazy" />
        <span className="event-category">{event.is_online ? 'Online' : 'In person'}</span>
        <time className="event-date" dateTime={event.starts_at}>
          <span>{formatEventDate(event.starts_at, { month: 'short' })}</span>
          <strong>{formatEventDate(event.starts_at, { day: 'numeric' })}</strong>
        </time>
      </div>
      <div className="event-content">
        <div className="event-meta muted">
          <Clock3 size={14} aria-hidden="true" />
          <span>{formatEventSchedule(event)}</span>
        </div>
        <h3><a href={href}>{event.title}</a></h3>
        <p className="muted">{event.description}</p>
        <div className="event-footer">
          {locationHref ? (
            <a
              className="event-location muted"
              href={locationHref}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${event.location} (opens in a new tab)`}
            >
              {locationContent}
            </a>
          ) : (
            <span className="event-location muted">{locationContent}</span>
          )}
          <a className="event-arrow" href={href} aria-label={`View details for ${event.title}`}>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
      </div>
    </article>
  )
}

export default function EventsSection() {
  const [state, setState] = useState<EventsState>({ status: 'loading' })
  const [attempt, setAttempt] = useState(0)

  useEffect(() => {
    const controller = new AbortController()

    getHomeEvents(controller.signal)
      .then((events) => {
        if (!controller.signal.aborted) setState({ status: 'success', events })
      })
      .catch((error: unknown) => {
        if (controller.signal.aborted) return
        if (import.meta.env.DEV) console.error('[Events] Failed to load Supabase events:', error)
        setState({ status: 'error' })
      })

    return () => controller.abort()
  }, [attempt])

  function retry() {
    setState({ status: 'loading' })
    setAttempt((previous) => previous + 1)
  }

  return (
    <section id="upcoming" className="container home-section" aria-labelledby="events-title">
      <SectionHeading
        id="events-title"
        eyebrow="Events"
        title="Upcoming workshops and meetups"
        description="Choose an event to see its time, location, and how to attend."
        href="/events"
        action="See all events"
      />
      <p className="events-loading-message" role="status">
        {state.status === 'loading' ? 'Loading upcoming events…' : ''}
      </p>
      <div aria-busy={state.status === 'loading'}>
        {state.status === 'loading' && (
          <div className="events-grid events-grid-loading" aria-hidden="true">
            {Array.from({ length: 3 }, (_, index) => (
              <div className="event-card event-card-placeholder" key={index}>
                <div className="event-art" />
                <div className="event-content">
                  <span className="event-placeholder-line" />
                  <span className="event-placeholder-line" />
                  <span className="event-placeholder-line" />
                  <span className="event-placeholder-line" />
                </div>
              </div>
            ))}
          </div>
        )}
        {state.status === 'error' && (
          <div className="events-status" role="status">
            <p className="muted">We couldn’t load events. Please try again.</p>
            <button className="button button-secondary" onClick={retry}>Try again</button>
          </div>
        )}
        {state.status === 'success' && state.events.length === 0 && (
          <p className="events-status muted" role="status">No upcoming events are posted yet. Check back soon.</p>
        )}
        {state.status === 'success' && state.events.length > 0 && (
          <div className="events-grid">
            {state.events.map((event) => <EventCard key={event.id} event={event} />)}
          </div>
        )}
      </div>
    </section>
  )
}
