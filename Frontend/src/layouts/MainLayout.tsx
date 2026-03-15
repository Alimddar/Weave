import { Outlet } from 'react-router-dom'
import SiteFooter from '../components/common/SiteFooter'
import SiteHeader from '../components/common/SiteHeader'

function MainLayout() {
  return (
    <div className="app-shell">
      <SiteHeader />
      <main className="page-content">
        <Outlet />
      </main>
      <SiteFooter />
    </div>
  )
}

export default MainLayout
