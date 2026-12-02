import { ArrowRight, ArrowUpRight } from 'lucide-react'
import { findService, services } from '../data/services.js'
import './service-page.css'
import { prepareServiceEnquiry } from '../lib/serviceEnquiry.js'
import ServiceSectionNav from './ServiceSectionNav.jsx'

export default function ServicePage({ slug }) {
  const service = findService(slug)
  if (!service) return <section className="page-container route-not-found"><h1>Service page unavailable</h1><p>Explore the service overview or get in touch about your project.</p><a href="/services">View services</a></section>
  return <article className="service-page">
    <header className="page-container service-page-hero">
      <nav aria-label="Breadcrumb" className="service-breadcrumb"><ol><li><a href="/">Home</a></li><li><a href="/services">Services</a></li><li><span aria-current="page">{service.title}</span></li></ol></nav>
      <p className="eyebrow">BBOY Agency · Development & automation</p>
      <h1>{service.title}</h1>
      <p className="service-page-answer">{service.answer}</p>
      <p className="service-page-provider">Software development and automation by Charlie James Abejo, based in Cebu City, Philippines. Remote enquiries from the Philippines, Australia, the United States and the United Kingdom are welcome; scope and meeting hours are agreed together.</p>
      <div className="service-page-actions"><a className="button button-primary" href="/#contact" onClick={event => prepareServiceEnquiry(event, slug)}>Discuss your project <ArrowUpRight size={17} aria-hidden="true" /></a><a className="text-link" href="/#book-a-call">Book an intro call <ArrowRight size={16} aria-hidden="true" /></a><a className="text-link" href="/#voice-demo">Try Alex <ArrowRight size={16} aria-hidden="true" /></a></div>
    </header>
    <div className="page-container service-page-layout">
      <ServiceSectionNav key={slug} slug={slug} />
      <div className="service-page-content">
      <section aria-labelledby="service-fit"><p className="eyebrow">The problem to solve</p><h2 id="service-fit">Where this work helps</h2><p>{service.problem}</p><ul className="service-use-cases">{service.useCases.map(item => <li key={item}>{item}</li>)}</ul></section>
      <section aria-labelledby="service-scope"><p className="eyebrow">Proposed engagement scope</p><h2 id="service-scope">{service.scopeTitle}</h2><div className="service-page-grid">{service.scope.map(item => <div className="service-page-card" key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></div>)}</div></section>
      <section aria-labelledby="service-evidence"><p className="eyebrow">Documented work</p><h2 id="service-evidence">Evidence you can explore</h2><div className="service-page-grid">{service.evidence.map(item => <div className="service-page-card" key={item.href}><p className="service-evidence-status">{item.status}</p><h3><a href={item.href}>{item.title} <ArrowUpRight size={17} aria-hidden="true" /></a></h3><p>{item.detail}</p></div>)}</div></section>
      <section aria-labelledby="service-process"><p className="eyebrow">How we would work</p><h2 id="service-process">{service.processTitle}</h2><ol className="service-process">{service.process.map(item => <li key={item.title}><h3>{item.title}</h3><p>{item.detail}</p></li>)}</ol></section>
      <section className="service-page-boundaries" aria-labelledby="service-boundaries"><h2 id="service-boundaries">What we agree before starting</h2><ul>{service.boundaries.map(item => <li key={item}>{item}</li>)}</ul><p>A discovery conversation establishes the deliverables, access, budget and schedule. These pages describe services and documented experience; they do not promise a result before your requirements are reviewed.</p></section>
      <section aria-labelledby="service-faq"><p className="eyebrow">Common questions</p><h2 id="service-faq">Before you decide</h2><div className="service-faqs">{service.faqs.map(item => <details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</div></section>
      <section aria-labelledby="service-related"><h2 id="service-related">Related services</h2><div className="service-related">{service.related.map(item => { const related = findService(item.slug); return related && <a key={item.slug} href={`/services/${item.slug}`}><strong>{related.title} <ArrowUpRight size={16} aria-hidden="true" /></strong><span>{item.reason}</span></a> })}</div><p className="service-page-closing">Have a specific workflow in mind? <a href="/#contact" onClick={event => prepareServiceEnquiry(event, slug)}>Prepare an enquiry</a> or <a href="/#book-a-call">choose an intro-call time</a>. You review the details before sending or booking.</p></section>
      <nav className="service-page-all" aria-label="All services">{services.filter(item => item.slug !== slug).map(item => <a key={item.slug} href={`/services/${item.slug}`}>{item.title}</a>)}</nav>
      </div>
    </div>
  </article>
}
