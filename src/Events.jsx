import { useLayoutEffect, useRef, useState } from 'react'
import { Arrow } from './components.jsx'
import { events, links } from './siteData.js'

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const shortMonthFormat = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeZone: 'UTC' })
// Event times in the schedule are campus-local clock values.
const timeFormat = new Intl.DateTimeFormat('en-US', { timeStyle: 'short', timeZone: 'UTC' })

function EventDetails({ item, inCalendar = false }) {
  const start = item.startTime ? new Date(`${item.date}T${item.startTime}:00Z`) : null
  const eventTime = start && (item.endTime
    ? timeFormat.formatRange(start, new Date(`${item.date}T${item.endTime}:00Z`))
    : timeFormat.format(start))

  return (
    <div className="event-ticket">
      <div className="event-ticket-copy">
        {inCalendar && (
          <><h4>{item.title}</h4><p className="detail-label">{item.category}</p></>
        )}
        {eventTime && (
          <p className="event-time">
            <span className="event-clock" aria-hidden="true" />
            <span>{eventTime} <abbr title="Mountain Time">MT</abbr></span>
          </p>
        )}
        <p>{item.description}</p>
      </div>
      <div className="event-ticket-actions">
        {item.location && (
          <div className="event-venue">
            <p>{item.location.name}</p>
            <a className="text-link" href={item.location.mapsUrl}>Open in Google Maps <Arrow external /></a>
          </div>
        )}
        {item.status === 'upcoming' && item.registrationUrl ? (
          <a className="button" href={item.registrationUrl}>Registration preview <Arrow external /></a>
        ) : <p className="detail-label">{item.status === 'past' ? 'Registration closed' : 'Registration opens soon'}</p>}
      </div>
    </div>
  )
}

function EventList({ items }) {
  const [selectedId, setSelectedId] = useState(null)

  return (
    <ul className="event-list">
      {items.map((item) => {
        const expanded = selectedId === item.id
        const titleId = `event-title-${item.id}`
        const detailsId = `event-details-${item.id}`

        return (
          <li key={item.id} onKeyDown={(event) => {
            if (event.key !== 'Escape' || !expanded) return
            setSelectedId(null)
            event.currentTarget.querySelector('.event-row').focus()
          }}>
            <button className="event-row" type="button" aria-expanded={expanded} aria-controls={detailsId} onClick={() => setSelectedId(expanded ? null : item.id)}>
              <time dateTime={item.date}>
                <span>{shortMonthFormat.format(new Date(item.date))}</span><strong>{item.date.slice(-2)}</strong>
              </time>
              <span className="event-info"><span className="event-title" id={titleId}>{item.title}</span><span>{item.category}</span></span>
              <span className="event-action" aria-hidden="true"><span className="event-action-label">{expanded ? 'Hide details' : 'Event details'}</span><Arrow /></span>
            </button>
            <section id={detailsId} className="event-reveal" aria-labelledby={titleId} inert={!expanded}>
              <div className="event-reveal-clip"><EventDetails item={item} /></div>
            </section>
          </li>
        )
      })}
    </ul>
  )
}

function EventCalendar({ items, period }) {
  const firstMonth = items[0].date.slice(0, 7)
  const lastMonth = items.at(-1).date.slice(0, 7)
  const [month, setMonth] = useState(period === 'past' ? lastMonth : firstMonth)
  const [selectedDate, setSelectedDate] = useState(null)
  const start = new Date(`${month}-01T00:00:00Z`)
  const offset = start.getUTCDay()
  const daysInMonth = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + 1, 0)).getUTCDate()
  const weekCount = Math.ceil((offset + daysInMonth) / weekdays.length)
  const monthLabel = monthFormat.format(start)
  const eventsByDate = new Map()

  for (const item of items) {
    if (!item.date.startsWith(month)) continue
    const dayEvents = eventsByDate.get(item.date) ?? []
    dayEvents.push(item)
    eventsByDate.set(item.date, dayEvents)
  }

  const activeDate = selectedDate ?? eventsByDate.keys().next().value
  const activeEvents = eventsByDate.get(activeDate) ?? []

  function moveMonth(step) {
    const next = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + step, 1))
    setMonth(next.toISOString().slice(0, 7))
    setSelectedDate(null)
  }

  return (
    <div className="calendar-layout">
      <div className="calendar">
        <div className="calendar-heading">
          <h3 aria-live="polite">{monthLabel}</h3>
          <div className="calendar-controls">
            <button type="button" aria-label="Previous month" disabled={month === firstMonth} onClick={() => moveMonth(-1)}>←</button>
            <button type="button" aria-label="Next month" disabled={month === lastMonth} onClick={() => moveMonth(1)}>→</button>
          </div>
        </div>
        <table className="calendar-grid">
          <caption className="sr-only">Events for {monthLabel}</caption>
          <thead>
            <tr>{weekdays.map((day) => (
              <th key={day} scope="col"><span aria-hidden="true">{day.slice(0, 3)}</span><span className="sr-only">{day}</span></th>
            ))}</tr>
          </thead>
          <tbody>
            {Array.from({ length: weekCount }, (_, week) => (
              <tr key={week}>
                {weekdays.map((weekday, column) => {
                  const day = week * weekdays.length + column - offset + 1
                  if (day < 1 || day > daysInMonth) return <td key={weekday} className="calendar-empty" />

                  const date = `${month}-${String(day).padStart(2, '0')}`
                  const dayEvents = eventsByDate.get(date)

                  return (
                    <td key={weekday}>
                      {dayEvents ? (
                        <button className="calendar-day" type="button" aria-pressed={activeDate === date} aria-controls="calendar-details" aria-label={`${dateFormat.format(new Date(date))}, ${dayEvents.map((item) => item.title).join(', ')}`} onClick={() => setSelectedDate(date)}>
                          <time dateTime={date}>{day}</time>
                          <span className="calendar-event-name" aria-hidden="true">{dayEvents[0].title}{dayEvents.length > 1 && ` +${dayEvents.length - 1}`}</span>
                          <span className="calendar-event-dot" aria-hidden="true" />
                        </button>
                      ) : <time className="calendar-date" dateTime={date}>{day}</time>}
                    </td>
                  )
                })}
              </tr>
            ))}
          </tbody>
        </table>
      </div>
      <section className="calendar-details" id="calendar-details" aria-labelledby="calendar-details-title">
        <h3 id="calendar-details-title">Event details</h3>
        <div aria-live="polite">
          {activeDate ? (
            <>
              <time className="sr-only" dateTime={activeDate}>{dateFormat.format(new Date(activeDate))}</time>
              {activeEvents.map((item) => (
                <article className="calendar-event" key={item.id}>
                  <EventDetails item={item} inCalendar />
                </article>
              ))}
            </>
          ) : <p>No events are listed for this month.</p>}
        </div>
      </section>
    </div>
  )
}

