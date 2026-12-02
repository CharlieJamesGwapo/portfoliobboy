import { ArrowDown, ArrowRight, ArrowUpRight } from 'lucide-react'
import { serviceDiscoveryGroups } from '../data/serviceDiscovery.js'
import './services-page.css'

export default function ServicesPage() {
  return <article className="services-discovery">
    <header className="services-discovery-hero">
      <div className="page-container">
        <nav aria-label="Breadcrumb" className="services-discovery-breadcrumb"><ol><li><a href="/">Home</a></li><li><span aria-current="page">Services</span></li></ol></nav>
        <div className="services-discovery-intro">
          <div>
            <p className="eyebrow">Development & automation</p>
            <h1>Build the<br />right system<span>.</span></h1>
            <p className="services-discovery-lead">Start with the workflow you need to improve. Explore the engineering scope, see relevant work, and decide where to begin.</p>
            <a className="button button-primary" href="/#contact">Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></a>
          </div>
          <aside className="services-discovery-hiring" aria-labelledby="services-hiring-title">
            <p className="eyebrow">Here to hire?</p>
            <h2 id="services-hiring-title">See the work<br />behind the services.</h2>
            <p>Review project case studies and build a shortlist around the experience you need.</p>
            <a href="/projects#project-shortlist">Explore project evidence <ArrowUpRight size={18} aria-hidden="true" /></a>
            <p className="services-discovery-byline">Charlie James Abejo<br />BBOY Agency · Cebu City, Philippines</p>
          </aside>
        </div>
      </div>
    </header>

    <div className="page-container services-discovery-content">
      <nav aria-label="Browse services by need" className="services-discovery-jumps">
        <p>What are you working on?</p>
        <ol>{serviceDiscoveryGroups.map(group => <li key={group.id}><a href={`#${group.id}`}><span className="services-discovery-number" aria-hidden="true">{group.number}</span><span>{group.need}</span><ArrowDown size={17} aria-hidden="true" /></a></li>)}</ol>
      </nav>

      {serviceDiscoveryGroups.map(group => <section className="services-discovery-group" id={group.id} aria-labelledby={`${group.id}-title`} key={group.id}>
        <div className="services-discovery-group-intro">
          <p className="eyebrow"><span aria-hidden="true">{group.number} / </span>{group.services.length} {group.services.length === 1 ? 'service' : 'services'}</p>
          <h2 id={`${group.id}-title`}>{group.title}</h2>
          <p>{group.description}</p>
        </div>
        <div className="services-discovery-grid">{group.services.map(service => <article className="services-discovery-card" key={service.slug}>
          <h3><a href={`/services/${service.slug}`}>{service.title}<ArrowUpRight size={19} aria-hidden="true" /></a></h3>
          <p className="services-discovery-problem">{service.problem}</p>
          <a className="services-discovery-detail" href={`/services/${service.slug}`} aria-label={`Explore ${service.title.toLowerCase()} scope`}>Explore the scope <ArrowRight size={16} aria-hidden="true" /></a>
          <div className="services-discovery-proof">
            <p className="services-discovery-proof-label">Relevant work</p>
            <a href={service.evidence.href}>{service.evidence.label}<ArrowUpRight size={15} aria-hidden="true" /></a>
            <p>{service.evidence.detail}</p>
          </div>
        </article>)}</div>
      </section>)}

      <section className="services-discovery-closing" aria-labelledby="services-next-step">
        <div><p className="eyebrow">Start with the problem</p><h2 id="services-next-step">You don’t need a<br />finished brief.</h2><p>Share the workflow, who uses it and where it gets stuck. We can work through the right scope together.</p></div>
        <div className="services-discovery-closing-actions"><a className="button button-primary" href="/#contact">Discuss your project <ArrowUpRight size={18} aria-hidden="true" /></a><a href="/#book-a-call">Book an intro call <ArrowRight size={17} aria-hidden="true" /></a></div>
      </section>
    </div>
  </article>
}
