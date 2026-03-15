import type { EventCardItem } from '../../features/events/types'
import EventCard from './EventCard'
import { Link } from 'react-router-dom'

type EventPageViewProps = {
  events: EventCardItem[]
  isLoading: boolean
  isError: boolean
  errorMessage: string | null
}

function EventPageView({
  events,
  isLoading,
  isError,
  errorMessage,
}: EventPageViewProps) {
  const groupedEvents: Array<{
    title: EventCardItem['category']
    items: EventCardItem[]
  }> = [
    {
      title: 'Competition',
      items: events.filter((item) => item.category === 'Competition'),
    },
    {
      title: 'Hackathon',
      items: events.filter((item) => item.category === 'Hackathon'),
    },
    {
      title: 'Ideathon',
      items: events.filter((item) => item.category === 'Ideathon'),
    },
  ]

  if (isLoading) {
    return <p className="workspace-note">Loading events...</p>
  }

  if (isError) {
    return <p className="workspace-note workspace-note-error">{errorMessage}</p>
  }

  return (
    <section className="event-page">
      <div className="workspace-title-row">
        <h1>Event Hub</h1>
        <p>{events.length} active events</p>
      </div>

      {groupedEvents.map((group) => (
        <section key={group.title} className="event-category-block" id="event-list">
          <h2>{group.title}s</h2>
          {group.items.length ? (
            <div className="event-grid">
              {group.items.map((event) => (
                <EventCard key={event.slug} event={event} />
              ))}
            </div>
          ) : (
            <p className="workspace-note">No {group.title.toLowerCase()} events yet.</p>
          )}
        </section>
      ))}

      <section className="workspace-note-card">
        <h2>Contact</h2>
        <p  style={{marginBottom: "15px"}}>Need help with registration or team matching? Reach out to our support desk.</p>
        <Link to="/contact" className="event-detail-btn"> 
          Open Contact Page
        </Link>
      </section>
    </section>
  )
}

export default EventPageView
