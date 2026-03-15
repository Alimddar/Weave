import { Link, NavLink } from 'react-router-dom'
import {
  FaInfoCircle,
  FaPen,
  FaPhoneAlt,
  FaTrophy,
  FaUsers,
} from 'react-icons/fa'
import { useTeamContext } from '../../features/team/TeamContext'

function EventSidebar() {
  const { selectedTeam } = useTeamContext()

  return (
    <aside className="event-sidebar">
      <p className="event-sidebar-label">Workspace</p>

      <div className="sidebar-team-pill-wrap">
        {selectedTeam ? (
          <Link to={`/${selectedTeam.slug}`} className="sidebar-team-pill sidebar-team-pill-active">
            <FaUsers aria-hidden="true" /> {selectedTeam.name}
          </Link>
        ) : (
          <span className="sidebar-team-pill">
            <FaUsers aria-hidden="true" /> No team yet
          </span>
        )}
      </div>

      <nav className="event-sidebar-nav" aria-label="Event sections">
        <NavLink to="/events">
          <FaTrophy aria-hidden="true" /> Event
        </NavLink>
        {selectedTeam ? (
          <NavLink to={`/${selectedTeam.slug}`}>
            <FaUsers aria-hidden="true" /> Team
          </NavLink>
        ) : (
          <span className="sidebar-disabled">Team</span>
        )}
        <NavLink to="/edit-info">
          <FaPen aria-hidden="true" /> Edit Info
        </NavLink>
        <NavLink to="/about">
          <FaInfoCircle aria-hidden="true" /> About
        </NavLink>
        <NavLink to="/contact">
          <FaPhoneAlt aria-hidden="true" /> Contact
        </NavLink>
      </nav>
    </aside>
  )
}

export default EventSidebar
