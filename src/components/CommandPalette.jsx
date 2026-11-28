// ============================================================================
// CommandPalette — ⌘K / Ctrl+K navigation.
//
// A long single-page portfolio is a scrolling problem: everything is reachable
// but nothing is quick. This gives keyboard users one shortcut that reaches
// any section or action, and gives everyone a visible entry point in the nav.
//
// Deliberately dependency-free. Matching is a small tiered score rather than a
// fuzzy-search library — the command list is fixed and about twenty items
// long, so anything heavier would be shipped weight for no benefit.
// ============================================================================
import { useCallback, useEffect, useMemo, useRef, useState } from 'react'
import {
  ArrowUp,
  Award,
  Briefcase,
  Copy,
  FileText,
  Gamepad2,
  Github,
  Layers,
  Linkedin,
  Mail,
  Music2,
  Search,
  Sparkles,
  User,
  Wrench,
  X,
  Zap,
} from 'lucide-react'
import { featuredProjects, navigation, profile, resumeUrl } from '../data/portfolioData'
import { caseStudySlug } from '../data/routeMetadata'
import { navigatePortfolio } from '../lib/portfolioRoute'
import { revealSection } from '../lib/sectionNavigation'

const SECTION_ICONS = {
  '#about': User,
  '#experience': Briefcase,
  '#projects': Layers,
  '#github': Github,
  '#skills': Wrench,
  '#education': Award,
  '#lab': Gamepad2,
  '#contact': Mail,
}

function isSubsequence(needle, haystack) {
  let index = 0
  for (const character of needle) {
    index = haystack.indexOf(character, index)
    if (index === -1) return false
    index += 1
  }
  return true
}

// Rank how well `query` matches one piece of text: exact > prefix > word
// prefix > substring > subsequence (typing "prj" still finds "Projects").
// Subsequence is opt-in because it is only trustworthy on short labels; across
// longer text it matches almost anything.
function scoreText(query, text, allowSubsequence) {
  const haystack = text.toLowerCase()
  if (haystack === query) return 100
  if (haystack.startsWith(query)) return 90
  if (haystack.split(/[^a-z0-9]+/).some((word) => word.startsWith(query))) return 80
  if (haystack.includes(query)) return 60
  if (allowSubsequence && isSubsequence(query, haystack)) return 40
  return 0
}

// Scored on the label first, then explicit keywords. The hint is descriptive
// copy ("Jump to section") shared by many commands, so it only ever counts as a
// substring match and ranks below any label hit; it must never outrank the
// command the visitor actually named.
function scoreCommand(query, command) {
  const labelScore = scoreText(query, command.label, true)
  const keywordScore = Math.max(0, ...(command.keywords || []).map((word) => scoreText(query, word, false) - 5))
  const hintScore = command.hint.toLowerCase().includes(query) ? 10 : 0
  return Math.max(labelScore, keywordScore, hintScore)
}

