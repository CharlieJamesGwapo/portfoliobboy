import { ArrowDown, ArrowUpRight, CalendarClock, FileText, Headphones, Github, Linkedin, Mail, MapPin } from 'lucide-react'
import { aiCapabilityRibbon, profile, proofPoints, resumeUrl } from '../data/portfolioData'
import { searchIdentity } from '../data/searchIdentity.js'
import AnimatedStat from './AnimatedStat'
import HeroProjectCarousel from './HeroProjectCarousel'
import HeroWorkflowSignature from './HeroWorkflowSignature'
import './hero-editorial.css'

const Hero = () => (
  <section id="home" className="hero-section">
    <div className="hero-grid" aria-hidden="true" />
    <div className="hero-orbit hero-orbit-one" aria-hidden="true" />
    <div className="hero-orbit hero-orbit-two" aria-hidden="true" />

    <div className="page-container hero-layout">
      <div className="hero-copy hero-editorial">
        <div className="availability-pill hero-enter hero-enter-1">
          <span className="status-dot" aria-hidden="true" />
          Open to Lead & Senior full-stack and AI engineering roles · Remote · Full-time or part-time
        </div>

        <div className="hero-identity hero-profile-intro hero-enter hero-enter-2">
          <picture>
            <source srcSet="/profile-2026.webp" type="image/webp" />
            <img
              src="/profile-2026.png"
              alt="Portrait of Charlie James Z. Abejo"
              width="640"
              height="640"
              loading="eager"
              fetchpriority="high"
              decoding="async"
            />
          </picture>
          <div className="hero-profile-copy">
            <div className="hero-profile-details">
              <p className="hero-kicker"><a href={searchIdentity.profilePath}>{searchIdentity.name}</a></p>
              <span>BBOY Agency · Software development<br />Cebu City, Philippines</span>
            </div>
          </div>
        </div>

        <h1 className="hero-editorial-title">
          <span className="hero-line hero-line-primary">Lead Full-Stack</span>{' '}
          <span className="hero-line hero-line-accent">Developer</span>{' '}
          <span className="sr-only">— </span>
          <span className="hero-line hero-line-note">AI, Web &amp; Mobile.</span>
        </h1>

        <p className="hero-intro hero-enter hero-enter-5">
          I’m Charlie James Abejo, the developer behind BBOY Agency. I build AI systems, CRM workflows, mobile apps, and APIs that move products from idea to reliable operation.
        </p>

        <div className="hero-actions hero-enter hero-enter-6">
          <a className="button button-primary" href="#product-studio-preview">
            Explore my work <ArrowDown size={17} aria-hidden="true" />
          </a>
          <a className="button button-secondary" href="#voice-demo">
            <Headphones size={17} aria-hidden="true" /> Experience my AI
          </a>
        </div>

        <div className="hero-support-actions hero-enter hero-enter-6">
          <a className="hero-contact-link" href="#contact">
            <Mail size={16} aria-hidden="true" /> Let&apos;s work together <ArrowDown size={14} aria-hidden="true" />
          </a>
          <a className="hero-contact-link" href="#book-a-call">
            <CalendarClock size={16} aria-hidden="true" /> Book a free call <ArrowDown size={14} aria-hidden="true" />
          </a>
          <a className="hero-contact-link" href={resumeUrl} target="_blank" rel="noreferrer">
            <FileText size={16} aria-hidden="true" /> View resume <ArrowUpRight size={14} aria-hidden="true" />
            <span className="sr-only"> (PDF, opens in a new tab)</span>
          </a>
        </div>

        <div className="hero-socials hero-enter hero-enter-7" aria-label="Profile links">
          <a href={profile.github} target="_blank" rel="noreferrer" aria-label="GitHub profile"><Github size={18} /></a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer" aria-label="LinkedIn profile"><Linkedin size={18} /></a>
          <a href={`mailto:${profile.email}`} aria-label={`Email ${profile.shortName}`}><Mail size={18} /></a>
          <span><MapPin size={16} aria-hidden="true" /> {profile.location}</span>
        </div>

        <HeroWorkflowSignature />
      </div>

      <div className="hero-visual hero-enter hero-enter-visual">
        <HeroProjectCarousel />
      </div>
    </div>

    <div className="page-container ai-hero-ribbon" aria-label="AI and automation services">
      <a href="#services">What I build <ArrowDown size={15} aria-hidden="true" /></a>
      <ul>{aiCapabilityRibbon.map((capability) => <li key={capability}>{capability}</li>)}</ul>
    </div>

    <div className="page-container proof-strip" aria-label="Professional highlights">
      {proofPoints.map((item, index) => (
        <div key={item.label} style={{ '--proof-index': index }}>
          <AnimatedStat {...item} />
          <span>{item.label}</span>
        </div>
      ))}
    </div>
  </section>
)

export default Hero
