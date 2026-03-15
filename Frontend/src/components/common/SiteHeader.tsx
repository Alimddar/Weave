import { Link, NavLink, useNavigate } from 'react-router-dom'
import { FaUsers } from 'react-icons/fa'
import logo from '../../assets/logo.png'
import { clearAuthToken } from '../../config/auth'
import { useTeamContext } from '../../features/team/TeamContext'

function SiteHeader() {
  const navigate = useNavigate()
  const { selectedTeam } = useTeamContext()

  function handleLogout() {
    clearAuthToken()
    navigate('/auth/login?mode=login', { replace: true })
  }

  return (
    <header className="site-header">
      <div className="header-brand-stack">
        <div className="brand">
          <img src={logo} alt="Weave logo" className="brand-logo" />
          <span>Weave</span>
        </div>
        {selectedTeam ? (
          <Link to={`/${selectedTeam.slug}`} className="header-team-badge">
            <FaUsers aria-hidden="true" /> {selectedTeam.name}
          </Link>
        ) : null}
      </div>
      <nav className="site-nav" aria-label="Main navigation">
        <NavLink to="/events">Event</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/contact">Contact</NavLink>
        <button type="button" className="nav-logout" onClick={handleLogout}>
          Logout
        </button>
      </nav>
    </header>
  )
}

export default SiteHeader
