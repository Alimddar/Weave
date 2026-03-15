import EventWorkspaceShell from '../../components/event/EventWorkspaceShell'
import { useEventsQuery } from '../../features/events/hooks'
import EventPageView from './EventPageView'

function getErrorMessage(error: unknown): string {
  return error instanceof Error ? error.message : 'Something went wrong.'
}

function EventPage() {
  const eventsQuery = useEventsQuery()

  return (
    <EventWorkspaceShell>
      <EventPageView
        events={eventsQuery.data ?? []}
        isLoading={eventsQuery.isLoading}
        isError={eventsQuery.isError}
        errorMessage={eventsQuery.isError ? getErrorMessage(eventsQuery.error) : null}
      />
    </EventWorkspaceShell>
  )
}

export default EventPage
