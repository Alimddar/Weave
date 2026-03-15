import type { EventDetail, EventTeam, UserProfile } from '../../features/events/types'

type TeamTableRow = {
  slug: string
  name: string
  memberCount: number
  maxMembers: number
  isAcceptingMembers: boolean
  isSample: boolean
}

const sampleTeamNames = [
  'Cloud Weavers',
  'Stack Pilots',
  'Nova Builders',
  'Hack Circuit',
  'Prompt Crew',
  'MVP Riders',
  'Sprint Syndicate',
  'Launch Squad',
  'Ops Foundry',
  'Pixel Founders',
  'Signal Crafters',
  'Velocity Minds',
]

function buildTeamTableRows(teams: EventTeam[], organizerMaxParticipants: number) {
  const rows: TeamTableRow[] = teams.map((team) => ({
    slug: team.slug,
    name: team.name,
    memberCount: team.memberCount,
    maxMembers: team.maxMembers,
    isAcceptingMembers: team.memberCount < team.maxMembers,
    isSample: false,
  }))

  if (rows.length >= 10) {
    return rows.slice(0, 12)
  }

  const safeMaxMembers = Math.max(organizerMaxParticipants, 3)
  const totalRowsTarget = 12

  for (let i = rows.length; i < totalRowsTarget; i += 1) {
    const generatedMemberCount = 1 + ((i * 2 + 1) % safeMaxMembers)
    rows.push({
      slug: `sample-team-${i}`,
      name: sampleTeamNames[i % sampleTeamNames.length],
      memberCount: generatedMemberCount,
      maxMembers: safeMaxMembers,
      isAcceptingMembers: generatedMemberCount < safeMaxMembers,
      isSample: true,
    })
  }

  return rows
}

type EventDetailViewProps = {
  eventDetail: EventDetail | null
  isLoading: boolean
  isError: boolean
  errorMessage: string | null
  autoSelecting: boolean
  joiningTeamSlug: string | null
  selectedTeamSlug: string | null
  profile: UserProfile | null
  aiEnabled: boolean
  onAutoSelect: () => void
  onRequestJoin: (teamSlug: string) => void
}

