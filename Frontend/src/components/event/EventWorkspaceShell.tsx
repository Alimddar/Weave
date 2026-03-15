import type { PropsWithChildren } from 'react'
import EventSidebar from './EventSidebar'

function EventWorkspaceShell({ children }: PropsWithChildren) {
  return (
    <section className="event-workspace">
      <EventSidebar />
      <div className="event-main">{children}</div>
    </section>
  )
}

export default EventWorkspaceShell
