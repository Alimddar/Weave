import { Link } from 'react-router-dom'
import { FaCode, FaLightbulb, FaMapMarkerAlt, FaRegClock, FaTrophy } from 'react-icons/fa'
import type { EventCardItem } from '../../features/events/types'

type EventCardProps = {
  event: EventCardItem
}

function EventCard({ event }: EventCardProps) {
  const categoryIcon =
    event.category === 'Competition' ? (
      <FaTrophy aria-hidden="true" />
    ) : event.category === 'Hackathon' ? (
      <FaCode aria-hidden="true" />
    ) : (
      <FaLightbulb aria-hidden="true" />
    )

  return (
    <article className="event-card">
      <div className="event-cover">
        <span>
          {categoryIcon} {event.coverLabel}
        </span>
        <small>{event.environment}</small>
      </div>
      <div className="event-body">
        <h3>{event.title}</h3>
        <p className="event-organizers">
          Organizers: {event.organizers.map((item) => item.name).join(', ')}
        </p>
        <p className="event-meta-inline">
          <FaMapMarkerAlt aria-hidden="true" /> {event.venue}
        </p>
        <p className="event-meta-inline">
          <FaRegClock aria-hidden="true" /> {event.time}
        </p>
        <p>{event.shortDescription}</p>
        <Link to={`/events/${event.slug}`} className="event-detail-btn">
          View Details
        </Link>
      </div>
    </article>
  )
}

export default EventCard
