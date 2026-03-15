import { useMutation, useQuery, useQueryClient } from '@tanstack/react-query'
import {
  autoSelectTeam,
  fetchEventDetail,
  fetchEvents,
  fetchTeamChatMessages,
  fetchTeamBySlug,
  fetchUserProfile,
  requestJoinTeam,
  sendTeamChatMessage,
} from './api'
import type { SendTeamMessagePayload, TeamChatMessage } from './types'

export function useEventsQuery() {
  return useQuery({
    queryKey: ['events'],
    queryFn: fetchEvents,
  })
}

export function useEventDetailQuery(slug: string) {
  return useQuery({
    queryKey: ['event-detail', slug],
    queryFn: () => fetchEventDetail(slug),
    enabled: Boolean(slug),
  })
}

export function useTeamQuery(teamSlug: string) {
  return useQuery({
    queryKey: ['team', teamSlug],
    queryFn: () => fetchTeamBySlug(teamSlug),
    enabled: Boolean(teamSlug),
  })
}

export function useUserProfileQuery() {
  return useQuery({
    queryKey: ['user-profile'],
    queryFn: fetchUserProfile,
    staleTime: 1000 * 60,
  })
}

export function useRequestJoinTeamMutation() {
  return useMutation({
    mutationFn: requestJoinTeam,
  })
}

export function useAutoSelectTeamMutation() {
  return useMutation({
    mutationFn: autoSelectTeam,
  })
}

export function useTeamChatQuery(teamSlug: string) {
  return useQuery({
    queryKey: ['team-chat', teamSlug],
    queryFn: () => fetchTeamChatMessages(teamSlug),
    enabled: Boolean(teamSlug),
  })
}

export function useSendTeamChatMessageMutation() {
  const queryClient = useQueryClient()

  return useMutation({
    mutationFn: sendTeamChatMessage,
    onMutate: async (payload: SendTeamMessagePayload) => {
      const queryKey = ['team-chat', payload.teamSlug] as const

      await queryClient.cancelQueries({ queryKey })

      const previousMessages = queryClient.getQueryData<TeamChatMessage[]>(queryKey) ?? []

      const optimisticMessage: TeamChatMessage = {
        id: -Date.now(),
        teamSlug: payload.teamSlug,
        senderName: 'You',
        senderUsername: 'you',
        text: payload.text,
        createdAt: new Date().toISOString(),
      }

      queryClient.setQueryData<TeamChatMessage[]>(queryKey, [
        ...previousMessages,
        optimisticMessage,
      ])

      return {
        queryKey,
        previousMessages,
      }
    },
    onError: (_error, _payload, context) => {
      if (!context) {
        return
      }

      queryClient.setQueryData<TeamChatMessage[]>(context.queryKey, context.previousMessages)
    },
    onSuccess: (_data, payload) => {
      queryClient.invalidateQueries({ queryKey: ['team-chat', payload.teamSlug] })
    },
  })
}
