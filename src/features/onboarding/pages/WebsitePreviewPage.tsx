import { useState, useCallback, type CSSProperties, type SyntheticEvent } from 'react'
import { useNavigate } from 'react-router-dom'
import { Button } from '../../../components/ui/Button'
import { Badge } from '../../../components/ui/Badge'
import { Card } from '../../../components/ui/Card'
import { useOnboarding } from '../context/useOnboarding'

type ThemeColor = 'purple' | 'charcoal' | 'orange' | 'red'
type ThemeFont = 'geist' | 'figtree' | 'dmsans' | 'urbanist'

interface Theme {
  color: ThemeColor
  font: ThemeFont
}

const DEFAULT_THEME: Theme = { color: 'purple', font: 'geist' }

const COLOR_VALUES: Record<ThemeColor, string> = {
  purple: '#613584',
  charcoal: '#18171D',
  orange: '#B06810',
  red: '#E5484D',
}

const FONT_VALUES: Record<ThemeFont, string> = {
  geist: '"Geist", system-ui, -apple-system, sans-serif',
  figtree: '"Figtree", system-ui, -apple-system, sans-serif',
  dmsans: '"DM Sans", system-ui, -apple-system, sans-serif',
  urbanist: '"Urbanist", system-ui, -apple-system, sans-serif',
}

const COLOR_LABELS: Record<ThemeColor, string> = {
  purple: 'Purple',
  charcoal: 'Charcoal',
  orange: 'Orange',
  red: 'Red',
}

const FONT_LABELS: Record<ThemeFont, string> = {
  geist: 'Geist',
  figtree: 'Figtree',
  dmsans: 'DM Sans',
  urbanist: 'Urbanist',
}

