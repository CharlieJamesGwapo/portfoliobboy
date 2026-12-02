import { lazy, startTransition, Suspense, useCallback, useEffect, useRef, useState } from 'react'
import { ArrowUp, Loader2, Music2 } from 'lucide-react'
import { prefetchProps } from './lib/prefetch'
import { revealSection } from './lib/sectionNavigation'
import { usePortfolioRoute } from './lib/portfolioRoute'
import { updateRouteMetadata } from './lib/routeMetadata'
import CommandPalette from './components/CommandPalette'
import UpdateBanner from './components/UpdateBanner'
import PortfolioAssistant from './components/assistant/PortfolioAssistant'
import Navbar from './components/Navbar'
import Hero from './components/Hero'
import Services from './components/Services'
import ProductStudioPreview from './components/ProductStudioPreview'
import GitHubActivity from './components/GitHubActivity'
import About from './components/About'
import Experience from './components/Experience'
import AISystems from './components/AISystems'
import Automations from './components/Automations'
import VoiceAgentDemo from './components/VoiceAgentDemo'
import Skills from './components/Skills'
import Education from './components/Education'
import LabPreview from './components/LabPreview'
import Contact from './components/Contact'
import Footer from './components/Footer'

const loadMusicPlayer = () => import('./components/MusicPlayer')
const MusicPlayer = lazy(loadMusicPlayer)
const warmMusicPlayer = prefetchProps('music', loadMusicPlayer)
const LabPage = lazy(() => import('./components/LabPage'))
const ProjectsPage = lazy(() => import('./components/ProjectsPage'))
const CaseStudyPage = lazy(() => import('./components/CaseStudyPage'))
const ProfilePage = lazy(() => import('./components/ProfilePage'))
const ServicesPage = lazy(() => import('./components/ServicesPage'))
const ServicePage = lazy(() => import('./components/ServicePage'))
const BlogPage = lazy(() => import('./components/BlogPage'))
const BlogPostPage = lazy(() => import('./components/BlogPostPage'))

function RouteFocus({ pathname, hash }) {
  const focusedPath = useRef(null)
  useEffect(() => {
    // Same-page fragments are handled by the anchor/hash listeners below.
    // Re-focusing here would cancel their smooth scroll with an instant jump.
    if (focusedPath.current === pathname) return
    focusedPath.current = pathname
    if (hash) {
      let target
      try { target = document.getElementById(decodeURIComponent(hash.slice(1))) } catch { return }
      if (target) {
        revealSection(target)
        target.scrollIntoView({ block: 'start', behavior: 'instant' })
        target.setAttribute('tabindex', '-1')
        target.focus({ preventScroll: true })
      }
      return
    }
    document.getElementById('main-content')?.focus({ preventScroll: true })
    window.scrollTo({ top: 0, behavior: 'instant' })
  }, [pathname, hash])
  return null
}

