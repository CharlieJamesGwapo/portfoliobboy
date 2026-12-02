import { ArrowUpRight, FileText } from 'lucide-react'
import { profile, resumeUrl } from '../data/portfolioData'
import { searchIdentity } from '../data/searchIdentity.js'
import { serviceMetadata as services } from '../data/serviceMetadata.js'
import { portfolioAnalyticsEnabled } from '../lib/portfolioAnalytics'

const resources = [
  { label: 'About Charlie James Abejo', href: '/charlie-james-abejo' },
  { label: 'Services', href: '/services' },
  { label: 'Project archive', href: '/projects' },
  { label: 'Interactive lab', href: '/lab' },
  { label: 'Engineering blog', href: '/blog' },
  { label: 'Voice demo', href: '/#voice-demo' },
  { label: 'Contact', href: '/#contact' },
  ...services.map(service => ({ label: service.title, href: `/services/${service.slug}` })),
]

const Footer = () => (
  <footer className="footer">
    <div className="page-container footer-layout">
      <div className="footer-top">
        <div className="footer-brand">
          <span className="footer-mark" aria-hidden="true"><img src="/brand/bboy-agency-icon.png" alt="" width="32" height="32" loading="lazy" decoding="async" /></span>
          <div>
            <p className="footer-name">{searchIdentity.brand}</p>
            <p className="footer-role">{profile.shortName} · {profile.role}</p>
          </div>
          <p className="footer-byline">BBOY Agency — software development and automation by Charlie James Abejo, based in Cebu City, Philippines.</p>
          <p className="footer-byline">Designed and built by {profile.name}.</p>
        </div>

        <nav className="footer-resource-grid" aria-label="Portfolio resources">
          <p className="footer-resource-heading">Explore</p>
          {resources.map((resource) => (
            <a href={resource.href} key={resource.label}>
              {resource.label}
              <ArrowUpRight size={14} aria-hidden="true" />
            </a>
          ))}
          <a href={resumeUrl} download="charlie-james-abejo-resume.pdf">
            Resume PDF <FileText size={14} aria-hidden="true" />
          </a>
        </nav>

        <div className="footer-socials" aria-label="Professional profiles">
          <p className="footer-resource-heading">Find me</p>
          <a href={profile.github} target="_blank" rel="noreferrer">
            GitHub <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a href={profile.linkedin} target="_blank" rel="noreferrer">
            LinkedIn <ArrowUpRight size={14} aria-hidden="true" />
          </a>
          <a href={`mailto:${profile.email}`}>{profile.email}</a>
        </div>
      </div>

      <div className="footer-bottom">
        <span>© {new Date().getFullYear()} {profile.shortName}</span>
        <a href="/#home">Back to top</a>
      </div>
      {portfolioAnalyticsEnabled && <p className="footer-analytics-note">Anonymous action counts help improve this portfolio. Conversation and form contents are excluded from analytics. We honor Do Not Track and Global Privacy Control.</p>}
    </div>
  </footer>
)

export default Footer
