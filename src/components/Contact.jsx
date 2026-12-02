import { useEffect, useRef, useState } from 'react'
import { ArrowUpRight, CalendarClock, CheckCircle2, Clock3, FileText, Github, Linkedin, Loader2, Mail, MapPin, Phone, Video } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import './contact-booking.css'
import { bookingOptions, profile, resumeUrl } from '../data/portfolioData'
import { CONTACT_INTENT_EVENT, requestContact, takeAssistantEnquiry } from '../lib/contactIntent'
import { trackBookingClick } from '../lib/portfolioAnalytics'
import { sendContactEnquiry } from '../lib/contactSubmission'
import { beginContactDraftSubmission, readContactDraft, restoreFailedContactDraft, saveContactDraft } from '../lib/contactDraft'

const bookingRequest = (option) => ({
  subject: `Book a ${option.minutes}-min ${option.title.toLowerCase()} (Google Meet)`,
  message: `Hi Charlie, I'd like to book a ${option.minutes}-minute ${option.title.toLowerCase()} on Google Meet.\n\nPreferred date and time (with timezone): \nWhat I'd like to discuss: `,
})

// Without a scheduling link, a booking becomes a pre-filled request in the
// form below, and the visitor lands on the field they still need to complete.
const requestBooking = (option) => {
  const { subject, message } = bookingRequest(option)
  requestContact(subject, message)
  const field = document.getElementById('contact-message')
  if (!field) return
  field.scrollIntoView({ block: 'center', behavior: 'smooth' })
  window.setTimeout(() => {
    field.focus({ preventScroll: true })
    const cursor = field.value.indexOf('timezone): ') + 'timezone): '.length
    if (cursor > 10) field.setSelectionRange(cursor, cursor)
  }, 350)
}

const BookingOptions = () => (
  <div className="booking-options">
    {bookingOptions.map((option) => (
      <article key={option.id} className={`booking-card ${option.featured ? 'is-featured' : ''}`}>
        <header>
          <span className="booking-duration"><Clock3 size={14} aria-hidden="true" /> {option.minutes} min</span>
          <span className={`booking-price ${option.price === 'Free' ? 'is-free' : ''}`}>{option.price}</span>
        </header>
        <h4>{option.title}</h4>
        <p>{option.description}</p>
        <small>Best for: {option.bestFor}</small>
        {option.url ? (
          <a className="button button-primary booking-cta" href={option.url} target="_blank" rel="noopener noreferrer" referrerPolicy="no-referrer" onClick={event => trackBookingClick(event, 'contact', option.id)} onAuxClick={event => trackBookingClick(event, 'contact', option.id)}>
            <CalendarClock size={16} aria-hidden="true" /> Pick a time <ArrowUpRight size={14} aria-hidden="true" />
          </a>
        ) : (
          <button type="button" className="button button-primary booking-cta" onClick={() => requestBooking(option)}>
            <CalendarClock size={16} aria-hidden="true" /> Request this call
          </button>
        )}
      </article>
    ))}
  </div>
)

// `company` is a honeypot: hidden from people, irresistible to the bots that
// fill every field they can find. The server drops any submission that has it
// set, and reports success so the bot has nothing to tune against.
const initialForm = { name: '', email: '', subject: '', message: '', company: '' }
const contactPaths = [
  {
    id: 'hire',
    label: 'Hire me',
    subject: 'Remote role enquiry',
    description: 'Remote AI, full-stack, backend, or technical leadership roles.',
  },
  {
    id: 'automation',
    label: 'AI automation',
    subject: 'AI automation project enquiry',
    description: 'Voice agents, AI assistants, n8n and GoHighLevel workflows.',
  },
  {
    id: 'web',
    label: 'Web application',
    subject: 'Web application project enquiry',
    description: 'SaaS platforms, CRMs, dashboards, and the APIs behind them.',
  },
  {
    id: 'mobile',
    label: 'Mobile app',
    subject: 'Mobile app project enquiry',
    description: 'Expo and native apps with a reliable backend and admin tools.',
  },
]

const validate = (form) => {
  const errors = {}
  if (form.name.trim().length < 2) errors.name = 'Please enter your name.'
  if (!/^[^\s@]+@[^\s@]+\.[^\s@]+$/.test(form.email.trim())) errors.email = 'Enter a valid email address.'
  if (form.subject.trim().length < 3) errors.subject = 'Add a short subject.'
  if (form.message.trim().length < 10) errors.message = 'Share at least 10 characters so I have enough context.'
  return errors
}