function EventDetailView({
  eventDetail,
  isLoading,
  isError,
  errorMessage,
  autoSelecting,
  joiningTeamSlug,
  selectedTeamSlug,
  profile,
  aiEnabled,
  onAutoSelect,
  onRequestJoin,
}: EventDetailViewProps) {
  if (isLoading) {
    return <p className="workspace-note">Loading event details...</p>
  }

  if (isError || !eventDetail) {
    return (
      <p className="workspace-note workspace-note-error">
        {errorMessage ?? 'Event not found.'}
      </p>
    )
  }

  const teamRows = buildTeamTableRows(eventDetail.teams, eventDetail.organizerMaxParticipants)
  const hasActiveTeam = Boolean(selectedTeamSlug)
  const requirements = Array.from(
    new Set([
      ...eventDetail.requirements,
      'Hackathon experience (beginner, intermediate, or advanced).',
      'Strong soft skills and teamwork communication.',
      'Can build SaaS platforms, MVP products, or scalable demos.',
      'Clear pitch mindset and demo storytelling ability.',
      'Responsibility for delivery timeline and collaboration etiquette.',
    ]),
  )

  return (
    <section className="event-detail-page">
      <div className="workspace-title-row">
        <h1>{eventDetail.title}</h1>
        <button
          type="button"
          className="auto-select-btn"
          onClick={onAutoSelect}
          disabled={autoSelecting || hasActiveTeam}
        >
          {autoSelecting
            ? 'Matching...'
            : hasActiveTeam
              ? 'Already in Team'
              : 'Auto Select Team'}
        </button>
      </div>

      <p className="workspace-note">Participating teams: {eventDetail.teams.length}</p>

      <div className="event-meta-grid">
        <p>
          <strong>Venue:</strong> {eventDetail.venue}
        </p>
        <p>
          <strong>Time:</strong> {eventDetail.time}
        </p>
        <p>
          <strong>Environment:</strong> {eventDetail.environment}
        </p>
        <p>
          <strong>Max team size:</strong> {eventDetail.organizerMaxParticipants}
        </p>
      </div>

      <p className="event-detail-description">{eventDetail.longDescription}</p>

      <section className="event-section-block">
        <h2>Organizers</h2>
        <ul className="organizer-list">
          {eventDetail.organizers.map((organizer) => (
            <li key={organizer.name}>
              <strong>{organizer.name}</strong> - {organizer.role}
              <div className="organizer-links">
                {organizer.socials.linkedin ? (
                  <a href={organizer.socials.linkedin} target="_blank" rel="noreferrer">
                    LinkedIn
                  </a>
                ) : null}
                {organizer.socials.github ? (
                  <a href={organizer.socials.github} target="_blank" rel="noreferrer">
                    GitHub
                  </a>
                ) : null}
                {organizer.socials.x ? (
                  <a href={organizer.socials.x} target="_blank" rel="noreferrer">
                    X
                  </a>
                ) : null}
              </div>
            </li>
          ))}
        </ul>
      </section>

      <section className="event-section-block">
        <h2>Requirements</h2>
        <ul>
          {requirements.map((item) => (
            <li key={item}>{item}</li>
          ))}
        </ul>
      </section>

      <section className="event-section-block ai-analysis-page">
        <h2>AI Analysis</h2>
        {!aiEnabled ? (
          <p className="ai-analysis-disabled">
            AI analysis is disabled. Add your PDF CV from Edit Info to activate this panel.
          </p>
        ) : !profile ? (
          <p className="workspace-note">Loading AI analysis...</p>
        ) : (
          <>
            <p className="ai-summary">
              {profile.field} profile analysis for {profile.experienceLevel} experience level.
            </p>

            <div className="skill-block">
              <h4>Soft Skills</h4>
              {profile.softSkills.map((skill) => (
                <div className="skill-row" key={skill.name}>
                  <span>{skill.name}</span>
                  <div className="skill-meter">
                    <div style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <div className="skill-block">
              <h4>Hard Skills</h4>
              {profile.hardSkills.map((skill) => (
                <div className="skill-row" key={skill.name}>
                  <span>{skill.name}</span>
                  <div className="skill-meter">
                    <div style={{ width: `${skill.level}%` }} />
                  </div>
                </div>
              ))}
            </div>

            <ul className="ai-recommendations">
              {profile.recommendations.map((tip) => (
                <li key={tip}>{tip}</li>
              ))}
            </ul>
          </>
        )}
      </section>

      <section className="event-section-block">
        <h2>Joined Teams ({teamRows.length})</h2>
        <div className="team-table-wrap">
          <table className="event-team-table">
            <thead>
              <tr>
                <th>Team Name</th>
                <th>Team Size</th>
                <th>Accepting Members</th>
                <th>Action</th>
              </tr>
            </thead>
            <tbody>
              {teamRows.map((team) => (
                <tr key={team.slug}>
                  <td>{team.name}</td>
                  <td>
                    {team.memberCount}/{team.maxMembers}
                  </td>
                  <td>{team.isAcceptingMembers ? 'Yes' : 'No'}</td>
                  <td>
                    <div className="team-request-actions">
                      {team.isSample ? (
                        <span className="team-action-badge team-action-badge-secondary">
                          Private
                        </span>
                      ) : selectedTeamSlug ? (
                        <span className="team-action-badge team-action-badge-warning">
                          Already you have team
                        </span>
                      ) : (
                        <button
                          type="button"
                          onClick={() => onRequestJoin(team.slug)}
                          disabled={joiningTeamSlug === team.slug || !team.isAcceptingMembers}
                        >
                          {joiningTeamSlug === team.slug
                            ? 'Sending Request...'
                            : !team.isAcceptingMembers
                              ? 'Team Full'
                              : 'Request'}
                        </button>
                      )}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      </section>

      {autoSelecting ? (
        <div className="auto-select-overlay">
          <div className="auto-select-loader">
            <p>Finding your best team match...</p>
          </div>
        </div>
      ) : null}
    </section>
  )
}

export default EventDetailView
