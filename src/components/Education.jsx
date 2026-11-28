import { useState } from 'react'
import { ArrowUpRight, Award, BadgeCheck, ChevronDown, Eye, GraduationCap, Search } from 'lucide-react'
import ScrollReveal from './ScrollReveal'
import SectionHeading from './SectionHeading'
import { certifications, education, recognitions } from '../data/portfolioData'
import { credentialCategories, credentialVerifyUrl, filterCredentials, isAiCredential } from '../lib/credentialFilter'
import './education.css'

// Keep long credential lists compact until the visitor expands them.
const MOBILE_VISIBLE_RECORDS = 4
// The certificate gallery shows two rows first; the rest open on request.
const GALLERY_VISIBLE = 6

const aiTotal = certifications.filter(isAiCredential).length
const technicalTotal = certifications.length - aiTotal
const certificateImages = certifications.filter((credential) => credential.image)

function CredentialRecord({ credential, extra = false }) {
  const status = credential.expired
    ? `Expired ${credential.expired}`
    : credential.expires
      ? `Expires ${credential.expires}`
      : credential.kind
  const verifyUrl = credentialVerifyUrl(credential)

  return (
    <li className={`credential-record ${extra ? 'is-extra' : ''}`}>
      <BadgeCheck size={17} aria-hidden="true" />
      <span>
        <strong>{credential.title}</strong>
        <small>{credential.issuer}{credential.issued ? ` · Issued ${credential.issued}` : ''}</small>
        <small className={credential.expired ? 'credential-expired' : ''}>{status}</small>
        {credential.credentialId && <code>Credential ID {credential.credentialId}</code>}
        {verifyUrl && (
          <a className="credential-verify" href={verifyUrl} target="_blank" rel="noreferrer" aria-label={`Verify ${credential.title} certificate (opens in a new tab)`}>
            Verify certificate <ArrowUpRight size={13} aria-hidden="true" />
          </a>
        )}
      </span>
    </li>
  )
}

function CredentialPanel({ id, icon: Icon, eyebrow, title, credentials, getKey, delay, variant, filtering }) {
  const [showAll, setShowAll] = useState(false)
  const listId = `credential-records-${id}`
  // While a search or category is active, show every match instead of collapsing.
  const extraCount = filtering ? 0 : Math.max(0, credentials.length - MOBILE_VISIBLE_RECORDS)

  return (
    <ScrollReveal delay={delay} variant={variant}>
      <article className="foundation-card credential-panel">
        <div className="credential-panel-heading">
          <div className="foundation-icon"><Icon size={24} aria-hidden="true" /></div>
          <div>
            <p className="eyebrow">{eyebrow}</p>
            <h3>{title}</h3>
          </div>
        </div>
        <ul id={listId} className={`credential-records ${extraCount > 0 && !showAll ? 'is-collapsed' : ''}`}>
          {credentials.map((credential, index) => (
            <CredentialRecord
              key={getKey(credential)}
              credential={credential}
              extra={index >= MOBILE_VISIBLE_RECORDS}
            />
          ))}
        </ul>
        {extraCount > 0 && (
          <button
            type="button"
            className="credential-more"
            aria-expanded={showAll}
            aria-controls={listId}
            onClick={() => setShowAll((current) => !current)}
          >
            {showAll ? 'Show fewer records' : `Show all ${credentials.length} records`}
            <ChevronDown size={16} aria-hidden="true" />
          </button>
        )}
      </article>
    </ScrollReveal>
  )
}

function CredentialToolbar({ query, category, onQueryChange, onCategoryChange, matchCount }) {
  return (
    <div className="credential-toolbar" role="search" aria-label="Filter credentials">
      <label className="credential-search">
        <Search size={17} aria-hidden="true" />
        <span className="sr-only">Search credentials</span>
        <input
          type="search"
          value={query}
          onChange={(event) => onQueryChange(event.target.value)}
          placeholder="Search by title, issuer or credential ID"
          autoComplete="off"
          spellCheck="false"
        />
      </label>
      <div className="credential-filters" role="group" aria-label="Credential category">
        {credentialCategories.map(({ id, label }) => (
          <button
            key={id}
            type="button"
            aria-pressed={category === id}
            onClick={() => onCategoryChange(id)}
          >
            {label}
          </button>
        ))}
      </div>
      <p className="credential-result-count" aria-live="polite">
        Showing {matchCount} of {certifications.length} records
      </p>
    </div>
  )
}

