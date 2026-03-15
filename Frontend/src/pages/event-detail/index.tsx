import { toast } from 'react-toastify'
import { useParams } from 'react-router-dom'
import EventWorkspaceShell from '../../components/event/EventWorkspaceShell'
import { getStoredProfileExternalInfo, hasUploadedCv } from '../../config/profile'
import {
  useAutoSelectTeamMutation,
  useEventDetailQuery,
  useRequestJoinTeamMutation,
  useUserProfileQuery,
} from '../../features/events/hooks'
import { useTeamContext } from '../../features/team/TeamContext'
import EventDetailView from './EventDetailView'

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong.'
}

function EventDetailPage() {
  const { detail = '' } = useParams()
  const { selectedTeamSlug, setSelectedTeamSlug } = useTeamContext()

  const detailQuery = useEventDetailQuery(detail)
  const profileQuery = useUserProfileQuery()
  const autoSelectMutation = useAutoSelectTeamMutation()
  const joinMutation = useRequestJoinTeamMutation()
  const storedProfileInfo = getStoredProfileExternalInfo()
  const aiEnabled = hasUploadedCv(storedProfileInfo)

  function handleAutoSelect() {
    if (selectedTeamSlug) {
      toast.info('You are already an active team member.')
      return
    }

    autoSelectMutation.mutate(detail, {
      onSuccess: (result) => {
        setSelectedTeamSlug(result.teamSlug, result.teamName)
        toast.success('You have joined this team.')
      },
      onError: (error) => {
        toast.error(getErrorMessage(error))
      },
    })
  }

  function handleJoinRequest(teamSlug: string) {
    joinMutation.mutate(teamSlug, {
      onSuccess: (result) => {
        setSelectedTeamSlug(result.teamSlug, result.teamName)
        toast.success('You have joined this team.')
      },
      onError: (error) => {
        toast.error(getErrorMessage(error))
      },
    })
  }

  return (
    <EventWorkspaceShell>
      <EventDetailView
        eventDetail={detailQuery.data ?? null}
        isLoading={detailQuery.isLoading}
        isError={detailQuery.isError}
        errorMessage={detailQuery.isError ? getErrorMessage(detailQuery.error) : null}
        autoSelecting={autoSelectMutation.isPending}
        joiningTeamSlug={joinMutation.isPending ? joinMutation.variables : null}
        selectedTeamSlug={selectedTeamSlug}
        profile={profileQuery.data ?? null}
        aiEnabled={aiEnabled}
        onAutoSelect={handleAutoSelect}
        onRequestJoin={handleJoinRequest}
      />
    </EventWorkspaceShell>
  )
}

export default EventDetailPage
