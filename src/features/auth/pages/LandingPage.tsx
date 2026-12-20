import { useState } from 'react'
import { Button } from '../../../components/ui/Button'
import { AuthDialog } from '../components/AuthDialog'

export interface LandingPageProps {
  initialOpen?: boolean
}

export function LandingPage({ initialOpen = false }: LandingPageProps) {
  const [dialogOpen, setDialogOpen] = useState(initialOpen)
  const [dialogPurpose, setDialogPurpose] = useState<'login' | 'signup'>('login')

  const openDialog = (purpose: 'login' | 'signup') => {
    setDialogPurpose(purpose)
    setDialogOpen(true)
  }

  return (
    <div className="min-h-screen bg-surface text-ink">
      <nav className="flex items-center justify-between px-6 py-4">
        <div className="text-xl font-bold text-ink">Creators.app</div>
        <div className="hidden md:flex items-center gap-8 text-sm text-text-secondary">
          <span>Nav 1</span>
          <span>Nav 2</span>
          <span>Nav 3</span>
          <span>Nav 4</span>
        </div>
        <div className="flex items-center gap-3">
          <Button variant="ghost" size="sm" onClick={() => openDialog('login')}>
            Sign In
          </Button>
          <Button size="sm" onClick={() => openDialog('signup')}>
            Join as a Creator
          </Button>
        </div>
      </nav>

      <main className="max-w-5xl mx-auto px-6 py-16 text-center">
        <p className="text-xs font-medium text-text-muted uppercase tracking-wider">
          PLACEHOLDER EYEBROW TEXT
        </p>
        <h1 className="mt-4 mb-8 text-4xl font-bold text-ink tracking-tight">
          Lo-Fi Dummy Headline Goes Here
        </h1>
        <p className="mb-10 text-text-secondary max-w-2xl mx-auto text-lg">
          Placeholder supporting copy for the dummy landing page. This text stands in for real messaging until content is finalized.
        </p>
        <div className="flex flex-col sm:flex-row gap-4 justify-center">
          <Button size="lg" onClick={() => openDialog('signup')}>
            Get Started
          </Button>
          <Button
            variant="outline"
            size="lg"
            onClick={() => {
              const section = document.getElementById('media-section')
              if (section) {
                section.scrollIntoView({ behavior: 'smooth' })
              }
            }}
          >
            Learn More
          </Button>
        </div>
      </main>

      <section id="media-section" className="bg-canvas border-t border-border py-20">
        <div className="max-w-5xl mx-auto px-6">
          <div className="w-full h-96 bg-muted-surface rounded-lg mx-auto">IMAGE PLACEHOLDER</div>
        </div>
      </section>

      <AuthDialog
        open={dialogOpen}
        onClose={() => setDialogOpen(false)}
        purpose={dialogPurpose}
      />
    </div>
  )
}