const Education = () => {
  const [query, setQuery] = useState('')
  const [category, setCategory] = useState('all')
  const [showAllCertificates, setShowAllCertificates] = useState(false)
  const visibleCertificates = showAllCertificates ? certificateImages : certificateImages.slice(0, GALLERY_VISIBLE)
  const filtering = query.trim() !== '' || category !== 'all'
  const matches = filterCredentials(certifications, { query, category })
  const aiMatches = matches.filter(isAiCredential)
  const technicalMatches = matches.filter((credential) => !isAiCredential(credential))
  const countLabel = (count, total) => (filtering ? `${count} of ${total}` : `${total}`)
  const clearFilters = () => {
    setQuery('')
    setCategory('all')
  }

  return (
  <section id="education" className="section section-light credentials-section">
    <div className="page-container">
      <ScrollReveal variant="left">
        <SectionHeading
          eyebrow="05 · Credentials"
          title="Education and continued learning."
          description="Thirty-two certificates and technical training records from the supplied portfolio materials, plus two academic recognitions. Credential URLs are omitted where none were supplied."
          light
        />
      </ScrollReveal>

      <div className="foundation-grid credential-foundation-grid">
        <ScrollReveal variant="scale">
          <article className="foundation-card foundation-card-primary">
            <div className="foundation-icon"><GraduationCap size={24} aria-hidden="true" /></div>
            <p className="eyebrow">Education · {education.period}</p>
            <h3>{education.degree}</h3>
            <p className="foundation-place">{education.institution}</p>
            <p>{education.details}</p>
          </article>
        </ScrollReveal>

        <ScrollReveal delay={90} variant="scale">
          <article className="foundation-card recognition-card">
            <div className="foundation-icon"><Award size={24} aria-hidden="true" /></div>
            <p className="eyebrow">Academic recognition</p>
            <ul className="credential-records recognition-records">
              {recognitions.map((recognition) => (
                <li className="credential-record" key={recognition.title}>
                  <Award size={17} aria-hidden="true" />
                  <span>
                    <strong>{recognition.title}</strong>
                    <small>{recognition.issuer} · {recognition.kind}</small>
                  </span>
                </li>
              ))}
            </ul>
          </article>
        </ScrollReveal>
      </div>

      <ScrollReveal delay={80} variant="up">
        <div className="certificate-gallery-heading">
          <div>
            <p className="eyebrow">Authentic certificate gallery · {String(certificateImages.length).padStart(2, '0')}</p>
            <h3>Uploaded completion records</h3>
          </div>
          <p>{certificateImages.length} Claude Academy completion badges from Anthropic. Open any image to inspect it, or use the Verify links below to confirm each one on Anthropic's site.</p>
        </div>
      </ScrollReveal>

      <div id="certificate-gallery" className="certificate-gallery">
        {visibleCertificates.map((credential, index) => (
          <ScrollReveal key={credential.title} delay={(index % 5) * 50} variant="up">
            <a
              className="certificate-image-card"
              href={credential.image}
              target="_blank"
              rel="noreferrer"
              aria-labelledby={`certificate-view-label-${index} certificate-title-${index} certificate-issuer-${index}`}
            >
              <span id={`certificate-view-label-${index}`} className="sr-only">View full certificate:</span>
              <span className="certificate-image-frame">
                {/* Gallery uses a 900px WebP thumbnail (~13 kB); the full
                    1800px WebP is only fetched when the card is opened. */}
                <img
                  src={credential.thumb || credential.image}
                  alt={`${credential.title} certificate issued by ${credential.issuer} to Charlie James Abejo`}
                  width="900"
                  height="696"
                  sizes="(max-width: 768px) 46vw, (max-width: 1024px) 30vw, 22vw"
                  loading="lazy"
                  decoding="async"
                />
                <span className="certificate-view"><Eye size={16} aria-hidden="true" /> View certificate</span>
              </span>
              <span className="certificate-image-copy">
                <strong id={`certificate-title-${index}`}>{credential.title}</strong>
                <small id={`certificate-issuer-${index}`}>{credential.issuer} · {credential.issued}</small>
              </span>
            </a>
          </ScrollReveal>
        ))}
      </div>
      {certificateImages.length > GALLERY_VISIBLE && (
        <div className="certificate-gallery-more">
          <button
            type="button"
            className="credential-more"
            aria-expanded={showAllCertificates}
            aria-controls="certificate-gallery"
            onClick={() => setShowAllCertificates((current) => !current)}
          >
            {showAllCertificates ? 'Show fewer certificates' : `Show all ${certificateImages.length} certificates`}
            <ChevronDown size={16} aria-hidden="true" />
          </button>
        </div>
      )}

      <CredentialToolbar
        query={query}
        category={category}
        onQueryChange={setQuery}
        onCategoryChange={setCategory}
        matchCount={matches.length}
      />

      {matches.length === 0 ? (
        <div className="credential-empty">
          <p>No credentials match{query.trim() ? ` "${query.trim()}"` : ''} in this category.</p>
          <button type="button" className="credential-more" onClick={clearFilters}>Clear filters</button>
        </div>
      ) : (
        <div className={`credential-columns ${aiMatches.length && technicalMatches.length ? '' : 'is-single'}`.trim()}>
          {aiMatches.length > 0 && (
            <CredentialPanel
              id="ai"
              icon={Award}
              eyebrow="AI & Anthropic"
              title={`${countLabel(aiMatches.length, aiTotal)} learning records`}
              credentials={aiMatches}
              getKey={(credential) => `${credential.title}-${credential.credentialId || credential.issuer}`}
              variant="left"
              filtering={filtering}
            />
          )}
          {technicalMatches.length > 0 && (
            <CredentialPanel
              id="technical"
              icon={BadgeCheck}
              eyebrow="Technical & professional"
              title={`${countLabel(technicalMatches.length, technicalTotal)} certifications and training records`}
              credentials={technicalMatches}
              getKey={(credential) => `${credential.title}-${credential.issuer}`}
              delay={80}
              variant="right"
              filtering={filtering}
            />
          )}
        </div>
      )}
    </div>
  </section>
  )
}

export default Education
