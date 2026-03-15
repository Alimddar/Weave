import type { FormEvent } from 'react'
import { useEffect, useMemo, useRef, useState } from 'react'
import type { EventTeam, TeamChatMessage } from '../../features/events/types'

type TeamPageViewProps = {
  team: EventTeam | null
  isLoading: boolean
  isError: boolean
  errorMessage: string | null
  canLeaveTeam: boolean
  onLeaveTeam: () => void
  chatMessages: TeamChatMessage[]
  isChatLoading: boolean
  isSendingMessage: boolean
  onSendMessage: (text: string) => Promise<void>
}

type ChatMessageViewModel = {
  id: number | string
  sender: string
  text: string
  time: string
  isOwn: boolean
}

type TeamRosterRow = {
  id: string
  firstName: string
  lastName: string
  username: string
  role: string
  linkedin?: string
  github?: string
}

function splitFullName(fullName: string) {
  const [firstName, ...rest] = fullName.trim().split(/\s+/)
  return {
    firstName: firstName || '-',
    lastName: rest.join(' ') || '-',
  }
}

function extractUsername(githubUrl: string, fallback: string) {
  const matched = githubUrl.match(/github\.com\/([^/?#]+)/i)
  if (matched?.[1]) {
    return matched[1]
  }

  return fallback
}

function buildRosterRows(team: EventTeam): TeamRosterRow[] {
  return Array.from({ length: team.memberCount }, (_, index) => {
    const member = team.members[index]

    if (member) {
      const { firstName, lastName } = splitFullName(member.name)
      return {
        id: `${member.name}-${index}`,
        firstName,
        lastName,
        username: extractUsername(member.github, `member_${index + 1}`),
        role: member.role,
        linkedin: member.linkedin,
        github: member.github,
      }
    }

    return {
      id: `pending-${index}`,
      firstName: 'Pending',
      lastName: 'Member',
      username: `pending_${index + 1}`,
      role: 'Role not assigned',
    }
  })
}

function buildChatMessages(messages: TeamChatMessage[]): ChatMessageViewModel[] {
  return messages.map((message) => {
    const timestamp = new Date(message.createdAt)
    const senderLower = message.senderUsername.trim().toLowerCase()

    return {
      id: message.id,
      sender: message.senderName,
      text: message.text,
      time: Number.isNaN(timestamp.getTime())
        ? '--:--'
        : timestamp.toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
      isOwn: senderLower === 'you',
    }
  })
}

function TeamPageView({
  team,
  isLoading,
  isError,
  errorMessage,
  canLeaveTeam,
  onLeaveTeam,
  chatMessages,
  isChatLoading,
  isSendingMessage,
  onSendMessage,
}: TeamPageViewProps) {
  const [draftMessage, setDraftMessage] = useState('')
  const chatThreadRef = useRef<HTMLDivElement | null>(null)

  if (isLoading) {
    return <p className="workspace-note">Loading team details...</p>
  }

  if (isError || !team) {
    return (
      <p className="workspace-note workspace-note-error">
        {errorMessage ?? 'Team not found.'}
      </p>
    )
  }

  const rosterRows = buildRosterRows(team)
  const chatItems = useMemo(() => buildChatMessages(chatMessages), [chatMessages])

  useEffect(() => {
    const chatThreadElement = chatThreadRef.current
    if (!chatThreadElement) {
      return
    }

    chatThreadElement.scrollTop = chatThreadElement.scrollHeight
  }, [chatItems.length, isChatLoading])

  async function handleSendMessage(event: FormEvent<HTMLFormElement>) {
    event.preventDefault()

    const normalizedMessage = draftMessage.trim()
    if (!normalizedMessage || isSendingMessage) {
      return
    }

    try {
      await onSendMessage(normalizedMessage)
      setDraftMessage('')
    } catch {
      // Error toast is handled in parent container.
    }
  }

  return (
    <section className="team-page">
      <div className="workspace-title-row">
        <h1>{team.name}</h1>
        <div className="team-title-actions">
          <p>
            {team.memberCount}/{team.maxMembers} members
          </p>
          {canLeaveTeam ? (
            <button type="button" className="team-leave-btn" onClick={onLeaveTeam}>
              Komandani tərk et
            </button>
          ) : null}
        </div>
      </div>

      <div className="team-layout">
        <div className="team-content">
          <article className="workspace-note-card">
            <h2>Team Description</h2>
            <p>{team.description}</p>
            {team.idea ? (
              <p>
                <strong>Team Idea:</strong> {team.idea}
              </p>
            ) : null}
          </article>

          <article className="workspace-note-card">
            <h2>Contact Channels</h2>
            <p>
              <strong>Discord:</strong> {team.contact.discord}
            </p>
            <p>
              <strong>Slack:</strong> {team.contact.slack}
            </p>
          </article>

          <article className="workspace-note-card">
            <h2>Team Members</h2>
            <div className="team-member-table-wrap">
              <table className="team-member-table">
                <thead>
                  <tr>
                    <th>Ad</th>
                    <th>Soyad</th>
                    <th>Username</th>
                    <th>Role</th>
                    <th>Profiles</th>
                  </tr>
                </thead>
                <tbody>
                  {rosterRows.map((member) => (
                    <tr key={member.id}>
                      <td>{member.firstName}</td>
                      <td>{member.lastName}</td>
                      <td>@{member.username}</td>
                      <td>{member.role}</td>
                      <td>
                        <div className="member-links">
                          {member.linkedin ? (
                            <a href={member.linkedin} target="_blank" rel="noreferrer">
                              LinkedIn
                            </a>
                          ) : (
                            <span className="member-link-muted">-</span>
                          )}
                          {member.github ? (
                            <a href={member.github} target="_blank" rel="noreferrer">
                              GitHub
                            </a>
                          ) : null}
                        </div>
                      </td>
                    </tr>
                  ))}
                </tbody>
              </table>
            </div>
          </article>
        </div>

        <aside className="team-chat">
          <div className="team-chat-head">
            <h2>Team Chat</h2>
            <span className="team-chat-status">{team.memberCount} members online</span>
          </div>

          <div className="chat-thread" ref={chatThreadRef}>
            {isChatLoading ? <p className="chat-empty">Mesajlar yuklenir...</p> : null}
            {!isChatLoading && !chatItems.length ? (
              <p className="chat-empty">Hec bir mesaj yoxdur. Ilk mesajini gonder.</p>
            ) : null}
            {chatItems.map((message) => (
              <article
                key={message.id}
                className={`chat-bubble ${message.isOwn ? 'chat-bubble-own' : ''}`}
              >
                <p className="chat-sender">{message.sender}</p>
                <p className="chat-text">{message.text}</p>
                <time className="chat-time">{message.time}</time>
              </article>
            ))}
          </div>

          <form className="team-chat-composer" onSubmit={handleSendMessage}>
            <input
              type="text"
              placeholder="Mesaj yaz..."
              value={draftMessage}
              onChange={(event) => setDraftMessage(event.target.value)}
            />
            <button type="submit" disabled={isSendingMessage}>
              {isSendingMessage ? 'Sending...' : 'Send'}
            </button>
          </form>
        </aside>
      </div>
    </section>
  )
}

export default TeamPageView