// Lets a visitor send what they typed from their own mail client when the
// server could not, instead of retyping it.
const buildMailto = (form) => {
  const body = `Name: ${form.name.trim()}\nEmail: ${form.email.trim()}\n\n${form.message.trim()}`
  return `mailto:${profile.email}?subject=${encodeURIComponent(form.subject.trim())}&body=${encodeURIComponent(body)}`
}

const Contact = () => {
  const [clientReady, setClientReady] = useState(false)
  useEffect(() => { setClientReady(true) }, [])
  const [form, setForm] = useState(readContactDraft)
  const [status, setStatus] = useState('idle')
  const [message, setMessage] = useState('')
  const [errors, setErrors] = useState({})
  // Separate from `status`, which editing a field resets: the mail fallback
  // should stay available (and track the edits) until the visitor resends.
  const [sendFailed, setSendFailed] = useState(false)
  const [preparedEnquiry, setPreparedEnquiry] = useState('')
  const [preparedSubject, setPreparedSubject] = useState('')
  // Keep the same identity for retries of an unchanged draft. The provider
  // deduplicates delivery when a previous response was lost or timed out.
  const submission = useRef(null)
  const sending = useRef(false)
  const latestForm = useRef({ form, status })
  useEffect(() => { latestForm.current = { form, status } }, [form, status])

  // Only visitor-driven edits update the navigation draft. Async completion
  // from an older, unmounted form must never overwrite a newer form's text.
  const updateDraft = (update) => {
    const next = update(latestForm.current.form)
    latestForm.current = { ...latestForm.current, form: next }
    if (!sending.current) saveContactDraft(next)
    setForm(next)
  }

  const updateField = (event) => {
    const { name, value } = event.target
    updateDraft((current) => ({ ...current, [name]: value }))
    setErrors((current) => ({ ...current, [name]: '' }))
    // Never reset while a request is in flight: that would flip `status` back
    // to idle, re-enable the submit button and allow a duplicate send.
    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setMessage('')
    }
  }

  const chooseContactPath = (subject) => {
    if (status === 'sending') return
    updateDraft((current) => ({ ...current, subject }))
    setErrors((current) => ({ ...current, subject: '' }))
    if (status === 'error' || status === 'success') {
      setStatus('idle')
      setMessage('')
    }
    document.getElementById('contact-subject')?.focus()
  }

  // "Start a project" links elsewhere on the page pre-select a subject here.
  useEffect(() => {
    const onIntent = (event) => {
      const intent = event.detail
      if (intent?.source === 'assistant') takeAssistantEnquiry()
      const subject = intent?.subject
      const template = typeof intent?.message === 'string' ? intent.message : ''
      if (typeof subject !== 'string' || !subject) return
      if (intent?.source === 'assistant') {
        setPreparedEnquiry(latestForm.current.form.message.trim() ? template : '')
        setPreparedSubject(intent.preserveSubject && latestForm.current.form.subject.trim() ? subject : '')
        window.requestAnimationFrame(() => {
          const field = document.getElementById('contact-message')
          field?.scrollIntoView({ block: 'center', behavior: 'instant' })
          field?.focus({ preventScroll: true })
        })
      }
      if (sending.current) return
      // Page booking cards retain their explicit subject selection. Alex
      // booking preserves an existing subject and offers the request separately.
      updateDraft((current) => ({
        ...current,
        subject: intent.preserveSubject && current.subject.trim() ? current.subject : template || !current.subject.trim() ? subject : current.subject,
        message: template && !current.message.trim() ? template : current.message,
      }))
      setErrors((current) => ({ ...current, subject: '', message: '' }))
    }
    window.addEventListener(CONTACT_INTENT_EVENT, onIntent)
    const pending = takeAssistantEnquiry()
    if (pending) onIntent({ detail: pending })
    return () => window.removeEventListener(CONTACT_INTENT_EVENT, onIntent)
  }, [])

  const handleSubmit = async (event) => {
    event.preventDefault()
    if (sending.current) return
    const nextErrors = validate(form)
    if (Object.keys(nextErrors).length) {
      setErrors(nextErrors)
      setStatus('error')
      setMessage('Please review the highlighted fields.')
      const firstInvalid = Object.keys(nextErrors)[0]
      window.setTimeout(() => document.getElementById(`contact-${firstInvalid}`)?.focus(), 0)
      return
    }

    sending.current = true
    setStatus('sending')
    setMessage('')
    setSendFailed(false)
    // A remounted form starts empty while this draft is already in flight.
    const draftVersion = beginContactDraftSubmission()

    try {
      const draft = JSON.stringify(form)
      if (submission.current?.draft !== draft) {
        submission.current = { draft, id: crypto.randomUUID() }
      }
      await sendContactEnquiry({ ...form, submissionId: submission.current.id })
      submission.current = null
      setForm(initialForm)
      setErrors({})
      setStatus('success')
      setMessage('Thanks — your message is on its way. I’ll reply as soon as I can.')
    } catch (error) {
      // The form is deliberately left as typed.
      // Restore its navigation copy only if no newer draft has replaced it.
      restoreFailedContactDraft(form, draftVersion)
      setSendFailed(true)
      setStatus('error')
      const verificationFailed = error.code === 'BOT_VERIFICATION_FAILED' || error.code === 'BOT_VERIFICATION_UNAVAILABLE'
      setMessage(verificationFailed
        ? `Verification could not complete. Your message is still in the form; please use the email option below.`
        : `The form could not confirm delivery right now. Your message is still in the form. Please email me directly at ${profile.email} or retry this draft.`)
    } finally {
      sending.current = false
    }
  }

  return (
    <section id="contact" className="contact-section">
      <div className="page-container contact-layout">
        <ScrollReveal className="contact-copy" variant="left">
          <p className="eyebrow">07 · Contact</p>
          <h2>Have a system to improve or a product to ship?</h2>
          <p>
            Have an AI product, SaaS platform, backend system, or mobile application to build? Let’s discuss
            the product, architecture, and delivery plan. I work remotely and can overlap US business hours.
          </p>

          <div className="contact-paths" aria-label="Choose how you would like to work together">
            {contactPaths.map((path) => (
              <button
                key={path.id}
                className={`contact-path ${form.subject === path.subject ? 'is-selected' : ''}`}
                type="button"
                aria-label={path.label}
                aria-describedby={`contact-path-${path.id}`}
                aria-pressed={form.subject === path.subject}
                disabled={status === 'sending'}
                onClick={() => chooseContactPath(path.subject)}
              >
                <span className="contact-path-heading">
                  <strong>{path.label}</strong>
                  <ArrowUpRight size={17} aria-hidden="true" />
                </span>
                <small id={`contact-path-${path.id}`}>{path.description}</small>
              </button>
            ))}
          </div>

          <p className="contact-review">
            Just evaluating my engineering? <a href="/projects">Browse the case studies <ArrowUpRight size={14} aria-hidden="true" /></a>
          </p>

          <a className="contact-email" href={`mailto:${profile.email}`}>
            <span>{profile.email}</span>
            <ArrowUpRight size={22} aria-hidden="true" />
          </a>

          <div className="contact-details">
            <a href={profile.phoneHref}><Phone size={17} aria-hidden="true" /> {profile.phoneDisplay} <small>Call or text</small></a>
            <a href={`mailto:${profile.altEmail}`}><Mail size={17} aria-hidden="true" /> {profile.altEmail} <small>Alternate email</small></a>
            <span><MapPin size={17} aria-hidden="true" /> {profile.location}</span>
            <span><Clock3 size={17} aria-hidden="true" /> PHT (UTC+8) · US and AU business-hours overlap</span>
          </div>

          <div className="contact-socials">
            <a href={profile.linkedin} target="_blank" rel="noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn</a>
            <a href={profile.github} target="_blank" rel="noreferrer"><Github size={18} aria-hidden="true" /> GitHub</a>
            <a href={resumeUrl} download="charlie-james-abejo-resume.pdf"><FileText size={18} aria-hidden="true" /> Download resume</a>
          </div>
        </ScrollReveal>

        <ScrollReveal delay={100} variant="scale">
          <form className="contact-form" method="post" onSubmit={handleSubmit} noValidate aria-busy={status === 'sending'}>
            <noscript>This form needs JavaScript to send securely. Please use the email link beside it to send your enquiry.</noscript>
            {(preparedEnquiry || preparedSubject) && <aside className="contact-prepared-enquiry" aria-label="Prepared enquiry">
              {preparedSubject && <>
                <p role="status">Your existing subject was kept.</p>
                <label htmlFor="contact-prepared-subject">Prepared enquiry subject to copy</label>
                <input id="contact-prepared-subject" readOnly value={preparedSubject} />
              </>}
              {preparedEnquiry && <>
              <p role="status">Your existing message was kept.</p>
              <p>Copy any details you want to merge from the prepared enquiry below.</p>
              <label htmlFor="contact-prepared-message">Prepared enquiry to copy</label>
              <textarea id="contact-prepared-message" readOnly value={preparedEnquiry} rows={4} />
              </>}
              <button type="button" onClick={() => { setPreparedEnquiry(''); setPreparedSubject('') }}>Dismiss prepared enquiry</button>
            </aside>}
            <div className="form-row">
              <label>
                <span>Name</span>
                <input id="contact-name" name="name" disabled={status === 'sending'} type="text" value={form.name} onChange={updateField} autoComplete="name" autoCapitalize="words" maxLength={120} required aria-required="true" placeholder="Your name" aria-invalid={Boolean(errors.name)} aria-describedby={errors.name ? 'contact-name-error' : undefined} />
                {errors.name && <small id="contact-name-error" className="field-error">{errors.name}</small>}
              </label>
              <label>
                <span>Email</span>
                <input id="contact-email" name="email" disabled={status === 'sending'} type="email" inputMode="email" value={form.email} onChange={updateField} autoComplete="email" autoCapitalize="none" autoCorrect="off" spellCheck="false" maxLength={254} required aria-required="true" placeholder="you@company.com" aria-invalid={Boolean(errors.email)} aria-describedby={errors.email ? 'contact-email-error' : undefined} />
                {errors.email && <small id="contact-email-error" className="field-error">{errors.email}</small>}
              </label>
            </div>
            <label>
              <span>Subject</span>
              <input id="contact-subject" name="subject" disabled={status === 'sending'} type="text" value={form.subject} onChange={updateField} autoComplete="off" autoCapitalize="sentences" enterKeyHint="next" maxLength={200} required aria-required="true" placeholder="What would you like to build?" aria-invalid={Boolean(errors.subject)} aria-describedby={errors.subject ? 'contact-subject-error' : undefined} />
              {errors.subject && <small id="contact-subject-error" className="field-error">{errors.subject}</small>}
            </label>
            <label>
              <span>Message</span>
              <textarea id="contact-message" name="message" disabled={status === 'sending'} value={form.message} onChange={updateField} autoComplete="off" autoCapitalize="sentences" required aria-required="true" minLength={10} maxLength={5000} rows="5" placeholder="Share a little context, timeline, or role details." aria-invalid={Boolean(errors.message)} aria-describedby={errors.message ? 'contact-message-error' : undefined} />
              {errors.message && <small id="contact-message-error" className="field-error">{errors.message}</small>}
            </label>
            {/* Off-screen rather than display:none — some bots skip fields
                they can tell are hidden. tabIndex/aria-hidden keep it out of
                the keyboard order and out of the accessibility tree. */}
            <div className="honeypot" aria-hidden="true">
              <label htmlFor="contact-company">Company (leave this field empty)</label>
              <input
                id="contact-company"
                name="company"
                type="text"
                value={form.company}
                onChange={updateField}
                tabIndex={-1}
                autoComplete="off"
              />
            </div>

            <button className="button button-dark" type="submit" disabled={!clientReady || status === 'sending'}>
              {status === 'sending' ? <Loader2 className="spin" size={18} /> : status === 'success' ? <CheckCircle2 size={18} /> : <Mail size={18} />}
              {status === 'sending' ? 'Sending…' : 'Send message'}
            </button>
            <p className={`form-status ${status}`} role="status" aria-live="polite">{message}</p>
            {sendFailed && (
              <a className="form-fallback" href={buildMailto(form)}>
                <Mail size={15} aria-hidden="true" /> Open in your email app
              </a>
            )}
          </form>
        </ScrollReveal>
      </div>

      <div className="page-container booking-block" id="book-a-call">
        <ScrollReveal className="booking-head">
          <p className="eyebrow"><Video size={14} aria-hidden="true" /> Google Meet</p>
          <h3>Prefer to talk it through? Book a call.</h3>
          <p>Choose the length that fits. I confirm every call with a calendar invite and a Google Meet link.</p>
        </ScrollReveal>
        <ScrollReveal delay={80}>
          <BookingOptions />
        </ScrollReveal>
      </div>
    </section>
  )
}

export default Contact
