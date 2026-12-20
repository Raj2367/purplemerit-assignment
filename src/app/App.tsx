import { BrowserRouter, Routes, Route } from 'react-router-dom'
import {
  AuthRoute,
  DashboardAvailabilityRoute,
  DashboardBookingsRoute,
  DashboardBookingsSetupRoute,
  HomeRoute,
  OnboardingProfileRoute,
  OnboardingWebsiteRoute,
} from './routes'
import { OnboardingProvider } from '../features/onboarding/context/OnboardingProvider'

export default function App() {
  return (
    <BrowserRouter>
      <OnboardingProvider>
        <Routes>
          <Route path="/" element={<HomeRoute />} />
          <Route path="/auth" element={<AuthRoute />} />
          <Route path="/onboarding/profile" element={<OnboardingProfileRoute />} />
          <Route path="/onboarding/website" element={<OnboardingWebsiteRoute />} />
        <Route
          path="/dashboard/bookings"
          element={<DashboardBookingsRoute />}
        />
        <Route
          path="/dashboard/bookings/setup"
          element={<DashboardBookingsSetupRoute />}
        />
          <Route
            path="/dashboard/availability"
            element={<DashboardAvailabilityRoute />}
          />
        </Routes>
      </OnboardingProvider>
    </BrowserRouter>
  )
}
