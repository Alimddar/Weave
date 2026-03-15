export type OrganizerSocials = {
  linkedin?: string
  github?: string
  x?: string
}

export type EventOrganizer = {
  name: string
  role: string
  socials: OrganizerSocials
}

export type EventTeam = {
  slug: string
  eventSlug: string
  name: string
  description: string
  idea?: string
  memberCount: number
  maxMembers: number
  contact: {
    discord: string
    slack: string
  }
  members: Array<{
    name: string
    role: string
    github: string
    linkedin: string
  }>
}

export type EventCardItem = {
  id: number
  slug: string
  category: 'Competition' | 'Hackathon' | 'Ideathon'
  title: string
  environment: string
  venue: string
  time: string
  shortDescription: string
  longDescription: string
  coverLabel: string
  requirements: string[]
  organizerMaxParticipants: number
  organizers: EventOrganizer[]
}

export type EventDetail = EventCardItem & {
  teams: EventTeam[]
}

export type UserSkill = {
  name: string
  level: number
}

export type UserProfile = {
  fullName: string
  field: string
  experienceLevel: string
  goals: string[]
  softSkills: UserSkill[]
  hardSkills: UserSkill[]
  recommendations: string[]
}

export type TeamChatMessage = {
  id: number | string
  teamSlug: string
  senderName: string
  senderUsername: string
  text: string
  createdAt: string
}

export type SendTeamMessagePayload = {
  teamSlug: string
  text: string
}