const MOCK_POSTS = [
  { id: 1, title: 'Behind the Scenes: My Latest Shoot', type: 'public', image: '/images/content-card-1.svg' },
  { id: 2, title: 'Subscriber Exclusive: Tutorial', type: 'members', image: '/images/content-card-2.svg' },
  { id: 3, title: 'Work in Progress', type: 'all', image: 'https://images.unsplash.com/photo-1472851294608-062f824d29cc?w=400&h=400&fit=crop' },
  { id: 4, title: 'Weekend Update', type: 'public', image: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400&h=400&fit=crop' },
]

const MOCK_SUBSCRIPTIONS = [
  { id: 1, name: 'Basic', price: '$5/mo', description: 'Access to public posts and community.' },
  { id: 2, name: 'Premium', price: '$15/mo', description: 'All content plus exclusive live streams.' },
  { id: 3, name: 'VIP', price: '$30/mo', description: 'Everything plus 1-on-1 sessions.' },
]

export function WebsitePreviewPage() {
  const navigate = useNavigate()
  const { profile } = useOnboarding()
  const [theme, setTheme] = useState<Theme>(DEFAULT_THEME)
  const [filter, setFilter] = useState<'all' | 'public' | 'members'>('all')
  const [failedImages, setFailedImages] = useState<Set<string>>(new Set())

  const handleImageError = useCallback((e: SyntheticEvent<HTMLImageElement>) => {
    setFailedImages((prev) => {
      const next = new Set(prev)
      next.add(e.currentTarget.src)
      return next
    })
  }, [])

  const handleColorSelect = useCallback((color: ThemeColor) => {
    setTheme((prev) => ({ ...prev, color }))
  }, [])

  const handleFontSelect = useCallback((font: ThemeFont) => {
    setTheme((prev) => ({ ...prev, font }))
  }, [])

  const filteredPosts = MOCK_POSTS.filter((post) => {
    if (filter === 'all') return true
    return post.type === filter || post.type === 'public'
  })

  const themeStyle = {
    '--theme-color': COLOR_VALUES[theme.color],
    '--theme-font': FONT_VALUES[theme.font],
    fontFamily: 'var(--theme-font)',
  } as CSSProperties

  return (
    <div className="min-h-screen bg-surface text-ink p-4 md:p-8">
      <div className="max-w-5xl mx-auto">
        <header className="mb-8">
          <h1 className="text-xl font-semibold text-ink">Here's your website</h1>
          <p className="text-sm text-text-muted mt-1">
            Preview and customize the look — you can always change this later.
          </p>
        </header>

        <div className="flex flex-col lg:flex-row gap-8">
          {/* Website Preview */}
          <div className="flex-1 lg:max-w-[600px]">
            <div
              className="border border-border rounded-xl bg-surface shadow-sm p-6"
              style={themeStyle}
            >
              <div className="flex items-center gap-4 mb-6">
                <img
                  src={profile.photoUrl ?? 'https://images.unsplash.com/photo-1535713875002-d1d0cf378f33?w=150&h=150&fit=crop'}
                  alt="Creator profile"
                  className="w-16 h-16 rounded-full object-cover"
                />
                <div>
                  <h3 className="font-semibold text-ink">{`${profile.firstName} ${profile.lastName}`}</h3>
                  <p className="text-xs text-text-muted">@creators.app/{profile.username}</p>
                </div>
              </div>

              <nav className="flex gap-4 mb-6 text-sm">
                <button
                  onClick={() => setFilter('all')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    filter === 'all' ? 'bg-theme-color text-surface' : 'text-text-secondary hover:bg-canvas'
                  }`}
                  style={filter === 'all' ? { backgroundColor: COLOR_VALUES[theme.color] } : {}}
                >
                  All
                </button>
                <button
                  onClick={() => setFilter('public')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    filter === 'public' ? 'bg-theme-color text-surface' : 'text-text-secondary hover:bg-canvas'
                  }`}
                  style={filter === 'public' ? { backgroundColor: COLOR_VALUES[theme.color] } : {}}
                >
                  Public
                </button>
                <button
                  onClick={() => setFilter('members')}
                  className={`px-3 py-1.5 rounded-md text-sm font-medium transition-colors ${
                    filter === 'members' ? 'bg-theme-color text-surface' : 'text-text-secondary hover:bg-canvas'
                  }`}
                  style={filter === 'members' ? { backgroundColor: COLOR_VALUES[theme.color] } : {}}
                >
                  Members Only
                </button>
              </nav>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                {filteredPosts.map((post) => (
                  <Card key={post.id} padded={false} className="aspect-square">
                    <img
                      src={failedImages.has(post.image) ? '/images/placeholder.svg' : post.image}
                      alt={post.title}
                      className="w-full h-full object-cover"
                      onError={handleImageError}
                    />
                    <div className="p-3">
                      <h4 className="text-sm font-medium text-ink mb-1">{post.title}</h4>
                      <Badge
                        variant={post.type === 'members' ? 'danger' : post.type === 'public' ? 'neutral' : 'info'}
                        className="text-[10px]"
                      >
                        {post.type}
                      </Badge>
                    </div>
                  </Card>
                ))}
              </div>

              <div className="mt-8 p-4 bg-canvas rounded-lg border border-border">
                <h4 className="text-sm font-semibold text-ink mb-3">Upcoming Event</h4>
                <div className="flex items-start gap-3">
                  <div className="w-12 h-12 rounded-lg bg-surface border border-border flex items-center justify-center">
                    <svg className="w-6 h-6 text-text-muted" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                      <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={2} d="M8 7V3m8 4V3m-9 8h10M5 21h14a2 2 0 002-2V7a2 2 0 00-2-2H5a2 2 0 00-2 2v12a2 2 0 002 2z" />
                    </svg>
                  </div>
                  <div>
                    <h5 className="text-sm font-medium text-ink">Creator Q&A Live</h5>
                    <p className="text-xs text-text-muted">Tomorrow • 3:00 PM</p>
                  </div>
                </div>
              </div>

              <div className="mt-8 space-y-3">
                <h4 className="text-sm font-semibold text-ink">Memberships</h4>
                {MOCK_SUBSCRIPTIONS.map((sub) => (
                  <Card key={sub.id} padded={false} className="p-4">
                    <div className="flex justify-between items-start mb-2">
                      <div>
                        <h5 className="text-sm font-medium text-ink">{sub.name}</h5>
                        <p className="text-xs text-text-muted">{sub.description}</p>
                      </div>
                      <span className="text-sm font-semibold text-ink">{sub.price}</span>
                    </div>
                    <Button variant="outline" size="sm" className="w-full">
                      Subscribe
                    </Button>
                  </Card>
                ))}
              </div>
            </div>
          </div>

          {/* Customization Panel */}
          <div className="w-full lg:w-[360px] flex-shrink-0">
            <Card padded={true} className="space-y-6">
              <div>
                <h3 className="text-sm font-semibold text-ink">Make it yours</h3>
                <p className="text-xs text-text-muted mt-1">
                  Pick a look for your site. You can change this anytime.
                </p>
              </div>

              <div className="space-y-4">
                <div>
                  <p className="text-xs font-medium text-text-secondary mb-2">Colors</p>
                  <div className="flex gap-2">
                    {Object.keys(COLOR_VALUES).map((color) => (
                      <button
                        key={color}
                        type="button"
                        onClick={() => handleColorSelect(color as ThemeColor)}
                        className={`w-8 h-8 rounded-full border transition-colors ${
                          theme.color === color ? 'ring-2 ring-offset-2 ring-ink' : 'border-transparent hover:ring-2'
                        }`}
                        style={{ backgroundColor: COLOR_VALUES[color as ThemeColor] }}
                        aria-label={COLOR_LABELS[color as ThemeColor]}
                      />
                    ))}
                  </div>
                </div>

                <div>
                  <p className="text-xs font-medium text-text-secondary mb-2">Fonts</p>
                  <div className="space-y-2">
                    {Object.keys(FONT_VALUES).map((font) => (
                      <button
                        key={font}
                        type="button"
                        onClick={() => handleFontSelect(font as ThemeFont)}
                        className={`w-full text-left px-3 py-2 rounded-md border text-sm transition-colors ${
                          theme.font === font
                            ? 'bg-theme-color text-surface border-theme-color'
                            : 'border-border text-text-secondary hover:bg-canvas'
                        }`}
                        style={
                          theme.font === font
                            ? { backgroundColor: COLOR_VALUES[theme.color], borderColor: COLOR_VALUES[theme.color] }
                            : {}
                        }
                      >
                        {FONT_LABELS[font as ThemeFont]}
                      </button>
                    ))}
                  </div>
                </div>
              </div>

              <div className="p-3 bg-canvas border border-border rounded-lg">
                <h4 className="text-xs font-semibold text-ink mb-2">Feature information</h4>
                <ul className="space-y-2 text-xs text-text-muted">
                  <li className="flex items-start gap-2">
                    <span className="text-ink">•</span>
                    Post exclusive content for your subscribers.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-ink">•</span>
                    Sell memberships & one-off unlocks.
                  </li>
                  <li className="flex items-start gap-2">
                    <span className="text-ink">•</span>
                    Replace every other bio link with this one.
                  </li>
                </ul>
              </div>
            </Card>
          </div>
        </div>

        <div className="mt-8 flex flex-col sm:flex-row gap-3 justify-end w-full max-w-5xl mx-auto">
          <Button variant="outline" size="md" onClick={() => navigate('/dashboard/bookings/setup')}>
            Skip to Dashboard
          </Button>
          <Button variant="primary" size="md" onClick={() => navigate('/dashboard/bookings/setup')}>
            Complete Building the Website
          </Button>
        </div>
      </div>
    </div>
  )
}
