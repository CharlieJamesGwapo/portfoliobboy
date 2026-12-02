import { lazy, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { Gamepad2, Play, Sparkles } from 'lucide-react'
import { interactiveGames } from '../data/portfolioData'
import { prefetchProps } from '../lib/prefetch'
import ArcadeSkeleton from './ArcadeSkeleton'
import ScrollReveal from './ScrollReveal'
import SectionHeading from './SectionHeading'

const loadArcade = () => import('./game/ArcadeLobby')
const ArcadeLobby = lazy(loadArcade)

// Attached to every control that can open the lab, so the chunk is already
// downloading by the time the click resolves.
const warmArcade = prefetchProps('arcade', loadArcade)

export default function InteractiveLab() {
  const [ready, setReady] = useState(false)
  useEffect(() => { setReady(true) }, [])
  const [open, setOpen] = useState(false)
  const launchButton = useRef(null)
  const returnFocus = useRef(null)

  const launch = useCallback((event) => {
    // Safari does not focus buttons on pointer clicks.
    returnFocus.current = event?.currentTarget instanceof HTMLElement ? event.currentTarget : document.activeElement
    setOpen(true)
  }, [])

  const close = useCallback(() => {
    setOpen(false)
    window.setTimeout(() => {
      const opener = returnFocus.current
      if (opener?.isConnected && opener !== document.body) opener.focus?.()
      else launchButton.current?.focus()
    }, 0)
  }, [])

  useEffect(() => {
    window.addEventListener('portfolio:open-games', launch)
    return () => window.removeEventListener('portfolio:open-games', launch)
  }, [launch])

  return (
    <section id="lab" className="section section-light lab-section">
      <div className="page-container">
        <ScrollReveal variant="left">
          <SectionHeading
            eyebrow="06 · Interactive lab"
            title="Creative code, kept behind an intentional door."
            description="Nine playable experiments that explore interaction, realtime state, canvas and WebGL rendering, controls, and game logic—loaded only when you choose to enter."
            light
          />
        </ScrollReveal>

        <div className="lab-layout" aria-busy={!ready}>
          <ScrollReveal variant="scale">
            <div className="lab-launch-card">
              <div className="lab-launch-icon"><Gamepad2 size={28} aria-hidden="true" /></div>
              <p className="eyebrow">Developer playground · 9 games</p>
              <h3>Charlie’s Arcade</h3>
              <p>Optional, keyboard-aware, and separated from the professional portfolio so it never slows the initial experience.</p>
              <button ref={launchButton} type="button" disabled={!ready} className="button button-dark" onClick={launch} {...warmArcade}>
                <Play size={17} aria-hidden="true" /> Enter interactive lab
              </button>
              <span className="lab-load-note"><Sparkles size={14} aria-hidden="true" /> Game code and 3D assets load on demand</span>
            </div>
          </ScrollReveal>

          <div className="lab-game-list" aria-label="Available games">
            {interactiveGames.map((game, index) => (
              <ScrollReveal key={game.id} delay={(index % 4) * 45} variant="up">
                <button type="button" disabled={!ready} className="lab-game-row" onClick={launch} {...warmArcade}>
                  <span aria-hidden="true">{game.emoji}</span>
                  <span><strong>{game.title}</strong><small>{game.tagline}</small></span>
                  <Play size={15} aria-hidden="true" />
                </button>
              </ScrollReveal>
            ))}
          </div>
        </div>
      </div>

      {open && (
        <Suspense fallback={<ArcadeSkeleton />}>
          <ArcadeLobby onClose={close} />
        </Suspense>
      )}
    </section>
  )
}
