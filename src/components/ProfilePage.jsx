import { ArrowUpRight, FileText, Github, Linkedin } from 'lucide-react'
import { profile, resumeUrl } from '../data/portfolioData.js'
import { searchIdentity, identityAnswers } from '../data/searchIdentity.js'
import './profile-page.css'

const work = [
  { name: 'Biyaheng Bali', href: '/projects/oneride', role: 'Full-stack & mobile development', detail: 'A published Android app for transport, delivery and local stores in Balingasag, with official customer and rider screenshots.' },
  { name: 'Zalio CRM', href: '/projects/zalio-crm', role: 'Lead engineer on the CRM module', detail: 'Lead management, omnichannel conversations, retention workflows, calling and calendar booking. Client source code remains private.' },
  { name: 'Alex / Hasti', href: '/projects/alex-hasti', role: 'AI voice engineering', detail: 'Voice runtime, callback experience, consent-aware intake and CRM handoff. The portfolio distinguishes the public demo from illustrative recordings.' },
]

export default function ProfilePage() {
  return <article className="profile-page">
    <header className="page-container profile-page-hero">
      <nav className="profile-breadcrumb" aria-label="Breadcrumb"><ol><li><a href="/">Home</a></li><li><span aria-current="page">{searchIdentity.name}</span></li></ol></nav>
      <p className="eyebrow">The developer behind BBOY Agency</p>
      <img className="profile-page-photo" src="/profile-2026.webp" alt="Portrait of Charlie James Abejo" width="96" height="96" loading="eager" fetchPriority="high" decoding="async" />
      <h1>Charlie James Abejo</h1>
      <p className="profile-page-role">{profile.role}</p>
      <p className="profile-page-lead">I build AI systems, CRM workflows, web and mobile applications, and the APIs that connect them. BBOY Agency is the name I use for my software development and automation work.</p>
      <div className="profile-page-actions"><a className="button button-primary" href="/#contact">Discuss a role or project <ArrowUpRight size={17} aria-hidden="true" /></a><a className="profile-text-link" href={resumeUrl} download="charlie-james-abejo-resume.pdf">Download my résumé <FileText size={16} aria-hidden="true" /></a></div>
    </header>
    <div className="page-container profile-page-content">
      <section className="profile-biography" aria-labelledby="profile-background-title">
        <div><p className="eyebrow">Background & focus</p><h2 id="profile-background-title">Product engineering, from interface to operations.</h2>
          <p>I’m based in {profile.location}. My work combines full-stack development, backend and API engineering, AI integration, mobile experiences and production delivery.</p>
          <p>At Zalio / Momentum, my documented contributions include the CRM module, Alex / Hasti voice workflows and mobile integrations. My OMJI work spans billing, school and operational systems, alongside the Biyaheng Bali mobile platform.</p>
          <p>I also build independent products, including EasyAppy, a local-first Mac application, and BBOY, a native macOS assistant. Product case studies distinguish shipped capabilities, private work and planned features.</p>
          <p>You may also see my name written as Charlie James Z. Abejo, Charlie James Zapico Abejo or Charlie Abejo. My GitHub username is CharlieJamesGwapo.</p>
        </div>
        <aside aria-labelledby="profile-official-title"><p className="eyebrow">Official profiles</p><h2 id="profile-official-title">Follow the sources.</h2><p>These are the professional profiles linked from this portfolio.</p>
          <a href={profile.github} target="_blank" rel="noopener noreferrer"><Github size={18} aria-hidden="true" /> GitHub · CharlieJamesGwapo <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href={profile.linkedin} target="_blank" rel="noopener noreferrer"><Linkedin size={18} aria-hidden="true" /> LinkedIn · Charlie James Abejo <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href="/blog">Read my engineering notes <ArrowUpRight size={16} aria-hidden="true" /></a>
          <a href="/services">Explore development services <ArrowUpRight size={16} aria-hidden="true" /></a>
        </aside>
      </section>
      <section aria-labelledby="profile-work-title"><p className="eyebrow">Documented contributions</p><h2 id="profile-work-title">Work you can inspect.</h2><div className="profile-evidence-grid">{work.map(item=><article key={item.href}><p className="profile-evidence-role">{item.role}</p><h3><a href={item.href}>{item.name} <ArrowUpRight size={18} aria-hidden="true" /></a></h3><p>{item.detail}</p></article>)}</div><a className="profile-text-link" href="/projects">Browse all project case studies <ArrowUpRight size={16} aria-hidden="true" /></a></section>
      <section className="profile-answers" aria-labelledby="profile-answers-title"><p className="eyebrow">About my work</p><h2 id="profile-answers-title">A few useful answers.</h2>{identityAnswers.map(item=><details key={item.question}><summary>{item.question}</summary><p>{item.answer}</p></details>)}</section>
      <section className="profile-next" aria-labelledby="profile-next-title"><h2 id="profile-next-title">Have a role or a system in mind?</h2><p>Share the work you need help with. We can review the fit, evidence and practical next step.</p><a className="button button-primary" href="/#contact">Start a conversation <ArrowUpRight size={17} aria-hidden="true" /></a></section>
    </div>
  </article>
}
