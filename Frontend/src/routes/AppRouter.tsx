import { BrowserRouter, Navigate, Route, Routes } from 'react-router-dom'
import AuthLayout from '../layouts/AuthLayout'
import MainLayout from '../layouts/MainLayout'
import LoginPage from '../pages/auth/login/index'
import RegisterPage from '../pages/auth/register/index'
import AboutPage from '../pages/about/index'
import ContactPage from '../pages/contact/index.tsx'
import EditInfoPage from '../pages/edit-info/index'
import ErrorPage from '../pages/error/index'
import EventDetailPage from '../pages/event-detail/index'
import EventPage from '../pages/event/index'
import TeamPage from '../pages/team/index'
import ProtectedRoute from './guards/ProtectedRoute'
import PublicOnlyRoute from './guards/PublicOnlyRoute'

function AppRouter() {
  return (
    <BrowserRouter>
      <Routes>
        <Route
          path="/auth"
          element={
            <PublicOnlyRoute>
              <AuthLayout />
            </PublicOnlyRoute>
          }
        >
          <Route index element={<Navigate to="login?mode=login" replace />} />
          <Route path="login" element={<LoginPage />} />
          <Route path="register" element={<RegisterPage />} />
        </Route>

        <Route
          element={
            <ProtectedRoute>
              <MainLayout />
            </ProtectedRoute>
          }
        >
          <Route path="/" element={<Navigate to="/events" replace />} />
          <Route path="/events" element={<EventPage />} />
          <Route path="/event" element={<Navigate to="/events" replace />} />
          <Route path="/events/:detail" element={<EventDetailPage />} />
          <Route path="/edit-info" element={<EditInfoPage />} />
          <Route path="/about" element={<AboutPage />} />
          <Route path="/contact" element={<ContactPage />} />
          <Route path="/:teamName" element={<TeamPage />} />
        </Route>

        <Route path="*" element={<ErrorPage />} />
      </Routes>
    </BrowserRouter>
  )
}

export default AppRouter
