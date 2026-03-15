import type { PropsWithChildren } from 'react'
import { createContext, useCallback, useContext, useMemo, useState } from 'react'

const TEAM_STORAGE_KEY = 'selected_team'
const LEGACY_TEAM_STORAGE_KEY = 'selected_team_slug'

type SelectedTeamPreview = {
  slug: string
  name: string
}

type TeamContextValue = {
  selectedTeamSlug: string | null
  selectedTeam: SelectedTeamPreview | null
  setSelectedTeamSlug: (teamSlug: string | null, teamName?: string) => void
}

const TeamContext = createContext<TeamContextValue | undefined>(undefined)

function getInitialSelectedTeam(): SelectedTeamPreview | null {
  const stored = localStorage.getItem(TEAM_STORAGE_KEY)

  if (stored) {
    try {
      const parsed = JSON.parse(stored) as Partial<SelectedTeamPreview>

      if (parsed.slug && parsed.name) {
        return {
          slug: parsed.slug,
          name: parsed.name,
        }
      }
    } catch {
      localStorage.removeItem(TEAM_STORAGE_KEY)
    }
  }

  const legacySlug = localStorage.getItem(LEGACY_TEAM_STORAGE_KEY)

  if (legacySlug) {
    return {
      slug: legacySlug,
      name: 'Your Team',
    }
  }

  return null
}

export function TeamProvider({ children }: PropsWithChildren) {
  const [selectedTeam, setSelectedTeamState] = useState<SelectedTeamPreview | null>(() =>
    getInitialSelectedTeam(),
  )

  const selectedTeamSlug = selectedTeam?.slug ?? null

  const setSelectedTeamSlug = useCallback((teamSlug: string | null, teamName?: string) => {
    if (!teamSlug) {
      setSelectedTeamState((current) => (current ? null : current))
      localStorage.removeItem(TEAM_STORAGE_KEY)
      localStorage.removeItem(LEGACY_TEAM_STORAGE_KEY)
      return
    }

    const nextTeam: SelectedTeamPreview = {
      slug: teamSlug,
      name: teamName ?? 'Your Team',
    }

    setSelectedTeamState((current) => {
      if (current?.slug === nextTeam.slug && current?.name === nextTeam.name) {
        return current
      }

      return nextTeam
    })

    localStorage.setItem(TEAM_STORAGE_KEY, JSON.stringify(nextTeam))
    localStorage.removeItem(LEGACY_TEAM_STORAGE_KEY)
  }, [])

  const value = useMemo(
    () => ({
      selectedTeamSlug,
      selectedTeam,
      setSelectedTeamSlug,
    }),
    [selectedTeam, selectedTeamSlug],
  )

  return <TeamContext.Provider value={value}>{children}</TeamContext.Provider>
}

export function useTeamContext() {
  const context = useContext(TeamContext)

  if (!context) {
    throw new Error('useTeamContext must be used within TeamProvider.')
  }

  return context
}