function App({ initialRoute } = {}) {
  const route = usePortfolioRoute(initialRoute)
  const isHome = route.pathname === '/'
  useEffect(() => {
    if (!isHome) return
    // React adds text-separator comments to streamed HTML. Restore the
    // existing client-rendered OneRide summary markup after hydration only.
    document.querySelectorAll('#case-oneride .sr-only').forEach(element => {
      for (const child of [...element.childNodes]) {
        if (child.nodeType === 8 && child.nodeValue === ' ') child.remove()
      }
    })
  }, [isHome])
  const caseMatch = route.pathname.match(/^\/projects\/([^/]+)$/)
  const serviceMatch = route.pathname.match(/^\/services\/([^/]+)$/)
  const postMatch = route.pathname.match(/^\/blog\/([^/]+)$/)
  const [showTop, setShowTop] = useState(false)
  const [musicOpen, setMusicOpen] = useState(false)
  const [paletteOpen, setPaletteOpen] = useState(false)
  const scrollFrame = useRef(null)
  const musicButtonRef = useRef(null)
  const progressRef = useRef(null)
  const showTopRef = useRef(false)
  const pointerFocusTargetRef = useRef(null)

  useEffect(() => {
    // scrollHeight is a layout-forcing read, so it is measured once per resize
    // rather than on every scroll frame.
    let maxScroll = 0
    const measure = () => {
      maxScroll = document.documentElement.scrollHeight - window.innerHeight
    }

    const updateScrollState = () => {
      scrollFrame.current = null
      const y = window.scrollY

      // Only re-render when the boolean actually flips. Previously every scroll
      // frame called setState with the same value.
      const nextShowTop = y > 640
      if (nextShowTop !== showTopRef.current) {
        showTopRef.current = nextShowTop
        // Scrolling can precede a lazy route finishing hydration. Keep this
        // decorative update non-urgent so it cannot interrupt route hydration.
        startTransition(() => setShowTop(nextShowTop))
      }

      // Write the transform straight onto the progress bar. Setting a custom
      // property on :root invalidates style for every element that inherits it,
      // which on a page this tall meant a full-document recalc each frame.
      const progress = maxScroll > 0 ? Math.min(1, Math.max(0, y / maxScroll)) : 0
      if (progressRef.current) {
        progressRef.current.style.transform = `scaleX(${progress.toFixed(4)})`
      }
    }

    const scheduleScrollUpdate = () => {
      if (scrollFrame.current !== null) return
      scrollFrame.current = window.requestAnimationFrame(updateScrollState)
    }

    const onResize = () => {
      measure()
      scheduleScrollUpdate()
    }

    measure()
    updateScrollState()
    window.addEventListener('scroll', scheduleScrollUpdate, { passive: true })
    window.addEventListener('resize', onResize)

    // The page grows as lazy sections and images settle; re-measure when it does.
    const resizeObserver = new ResizeObserver(onResize)
    resizeObserver.observe(document.documentElement)

    return () => {
      if (scrollFrame.current !== null) window.cancelAnimationFrame(scrollFrame.current)
      window.removeEventListener('scroll', scheduleScrollUpdate)
      window.removeEventListener('resize', onResize)
      resizeObserver.disconnect()
    }
  }, [])

  useEffect(() => {
    updateRouteMetadata(route.pathname)
    let target = null
    try { target = route.hash ? document.getElementById(decodeURIComponent(route.hash.slice(1))) : null } catch { /* Invalid encoded fragment. */ }
    if (target) {
      revealSection(target)
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
    } else if (!route.hash) {
      window.scrollTo({ top: 0, behavior: 'instant' })
    }
  }, [route.pathname])

  useEffect(() => {
    const openMusic = () => setMusicOpen(true)
    window.addEventListener('portfolio:open-music', openMusic)
    document.body.classList.toggle('music-open', musicOpen)
    return () => {
      window.removeEventListener('portfolio:open-music', openMusic)
      document.body.classList.remove('music-open')
    }
  }, [musicOpen])

  // Deep links (/#projects, /#contact — the URLs the nav itself produces and
  // people share) did nothing on a cold load: the browser looks for the anchor
  // while the document is still just an empty #root, finds nothing, and never
  // retries once React has rendered. Re-running the jump after mount fixes
  // that, and repeating it once more after layout settles absorbs the shift
  // from the font swap and the images resolving.
  useEffect(() => {
    const hash = window.location.hash
    if (hash.length < 2) return undefined

    let target
    try {
      target = document.querySelector(hash)
    } catch {
      return undefined // a hash that isn't a valid selector, e.g. "#!/foo"
    }
    if (!target) return undefined

    // 'instant' overrides the smooth scroll-behavior on <html>: a page-length
    // smooth scroll on arrival is disorienting, and it fights the second pass.
    const jump = () => {
      revealSection(target)
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    jump()
    const frame = window.requestAnimationFrame(jump)
    const settle = window.setTimeout(jump, 400)

    // A delayed correction is only for the arrival layout. Once the visitor
    // interacts or navigates again, it must not override their next move.
    const interruptEvents = ['pointerdown', 'keydown', 'wheel', 'touchstart', 'popstate', 'hashchange']
    const stopSettling = () => {
      window.cancelAnimationFrame(frame)
      window.clearTimeout(settle)
      interruptEvents.forEach((name) => window.removeEventListener(name, stopSettling, true))
    }
    interruptEvents.forEach((name) => window.addEventListener(name, stopSettling, { capture: true, passive: true }))

    return stopSettling
  }, [route.pathname])

  useEffect(() => {
    const findTarget = (hash) => {
      if (!hash || hash.length < 2) return null
      try { return document.querySelector(hash) } catch { return null }
    }
    const onAnchorClick = (event) => {
      if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return
      const anchor = event.target instanceof Element ? event.target.closest('a[href^="#"]') : null
      const target = findTarget(anchor?.getAttribute('href'))
      if (!target) return
      event.preventDefault()
      revealSection(target)
      const hash = anchor.getAttribute('href')
      if (window.location.hash !== hash) {
        window.history.pushState({}, '', hash)
        window.dispatchEvent(new PopStateEvent('popstate'))
      }
      target.scrollIntoView({
        block: 'start',
        behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth',
      })
      if (!target.hasAttribute('tabindex')) target.setAttribute('tabindex', '-1')
      target.focus({ preventScroll: true })
    }
    const onHashChange = () => {
      const target = findTarget(window.location.hash)
      if (!target) return
      revealSection(target)
      target.scrollIntoView({ block: 'start', behavior: 'instant' })
    }
    document.addEventListener('click', onAnchorClick)
    window.addEventListener('hashchange', onHashChange)
    return () => {
      document.removeEventListener('click', onAnchorClick)
      window.removeEventListener('hashchange', onHashChange)
    }
  }, [])

  const closePalette = useCallback(() => setPaletteOpen(false), [])

  useEffect(() => {
    const openPalette = () => setPaletteOpen(true)

    const onKeyDown = (event) => {
      pointerFocusTargetRef.current = null
      // ⌘K on macOS, Ctrl+K elsewhere. Both are claimed by the browser's
      // address bar in some configurations, so `/` is offered as a second
      // opener — but only when the visitor is not already typing somewhere.
      const isShortcut = (event.metaKey || event.ctrlKey) && event.key.toLowerCase() === 'k'
      const target = event.target
      const typing = target instanceof HTMLElement
        && (target.isContentEditable || ['INPUT', 'TEXTAREA', 'SELECT'].includes(target.tagName))

      if (isShortcut) {
        event.preventDefault()
        setPaletteOpen((value) => !value)
        return
      }
      if (event.key === '/' && !typing && !event.metaKey && !event.ctrlKey && !event.altKey) {
        event.preventDefault()
        setPaletteOpen(true)
      }
    }

    window.addEventListener('keydown', onKeyDown)
    window.addEventListener('portfolio:open-palette', openPalette)
    return () => {
      window.removeEventListener('keydown', onKeyDown)
      window.removeEventListener('portfolio:open-palette', openPalette)
    }
  }, [])

  return (
    <div className="site-shell">
      <a href="#main-content" className="skip-link">Skip to content</a>
      <div ref={progressRef} className="scroll-progress" aria-hidden="true" />
      <Navbar key={route.pathname} pathname={route.pathname} />
      <main id="main-content" tabIndex={-1}
        onPointerDownCapture={(event) => { pointerFocusTargetRef.current = event.target }}
        onPointerUpCapture={() => { pointerFocusTargetRef.current = null }}
        onPointerCancelCapture={() => { pointerFocusTargetRef.current = null }}
        onFocusCapture={(event) => {
          // Never snap the element under a pointer between down and up. A
          // keyboard/programmatic focus transfer can expose pending work now.
          const pointerTarget = pointerFocusTargetRef.current
          const pointerFocus = pointerTarget && event.target.contains(pointerTarget)
          if (!pointerFocus && event.target.closest('.reveal:not(.is-visible)')) {
            revealSection(event.target, { openDisclosures: false })
          }
        }}>
        {isHome ? <>
        <Hero />
        <VoiceAgentDemo />
        <Services />
        <ProductStudioPreview />
        <GitHubActivity />
        <About />
        <Experience />
        <AISystems />
        <Automations />
        <Skills />
        <Education />
        <LabPreview />
        <Contact />
        </> : <Suspense fallback={<div className="route-loading" role="status"><Loader2 className="spin" aria-hidden="true" /> Loading the portfolio…</div>}>
          {route.pathname === '/charlie-james-abejo' ? <ProfilePage />
            : route.pathname === '/services' ? <ServicesPage />
            : route.pathname === '/lab' ? <LabPage />
            : route.pathname === '/projects' ? <ProjectsPage />
              : caseMatch ? <CaseStudyPage slug={caseMatch[1]} />
              : route.pathname === '/blog' ? <BlogPage />
              : postMatch ? <BlogPostPage slug={postMatch[1]} />
              : serviceMatch ? <ServicePage slug={serviceMatch[1]} />
                : <section className="page-container route-not-found"><h1>Page not found.</h1><p>Explore the portfolio or browse the project collection.</p><a className="button button-primary" href="/">Back to the portfolio</a></section>}
          <RouteFocus pathname={route.pathname} hash={route.hash} />
        </Suspense>}
      </main>
      <Footer />

      <CommandPalette open={paletteOpen} onClose={closePalette} />
      <UpdateBanner />
      <PortfolioAssistant />

      <button
        type="button"
        className={`back-to-top ${showTop ? 'is-visible' : ''}`}
        onClick={() => window.scrollTo({ top: 0, behavior: window.matchMedia('(prefers-reduced-motion: reduce)').matches ? 'instant' : 'smooth' })}
        aria-label="Back to top"
        aria-hidden={showTop ? undefined : 'true'}
        tabIndex={showTop ? 0 : -1}
      >
        <ArrowUp size={18} aria-hidden="true" />
      </button>

      {!musicOpen && (
        <button
          ref={musicButtonRef}
          type="button"
          className="music-launcher"
          onClick={() => setMusicOpen(true)}
          aria-label="Open optional music player"
          {...warmMusicPlayer}
        >
          <Music2 size={17} aria-hidden="true" />
          <span>Music</span>
        </button>
      )}

      {musicOpen && (
        <Suspense fallback={<div className="music-loading" role="status"><Loader2 className="spin" size={17} /> Loading music controls…</div>}>
          <MusicPlayer onClose={() => {
            setMusicOpen(false)
            window.setTimeout(() => musicButtonRef.current?.focus(), 0)
          }} />
        </Suspense>
      )}
    </div>
  )
}

export default App