export default function Events({ period, onPeriodChange }) {
  const [view, setView] = useState('list')
  const schedule = useRef(null)
  const previousHeight = useRef(null)
  const visibleEvents = events.filter((item) => item.status === period).sort((a, b) => a.date.localeCompare(b.date))
  const listEvents = period === 'past' ? [...visibleEvents].reverse() : visibleEvents

  function captureScheduleHeight() {
    if (window.matchMedia('(prefers-reduced-motion: reduce)').matches) return
    previousHeight.current = schedule.current.getBoundingClientRect().height
  }

  useLayoutEffect(() => {
    const from = previousHeight.current
    previousHeight.current = null
    if (from === null) return

    const panel = schedule.current.querySelector(`#schedule-${view}`)
    const reveal = panel.animate([
      { opacity: 0, transform: 'translateY(6px)' },
      { opacity: 1, transform: 'translateY(0)' },
    ], { duration: 240, easing: 'cubic-bezier(.22, 1, .36, 1)' })
    const height = schedule.current.getBoundingClientRect().height
    const resize = from === height ? null : schedule.current.animate([
      { height: `${from}px`, overflow: 'clip' },
      { height: `${height}px`, overflow: 'clip' },
    ], { duration: 320, easing: 'cubic-bezier(.25, .8, .25, 1)' })

    return () => {
      reveal.cancel()
      resize?.cancel()
    }
  }, [period, view])

  return (
    <section id="events" className="section events" aria-labelledby="events-title">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <h2 id="events-title">Events &amp; workshops</h2>
            <p>Try a tool, make something, or bring a project you’re working on.</p>
          </div>
          <fieldset className="event-filters">
            <legend className="sr-only">Event schedule</legend>
            {['upcoming', 'past'].map((option) => (
              <label key={option} className="event-filter">
                <input type="radio" name="event-period" value={option} checked={period === option} onChange={() => {
                  captureScheduleHeight()
                  onPeriodChange(option)
                }} />
                <span>{option === 'upcoming' ? 'Upcoming' : 'Past events'}</span>
              </label>
            ))}
          </fieldset>
        </div>
        <div className="schedule-toolbar">
          <p className="schedule-label">Preview schedule · {period === 'upcoming' ? 'Spring 2027' : 'Fall 2026'}</p>
          <div className="schedule-views" role="group" aria-label="Schedule view">
            {['list', 'calendar'].map((option) => (
              <button key={option} type="button" aria-pressed={view === option} aria-controls={`schedule-${option}`} onClick={() => {
                if (view === option) return
                captureScheduleHeight()
                setView(option)
              }}>
                {option === 'list' ? 'List' : 'Calendar'}
              </button>
            ))}
          </div>
        </div>
        <div ref={schedule} className="schedule-panels">
          <div id="schedule-list" hidden={view !== 'list'}>
            {listEvents.length ? <EventList key={period} items={listEvents} /> : <p>No events are listed.</p>}
          </div>
          <div id="schedule-calendar" hidden={view !== 'calendar'}>
            {visibleEvents.length ? <EventCalendar key={period} items={visibleEvents} period={period} /> : <p>No events are listed.</p>}
          </div>
        </div>
        <div className="section-tail">
          <p>Have an event or project to share with campus?</p>
          <a className="text-link" href={links.promotion}>Request promotion <Arrow external /></a>
        </div>
      </div>
    </section>
  )
}
