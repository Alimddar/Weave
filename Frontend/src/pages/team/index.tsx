import { useEffect } from 'react'
import { useNavigate, useParams } from 'react-router-dom'
import { toast } from 'react-toastify'
import EventWorkspaceShell from '../../components/event/EventWorkspaceShell'
import {
  useSendTeamChatMessageMutation,
  useTeamChatQuery,
  useTeamQuery,
} from '../../features/events/hooks'
import { useTeamContext } from '../../features/team/TeamContext'
import TeamPageView from './TeamPageView'

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong.'
}

function TeamPage() {
  const { teamName = '' } = useParams()
  const navigate = useNavigate()
  const { selectedTeam, selectedTeamSlug, setSelectedTeamSlug } = useTeamContext()
  const teamQuery = useTeamQuery(teamName)
  const chatQuery = useTeamChatQuery(teamName)
  const sendMessageMutation = useSendTeamChatMessageMutation()

  useEffect(() => {
    if (
      teamQuery.data?.slug &&
      (selectedTeamSlug !== teamQuery.data.slug || selectedTeam?.name !== teamQuery.data.name)
    ) {
      setSelectedTeamSlug(teamQuery.data.slug, teamQuery.data.name)
    }
  }, [
    selectedTeam?.name,
    selectedTeamSlug,
    setSelectedTeamSlug,
    teamQuery.data?.name,
    teamQuery.data?.slug,
  ])

  function handleLeaveTeam() {
    setSelectedTeamSlug(null)
    toast.success('You left the team.')
    navigate('/events', { replace: true })
  }

  const canLeaveTeam = Boolean(teamQuery.data?.slug && selectedTeamSlug === teamQuery.data.slug)

  async function handleSendMessage(text: string) {
    if (!teamQuery.data?.slug) {
      return
    }

    try {
      await sendMessageMutation.mutateAsync({
        teamSlug: teamQuery.data.slug,
        text,
      })
    } catch (error) {
      toast.error(getErrorMessage(error))
      throw error
    }
  }

  return (
    <EventWorkspaceShell>
      <TeamPageView
        team={teamQuery.data ?? null}
        isLoading={teamQuery.isLoading}
        isError={teamQuery.isError}
        errorMessage={teamQuery.isError ? getErrorMessage(teamQuery.error) : null}
        canLeaveTeam={canLeaveTeam}
        onLeaveTeam={handleLeaveTeam}
        chatMessages={chatQuery.data ?? []}
        isChatLoading={chatQuery.isLoading}
        isSendingMessage={sendMessageMutation.isPending}
        onSendMessage={handleSendMessage}
      />
    </EventWorkspaceShell>
  )
}

export default TeamPage
