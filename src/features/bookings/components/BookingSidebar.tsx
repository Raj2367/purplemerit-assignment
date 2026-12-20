import { useOnboarding } from '../../onboarding/context/useOnboarding'
import { User, Globe, Home, CalendarCheck, MessageCircle, BarChart3, Briefcase, Zap, CalendarDays, Wallet, BookOpen } from 'lucide-react'

const mainItems = [
  { label: 'Brands & Work', icon: Briefcase },
  { label: 'DM Automation', icon: Zap },
  { label: 'Scheduling Posts', icon: CalendarDays },
]

const moreItems = [
  { label: 'Wallet & Earnings', icon: Wallet },
  { label: 'Learn & Earn', icon: BookOpen },
]

const overviewItems = [
  { label: 'Home', icon: Home },
  { label: 'Bookings', icon: CalendarCheck, active: true },
  { label: 'Messages', icon: MessageCircle },
  { label: 'Analytics', icon: BarChart3 },
]

type NavIcon = typeof Home

function NavItem({ icon: Icon, label, active = false }: { icon: NavIcon; label: string; active?: boolean }) {
  return (
    <button
      type="button"
      className={`w-full flex items-center gap-2 px-3 py-2 text-sm rounded-md transition-colors ${
        active ? 'bg-canvas text-ink font-medium' : 'text-text-secondary hover:bg-canvas'
      }`}
    >
      <Icon className="w-4 h-4" />
      {label}
    </button>
  )
}

function SidebarContent({ profile }: { profile: ReturnType<typeof useOnboarding>['profile'] }) {
  return (
    <>
      <div className="p-4 border-b border-border">
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 rounded-full bg-canvas border border-border flex items-center justify-center">
            <User className="w-5 h-5 text-text-muted" />
          </div>
          <div>
            <p className="text-sm font-medium text-ink">
              {profile.firstName || profile.lastName ? `${profile.firstName} ${profile.lastName}` : 'Creator'}
            </p>
            <p className="text-xs text-text-muted">@{profile.username || 'creator'}</p>
          </div>
        </div>
      </div>

      <nav className="flex-1 p-3 space-y-4 overflow-y-auto">
        <div>
          <p className="px-3 text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-2">
            Your Website
          </p>
          <div className="flex items-center gap-2 px-3 py-2 text-sm text-text-secondary">
            <Globe className="w-4 h-4" />
            Creators.app
          </div>
          <div className="flex items-center gap-2 px-3 py-2 text-sm text-text-secondary">
            <Globe className="w-4 h-4" />
            {`creators.app/${profile.username || 'creator'}`}
          </div>
        </div>

        <div>
          <p className="px-3 text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-2">
            Overview
          </p>
          {overviewItems.map((item) => (
            <NavItem key={item.label} icon={item.icon} label={item.label} active={item.active} />
          ))}
        </div>

        <div>
          <p className="px-3 text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-2">
            Main
          </p>
          {mainItems.map((item) => (
            <NavItem key={item.label} icon={item.icon} label={item.label} />
          ))}
        </div>

        <div>
          <p className="px-3 text-[10px] font-semibold text-text-muted uppercase tracking-wider mb-2">
            More
          </p>
          {moreItems.map((item) => (
            <NavItem key={item.label} icon={item.icon} label={item.label} />
          ))}
        </div>
      </nav>
    </>
  )
}

export function BookingSidebar() {
  const { profile } = useOnboarding()

  return (
    <>
      {/* Desktop / tablet sidebar */}
      <aside className="hidden lg:flex w-64 flex-shrink-0 border-r border-border bg-surface flex-col">
        <SidebarContent profile={profile} />
      </aside>

      {/* Mobile compact header (replaces the fixed sidebar on small screens) */}
      <div className="lg:hidden w-full border-b border-border bg-surface px-4 py-3 flex items-center justify-between gap-3">
        <div className="flex items-center gap-2 min-w-0">
          <div className="w-8 h-8 rounded-full bg-canvas border border-border flex items-center justify-center shrink-0">
            <User className="w-4 h-4 text-text-muted" />
          </div>
          <div className="min-w-0">
            <p className="text-sm font-medium text-ink truncate">
              {profile.firstName || profile.lastName
                ? `${profile.firstName} ${profile.lastName}`
                : 'Creator'}
            </p>
            <p className="text-xs text-text-muted truncate">@{profile.username || 'creator'}</p>
          </div>
        </div>
        <CalendarCheck className="w-5 h-5 text-text-muted shrink-0" />
      </div>
    </>
  )
}
