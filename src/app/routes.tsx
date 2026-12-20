import { LandingPage } from '../features/auth/pages/LandingPage'
import { ProfileCompletionPage } from '../features/onboarding/pages/ProfileCompletionPage'
import { WebsitePreviewPage } from '../features/onboarding/pages/WebsitePreviewPage'
import { BookingsPage } from '../features/bookings/pages/BookingsPage'
import { BookingSetupIntroPage } from '../features/bookings/pages/BookingSetupIntroPage'
import { AvailabilityPage } from '../features/availability/pages/AvailabilityPage'

export function HomeRoute() {
  return <LandingPage />
}

export function AuthRoute() {
  return <LandingPage initialOpen />
}

export function OnboardingProfileRoute() {
  return <ProfileCompletionPage />
}

export function OnboardingWebsiteRoute() {
  return <WebsitePreviewPage />
}

export function DashboardBookingsRoute() {
  return <BookingsPage />
}

export function DashboardBookingsSetupRoute() {
  return <BookingSetupIntroPage />
}

export function DashboardAvailabilityRoute() {
  return <AvailabilityPage />
}
