import { useEffect, useLayoutEffect, useRef, useState } from 'react'
import { ActionLink } from './components.jsx'
import { eventTimeZone, getEventDate, getEvents, links } from './siteData.js'

const weekdays = ['Sunday', 'Monday', 'Tuesday', 'Wednesday', 'Thursday', 'Friday', 'Saturday']
const monthFormat = new Intl.DateTimeFormat('en-US', { month: 'long', year: 'numeric', timeZone: 'UTC' })
const shortMonthFormat = new Intl.DateTimeFormat('en-US', { month: 'short', timeZone: 'UTC' })
const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'full', timeZone: 'UTC' })
const endpointDate = { month: 'short', day: 'numeric', timeZone: eventTimeZone }
const monthDayFormat = new Intl.DateTimeFormat('en-US', endpointDate)
const monthDayYearFormat = new Intl.DateTimeFormat('en-US', { ...endpointDate, year: 'numeric' })
const timeFormat = new Intl.DateTimeFormat('en-US', { timeStyle: 'short', timeZone: eventTimeZone })

function EventTime({ item }) {
  if (item.date === item.endDate) {
    return (
      <p className="event-time">
        {timeFormat.formatRange(item.startsAt, item.endsAt)} <abbr title="Mountain Time">MT</abbr>
      </p>
    )
  }

  const sameYear = item.date.slice(0, 4) === item.endDate.slice(0, 4)
  const endDateFormat = sameYear ? monthDayFormat : monthDayYearFormat
  return (
    <p className="event-time event-time-range">
      <time dateTime={item.startsAt.toISOString()}>
        {monthDayYearFormat.format(item.startsAt)} at {timeFormat.format(item.startsAt)}
      </time>{' '}
      <span>to <time dateTime={item.endsAt.toISOString()}>
        {endDateFormat.format(item.endsAt)} at {timeFormat.format(item.endsAt)}
      </time></span>
    </p>
  )
}