export default function CommandPalette({ open, onClose }) {
  const [query, setQuery] = useState('')
  const [active, setActive] = useState(0)
  const [copied, setCopied] = useState(false)
  const inputRef = useRef(null)
  const listRef = useRef(null)
  const backdropRef = useRef(null)
  const dialogRef = useRef(null)
  const closeRef = useRef(null)
  const returnFocusRef = useRef(null)
  const releaseBackgroundRef = useRef(null)

  const goTo = useCallback((hash) => {
    if (hash === '#lab') { navigatePortfolio('/lab'); return }
    const target = document.querySelector(hash)
    if (!target) { navigatePortfolio(hash === '#projects' ? '/projects' : `/${hash}`); return }
    revealSection(target)
    // scroll-padding-top on <html> already accounts for the fixed navbar, so
    // scrollIntoView lands the heading in the right place without maths here.
    target.scrollIntoView({ behavior: 'smooth', block: 'start' })
    // Move keyboard focus with the viewport; scrolling alone leaves a screen
    // reader's cursor stranded at the top of the document.
    target.setAttribute('tabindex', '-1')
    target.focus({ preventScroll: true })
  }, [])

  const commands = useMemo(() => {
    const sections = navigation.map((link) => ({
      id: `go${link.href}`,
      label: link.label,
      hint: 'Jump to section',
      icon: SECTION_ICONS[link.href] || Layers,
      run: () => goTo(link.href),
    }))

    return [
      ...sections,
      ...featuredProjects.map(project => ({
        id: `project-${project.id}`,
        label: project.title,
        hint: `Case study · ${project.stack.join(' · ')}`,
        icon: Layers,
        run: () => navigatePortfolio(`/projects/${caseStudySlug(project.id)}`),
      })),
      { id: 'case-alex-hasti', label: 'Alex / Hasti voice engineering', hint: 'Case study · LiveKit · Twilio · OpenAI · n8n', icon: Sparkles, run: () => navigatePortfolio('/projects/alex-hasti') },
      { id: 'case-zalio-crm', label: 'Zalio CRM', hint: 'Case study · Conversations · Calling · Retention', icon: Layers, run: () => navigatePortfolio('/projects/zalio-crm') },
      { id: 'go-voice-demo', label: 'Listen to the voice demos', hint: 'Eight English accents', icon: Music2, run: () => goTo('#voice-demo') },
      { id: 'go-ai-systems', label: 'AI agents, voice & automation', hint: 'Explore capabilities and live demos', icon: Sparkles, run: () => goTo('#ai-systems') },
      { id: 'go-automations', label: 'AI automation workflows', hint: 'n8n, GoHighLevel, Make, Zapier', icon: Zap, run: () => goTo('#automations') },
      { id: 'project-shortlist', label: 'Shortlist & compare projects', hint: 'Save up to three case studies and prepare an enquiry', keywords: ['comparison', 'saved projects', 'shortlist'], icon: Layers, run: () => {
        if (document.getElementById('project-shortlist')) goTo('#project-shortlist')
        else navigatePortfolio('/projects#project-shortlist')
      } },
      {
        id: 'copy-email',
        label: 'Copy email address',
        hint: profile.email,
        icon: Copy,
        keepOpen: true,
        run: async () => {
          try {
            await navigator.clipboard.writeText(profile.email)
            setCopied(true)
            window.setTimeout(() => setCopied(false), 2000)
          } catch {
            // Clipboard access is denied in some browsers without a secure
            // context; fall through to the mail client instead of failing.
            window.location.href = `mailto:${profile.email}`
          }
        },
      },
      {
        id: 'email',
        label: 'Send an email',
        hint: profile.email,
        keywords: ['mail', 'contact'],
        icon: Mail,
        run: () => { window.location.href = `mailto:${profile.email}` },
      },
      {
        id: 'resume',
        label: 'Open resume (PDF)',
        hint: 'Opens in a new tab',
        keywords: ['cv', 'pdf', 'download'],
        icon: FileText,
        run: () => window.open(resumeUrl, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'github',
        label: 'GitHub profile',
        hint: 'github.com',
        icon: Github,
        run: () => window.open(profile.github, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'linkedin',
        label: 'LinkedIn profile',
        hint: 'linkedin.com',
        icon: Linkedin,
        run: () => window.open(profile.linkedin, '_blank', 'noopener,noreferrer'),
      },
      {
        id: 'games',
        label: 'Play the arcade',
        hint: 'Nine playable experiments',
        keywords: ['games', 'game', 'play'],
        icon: Sparkles,
        run: () => navigatePortfolio('/lab'),
      },
      {
        id: 'blog',
        label: 'Read the engineering blog',
        hint: 'How the systems work',
        keywords: ['blog', 'posts', 'articles', 'writing', 'notes'],
        icon: FileText,
        run: () => navigatePortfolio('/blog'),
      },
      {
        id: 'music',
        label: 'Open the music player',
        hint: 'Optional background audio',
        icon: Music2,
        run: () => window.dispatchEvent(new CustomEvent('portfolio:open-music')),
      },
      {
        id: 'top',
        label: 'Back to top',
        hint: 'Return to the hero',
        icon: ArrowUp,
        run: () => window.scrollTo({ top: 0, behavior: 'smooth' }),
      },
    ]
  }, [goTo])

  const results = useMemo(() => {
    const needle = query.trim().toLowerCase()
    if (!needle) return commands
    return commands
      .map((command) => ({ command, score: scoreCommand(needle, command) }))
      .filter((entry) => entry.score > 0)
      // Array.prototype.sort is stable, so equal scores keep their listed order.
      .sort((a, b) => b.score - a.score)
      .map((entry) => entry.command)
  }, [commands, query])

  // `active` is reset in the input handler rather than in an effect: an effect
  // runs after the render, so an Enter pressed in the same frame as typing
  // would act on a stale index. The clamp covers any index left past the end.
  const activeIndex = Math.min(active, Math.max(results.length - 1, 0))

  useEffect(() => {
    if (!open) return undefined
    returnFocusRef.current = document.activeElement
    setQuery('')
    setActive(0)
    document.body.classList.add('palette-open')
    const dialog = dialogRef.current
    // Isolate every sibling branch, including floating launchers and the
    // header. Preserve inert attributes owned by an already-open disclosure.
    const isolated = []
    for (let branch = backdropRef.current; branch && branch !== document.body; branch = branch.parentElement) {
      for (const sibling of branch.parentElement?.children || []) {
        if (sibling === branch || sibling.inert || ['SCRIPT', 'STYLE', 'LINK'].includes(sibling.tagName)) continue
        sibling.inert = true
        isolated.push(sibling)
      }
    }
    const releaseBackground = () => {
      isolated.splice(0).forEach((element) => { element.inert = false })
    }
    releaseBackgroundRef.current = releaseBackground
    const focusTimer = window.setTimeout(() => inputRef.current?.focus(), 30)

    return () => {
      window.clearTimeout(focusTimer)
      document.body.classList.remove('palette-open')
      releaseBackground()
      releaseBackgroundRef.current = null
      // Returning focus to whatever opened the palette is what makes ⌘K
      // usable twice in a row without touching the mouse. But if a command
      // already moved focus on purpose (jumping to a section), leave it there
      // instead of snatching it back to the opener.
      const current = document.activeElement
      if (!current || current === document.body || dialog?.contains(current)) {
        returnFocusRef.current?.focus?.({ preventScroll: true })
      }
    }
  }, [open])

  // Escape must close the palette even if focus drifted off the input (a click
  // on the dialog's padding blurs it, and the dialog's own onKeyDown then
  // never sees the key).
  useEffect(() => {
    if (!open) return undefined
    const onEscape = (event) => {
      if (event.key === 'Escape') onClose()
    }
    window.addEventListener('keydown', onEscape)
    return () => window.removeEventListener('keydown', onEscape)
  }, [open, onClose])

  // Keep the highlighted row in view when arrowing past the fold.
  useEffect(() => {
    if (!open) return
    listRef.current?.children[activeIndex]?.scrollIntoView({ block: 'nearest' })
  }, [activeIndex, open])

  if (!open) return null

  const runCommand = (command) => {
    if (!command) return
    if (!command.keepOpen) {
      // Section commands move focus immediately; make their target available
      // before React commits the dialog's removal and runs effect cleanup.
      releaseBackgroundRef.current?.()
      onClose()
    }
    command.run()
  }

  const onKeyDown = (event) => {
    if (event.key === 'Escape') {
      event.preventDefault()
      onClose()
      return
    }
    if (event.key === 'Tab') {
      event.preventDefault()
      if (document.activeElement === inputRef.current) closeRef.current?.focus()
      else inputRef.current?.focus()
      return
    }
    if (event.target !== inputRef.current) return
    if (event.key === 'ArrowDown') {
      event.preventDefault()
      setActive((index) => (results.length ? (index + 1) % results.length : 0))
      return
    }
    if (event.key === 'ArrowUp') {
      event.preventDefault()
      setActive((index) => (results.length ? (index - 1 + results.length) % results.length : 0))
      return
    }
    if (event.key === 'Enter' && !event.nativeEvent.isComposing) {
      event.preventDefault()
      runCommand(results[activeIndex])
    }
  }

  return (
    <div ref={backdropRef} className="palette-backdrop" onMouseDown={onClose}>
      {/* eslint-disable-next-line jsx-a11y/no-noninteractive-element-interactions */}
      <div
        className="palette"
        ref={dialogRef}
        role="dialog"
        aria-modal="true"
        aria-label="Command palette"
        onMouseDown={(event) => event.stopPropagation()}
        onKeyDown={onKeyDown}
      >
        <div className="palette-search">
          <Search size={18} aria-hidden="true" />
          <input
            ref={inputRef}
            type="text"
            value={query}
            onChange={(event) => {
              setQuery(event.target.value)
              setActive(0)
            }}
            placeholder="Search sections and actions…"
            aria-label="Search sections and actions"
            aria-controls="palette-results"
            aria-activedescendant={results[activeIndex] ? `palette-option-${results[activeIndex].id}` : undefined}
            role="combobox"
            aria-expanded="true"
            autoComplete="off"
            spellCheck="false"
          />
          <button ref={closeRef} type="button" className="palette-close" aria-label="Close command palette" onClick={onClose}>
            <X size={18} aria-hidden="true" />
          </button>
        </div>

        <ul className="palette-results" id="palette-results" role="listbox" ref={listRef} aria-label="Results">
          {results.map((command, index) => {
            const Icon = command.icon
            return (
              <li
                key={command.id}
                id={`palette-option-${command.id}`}
                role="option"
                aria-selected={index === activeIndex}
                className={index === activeIndex ? 'is-active' : ''}
                onMouseEnter={() => setActive(index)}
                onClick={() => runCommand(command)}
              >
                <Icon size={16} aria-hidden="true" />
                <span>{command.label}</span>
                <small>{command.id === 'copy-email' && copied ? 'Copied' : command.hint}</small>
              </li>
            )
          })}
        </ul>
        {results.length === 0 && <p className="palette-empty" role="status">No matches for “{query}”.</p>}

        <div className="palette-footer">
          <span><kbd>↑</kbd><kbd>↓</kbd> navigate</span>
          <span><kbd>↵</kbd> open</span>
          <span><kbd>Esc</kbd> close</span>
        </div>
      </div>
    </div>
  )
}
