import { endpoints } from '../../api/endpoints'
import { apiClient } from '../../api/httpClient'
import type {
  EventCardItem,
  EventDetail,
  EventTeam,
  SendTeamMessagePayload,
  TeamChatMessage,
  UserProfile,
} from './types'

type JsonServerTeam = EventTeam & { id: number | string }

type TeamMutationResult = {
  teamSlug: string
  teamName: string
}

export async function fetchEvents(): Promise<EventCardItem[]> {
  return apiClient.get<EventCardItem[]>(endpoints.events.root)
}

export async function fetchEventDetail(slug: string): Promise<EventDetail> {
  const encodedSlug = encodeURIComponent(slug)
  const matchedEvents = await apiClient.get<EventCardItem[]>(
    `${endpoints.events.root}?slug=${encodedSlug}`,
  )
  const event = matchedEvents[0]

  if (!event) {
    throw new Error('Event not found.')
  }

  const relatedTeams = await apiClient.get<EventTeam[]>(
    `${endpoints.teams.root}?eventSlug=${encodedSlug}`,
  )

  return {
    ...event,
    teams: relatedTeams,
  }
}

export async function fetchTeamBySlug(slug: string): Promise<EventTeam> {
  const encodedSlug = encodeURIComponent(slug)
  const matchedTeams = await apiClient.get<EventTeam[]>(
    `${endpoints.teams.root}?slug=${encodedSlug}`,
  )
  const team = matchedTeams[0]

  if (!team) {
    throw new Error('Team not found.')
  }

  return team
}

export async function fetchUserProfile(): Promise<UserProfile> {
  const profiles = await apiClient.get<Array<UserProfile & { id: number }>>(
    endpoints.profiles.userProfiles,
  )
  const profile = profiles[0]

  if (!profile) {
    throw new Error('User profile not found.')
  }

  return profile
}

async function getTeamBySlug(slug: string): Promise<JsonServerTeam> {
  const encodedSlug = encodeURIComponent(slug)
  const matchedTeams = await apiClient.get<JsonServerTeam[]>(
    `${endpoints.teams.root}?slug=${encodedSlug}`,
  )
  const team = matchedTeams[0]

  if (!team) {
    throw new Error('Team not found.')
  }

  return team
}

async function incrementTeamMemberCount(team: JsonServerTeam): Promise<TeamMutationResult> {
  if (team.memberCount >= team.maxMembers) {
    throw new Error('This team is currently full.')
  }

  const nextMemberCount = team.memberCount + 1
  const nextMembers = [...team.members]

  if (nextMembers.length < nextMemberCount) {
    nextMembers.push({
      name: `New Member ${nextMemberCount}`,
      role: 'Participant',
      github: 'https://github.com',
      linkedin: 'https://linkedin.com',
    })
  }

  await apiClient.patch<JsonServerTeam, Partial<JsonServerTeam>>(
    `${endpoints.teams.root}/${team.id}`,
    {
      memberCount: nextMemberCount,
      members: nextMembers,
    },
  )

  return { teamSlug: team.slug, teamName: team.name }
}

export async function requestJoinTeam(teamSlug: string): Promise<TeamMutationResult> {
  const team = await getTeamBySlug(teamSlug)

  return incrementTeamMemberCount(team)
}

export async function autoSelectTeam(eventSlug: string): Promise<TeamMutationResult> {
  const encodedSlug = encodeURIComponent(eventSlug)
  const relatedTeams = await apiClient.get<JsonServerTeam[]>(
    `${endpoints.teams.root}?eventSlug=${encodedSlug}`,
  )

  const availableTeam = relatedTeams.find((team) => team.memberCount < team.maxMembers)

  if (!availableTeam) {
    throw new Error('No suitable team was found.')
  }

  return incrementTeamMemberCount(availableTeam)
}

export async function fetchTeamChatMessages(teamSlug: string): Promise<TeamChatMessage[]> {
  const encodedSlug = encodeURIComponent(teamSlug)
  const messages = await apiClient.get<TeamChatMessage[]>(
    `${endpoints.chat.messages}?teamSlug=${encodedSlug}`,
  )

  return [...messages].sort((a, b) => {
    const aTime = new Date(a.createdAt).getTime()
    const bTime = new Date(b.createdAt).getTime()
    return aTime - bTime
  })
}

export async function sendTeamChatMessage(
  payload: SendTeamMessagePayload,
): Promise<TeamChatMessage> {
  const message = {
    teamSlug: payload.teamSlug,
    senderName: 'You',
    senderUsername: 'you',
    text: payload.text,
    createdAt: new Date().toISOString(),
  }

  return apiClient.post<TeamChatMessage, Omit<TeamChatMessage, 'id'>>(
    endpoints.chat.messages,
    message,
  )
}
