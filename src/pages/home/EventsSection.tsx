import { ArrowUpRight, Clock3, MapPin, Video } from 'lucide-react'
import SectionHeading from '../../components/ui/SectionHeading'
import { previewEvents } from './home.data'
import type { PreviewEvent } from './home.data'

function formatDate(value: string, options: Intl.DateTimeFormatOptions) {
  return new Intl.DateTimeFormat('en-US', { ...options, timeZone: 'UTC' })
    .format(new Date(`${value}T12:00:00Z`))
}

function EventCard({ event }: { event: PreviewEvent }) {
  return (
    <article className="event-card" data-theme={event.theme}>
      <div className="event-art">
        <img src={event.image} alt="" loading="lazy" />
        <span className="event-category">{event.category}</span>
        <time className="event-date" dateTime={event.date}>
          <span>{formatDate(event.date, { month: 'short' })}</span>
          <strong>{formatDate(event.date, { day: 'numeric' })}</strong>
        </time>
      </div>
      <div className="event-content">
        <div className="event-meta muted">
          <Clock3 size={14} aria-hidden="true" />
          {formatDate(event.date, { month: 'short', day: 'numeric' })} · {event.time}
        </div>
        <h3><a href={`/events/${event.id}`}>{event.title}</a></h3>
        <p className="muted">{event.description}</p>
        <div className="event-footer">
          <span className="muted">
            {event.isOnline ? <Video size={14} aria-hidden="true" /> : <MapPin size={14} aria-hidden="true" />}
            {event.location}
          </span>
          <a className="event-arrow" href={`/events/${event.id}`} aria-label={`View details for ${event.title}`}>
            <ArrowUpRight size={18} aria-hidden="true" />
          </a>
        </div>
        <span className="event-sample muted">Example event · for preview</span>
      </div>
    </article>
  )
}

export default function EventsSection() {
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
      <p className="sample-disclaimer muted">Example events for this preview. These are not scheduled activities.</p>
      <div className="events-grid">
        {previewEvents.map((event) => <EventCard key={event.id} event={event} />)}
      </div>
    </section>
  )
}