function EventDetails({ item, inCalendar = false }) {
  return (
    <div className="event-ticket">
      <div className="event-ticket-copy">
        {inCalendar && (
          <><h4>{item.title}</h4>{item.category && <p className="detail-label">{item.category}</p>}</>
        )}
        <EventTime item={item} />
        <p>{item.description}</p>
      </div>
      <div className="event-ticket-actions">
        <a className="text-link event-location" href={item.location.url} target="_blank" rel="noopener noreferrer">
          <svg width="18" height="18" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="1.75" strokeLinecap="round" strokeLinejoin="round" aria-hidden="true">
            <path d="M20 10c0 5.5-8 11-8 11s-8-5.5-8-11a8 8 0 1 1 16 0Z" />
            <circle cx="12" cy="10" r="2.5" />
          </svg>
          <span>{item.location.name}</span>
        </a>
        {item.status === 'upcoming' ? (
          <a className="button" href={item.registrationUrl} target="_blank" rel="noopener noreferrer">Register</a>
        ) : <p className="detail-label">Registration closed</p>}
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
        const id = encodeURIComponent(item.id)
        const titleId = `event-title-${id}`
        const detailsId = `event-details-${id}`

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
              <span className="event-info"><span className="event-title" id={titleId}>{item.title}</span>{item.category && <span>{item.category}</span>}</span>
              <span className="event-action" aria-hidden="true"><span className="event-action-label">{expanded ? 'Hide details' : 'Event details'}</span><span className="event-disclosure" /></span>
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

function EventCalendar({ items, initialDate }) {
  const firstMonth = items[0].date.slice(0, 7)
  const lastMonth = items.at(-1).date.slice(0, 7)
  const [selectedMonth, setMonth] = useState(initialDate.slice(0, 7))
  const [selectedDate, setSelectedDate] = useState(initialDate)
  const calendar = useRef(null)
  const monthTransition = useRef(null)
  const boundedMonth = selectedMonth < firstMonth ? firstMonth : selectedMonth
  const month = boundedMonth > lastMonth ? lastMonth : boundedMonth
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

  const activeDate = eventsByDate.has(selectedDate) ? selectedDate : eventsByDate.keys().next().value
  const activeEvents = eventsByDate.get(activeDate) ?? []

  function moveMonth(step) {
    const next = new Date(Date.UTC(start.getUTCFullYear(), start.getUTCMonth() + step, 1))
    monthTransition.current = { step, height: calendar.current.getBoundingClientRect().height }
    setMonth(next.toISOString().slice(0, 7))
    setSelectedDate(null)
  }

  useLayoutEffect(() => {
    const transition = monthTransition.current
    monthTransition.current = null
    if (!transition || window.matchMedia('(prefers-reduced-motion: reduce)').matches) return

    const element = calendar.current
    const timing = { duration: 340, easing: 'cubic-bezier(.22, 1, .36, 1)' }
    const slide = element.querySelector('tbody').animate([
      { transform: `translateX(${transition.step * 1.75}rem)`, opacity: .25 },
      { transform: 'translateX(0)', opacity: 1 },
    ], timing)
    const height = element.getBoundingClientRect().height
    const resize = height !== transition.height && element.animate([
      { height: `${transition.height}px` },
      { height: `${height}px` },
    ], timing)
    return () => {
      slide.cancel()
      if (resize) resize.cancel()
    }
  }, [month])

  return (
    <div className="calendar-layout">
      <div className="calendar" ref={calendar}>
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
                        <button
                          className="calendar-day"
                          type="button"
                          data-upcoming={dayEvents.some((item) => item.status === 'upcoming') || undefined}
                          aria-pressed={activeDate === date}
                          aria-controls="calendar-details"
                          aria-label={`${dateFormat.format(new Date(date))}, ${dayEvents.map((item) => item.title).join(', ')}`}
                          onClick={() => setSelectedDate(date)}
                        >
                          <time dateTime={date}>{day}</time>
                          <span className="calendar-event-name" aria-hidden="true">{dayEvents[0].title}{dayEvents.length > 1 && ` +${dayEvents.length - 1}`}</span>
                          <span className="calendar-event-mark" aria-hidden="true" />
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
              <time className="calendar-selected-date" dateTime={activeDate}>{dateFormat.format(new Date(activeDate))}</time>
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
  const [events, setEvents] = useState(null)
  const [loadError, setLoadError] = useState(false)
  const [now, setNow] = useState(Date.now)
  const schedule = useRef(null)
  const previousHeight = useRef(null)

  useEffect(() => {
    const controller = new AbortController()
    getEvents(controller.signal)
      .then((items) => {
        if (controller.signal.aborted) return
        setNow(Date.now())
        setEvents(items)
      })
      .catch(() => {
        if (!controller.signal.aborted) setLoadError(true)
      })
    return () => controller.abort()
  }, [])

  const upcoming = events?.find((item) => item.startsAt.getTime() > now)
  const nextStart = upcoming?.startsAt.getTime()

  useEffect(() => {
    if (nextStart === undefined) return
    const delay = Math.min(Math.max(0, nextStart - Date.now()), 2_147_483_647)
    const timer = window.setTimeout(() => setNow(Date.now()), delay)
    return () => window.clearTimeout(timer)
  }, [nextStart, now])

  const scheduleEvents = (events ?? []).map((item) => ({
    ...item,
    status: item.startsAt.getTime() > now ? 'upcoming' : 'past',
    endDate: getEventDate(item.endsAt),
  }))
  const listEvents = scheduleEvents.filter((item) => item.status === period)
  if (period === 'past') listEvents.reverse()
  const scheduleMessage = loadError ? 'Events could not be loaded.' : events === null ? 'Loading events…' : null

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
          {view === 'list' && <fieldset className="event-filters">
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
          </fieldset>}
        </div>
        <div className="schedule-toolbar">
          <p className="schedule-label">All times in Mountain Time</p>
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
            {listEvents.length ? <EventList key={period} items={listEvents} /> : <p role="status">{scheduleMessage ?? `No ${period} events are listed.`}</p>}
          </div>
          <div id="schedule-calendar" hidden={view !== 'calendar'}>
            {scheduleEvents.length ? (
              <EventCalendar items={scheduleEvents} initialDate={upcoming?.date ?? scheduleEvents.at(-1).date} />
            ) : <p role="status">{scheduleMessage ?? 'No events are listed.'}</p>}
          </div>
        </div>
        <div className="section-tail">
          <p>Have an event or project to share with campus?</p>
          <ActionLink href={links.promotion} target="_blank"  rel="noopener noreferrer">Request promotion</ActionLink>
        </div>
      </div>
    </section>
  )
}
