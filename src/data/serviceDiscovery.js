import { serviceMetadata } from './serviceMetadata.js'

// This overview deliberately uses only navigation metadata, never the full briefs.
const discoveryDetails = {
  'ai-development': {
    group: 'ai-and-automation',
    problem: 'Add an AI feature that can use your product’s data and tools, with clear permissions and human review.',
    evidence: { href: '/projects/bboy', label: 'BBOY macOS assistant', detail: 'Independent product · Agent coordination and action approvals' },
  },
  'ai-automation': {
    group: 'ai-and-automation',
    problem: 'Turn unstructured enquiries or documents into validated information your team can review and act on.',
    evidence: { href: '/projects/alex-hasti', label: 'Alex / Hasti workflows', detail: 'Documented contribution · Reviewed call output and CRM handoff' },
  },
  'ai-voice-agents': {
    group: 'ai-and-automation',
    problem: 'Connect voice conversations to enquiry capture, call status and a clear handoff to a person.',
    evidence: { href: '/projects/alex-hasti', label: 'Alex / Hasti voice experience', detail: 'Public callback demo · Private voice runtime' },
  },
  'business-process-automation': {
    group: 'ai-and-automation',
    problem: 'Connect existing systems so repeat work has reliable delivery, safe retries and visible exceptions.',
    evidence: { href: '/projects/fitness-crm', label: 'Fitness CRM synchronization', detail: 'Private client work · Integration and recovery case study' },
  },
  'full-stack-development': {
    group: 'products-and-platforms',
    problem: 'Bring the interface, API and database together around a complete workflow, from access control to release.',
    evidence: { href: '/projects/omji-billing', label: 'OMJI internet billing', detail: 'Client platform · Billing, network integration and deployment' },
  },
  'web-application-development': {
    group: 'products-and-platforms',
    problem: 'Replace scattered forms and records with a browser application that supports each user’s role.',
    evidence: { href: '/projects/idealink', label: 'IdeaLink student feedback', detail: 'Institutional platform · Submission and moderation workflows' },
  },
  'saas-mvp-development': {
    group: 'products-and-platforms',
    problem: 'Define a useful first product release, then build its core workflow with explicit access and ownership boundaries.',
    evidence: { href: '/projects/zalio-crm', label: 'Zalio CRM module', detail: 'Client product contribution · Modular application engineering' },
  },
  'custom-crm-development': {
    group: 'products-and-platforms',
    problem: 'Give your team a shared lead workflow with clear ownership, conversation context and connected follow-up.',
    evidence: { href: '/projects/zalio-crm', label: 'Zalio lead management', detail: 'Lead engineer on CRM module · Private interface and source' },
  },
  'mobile-app-development': {
    group: 'mobile-apps',
    problem: 'Put a booking or operational workflow on mobile, with API integration, device permissions and release preparation.',
    evidence: { href: '/projects/oneride', label: 'Biyaheng Bali', detail: 'Published app · Customer and rider workflow evidence' },
  },
}

export const serviceDiscovery = serviceMetadata.map(service => ({
  slug: service.slug,
  title: service.title,
  ...discoveryDetails[service.slug],
}))

export const serviceDiscoveryGroups = [
  {
    id: 'ai-and-automation',
    number: '01',
    title: 'AI & automation',
    need: 'Add AI or automate work',
    description: 'For conversations, information and handoffs that need a better path from input to action.',
  },
  {
    id: 'products-and-platforms',
    number: '02',
    title: 'Products & platforms',
    need: 'Build a product or platform',
    description: 'For customer-facing products and the internal systems your team uses to run them.',
  },
  {
    id: 'mobile-apps',
    number: '03',
    title: 'Mobile apps',
    need: 'Bring a workflow to mobile',
    description: 'For work that belongs on a phone, connected to the systems behind it.',
  },
].map(group => ({ ...group, services: serviceDiscovery.filter(service => service.group === group.id) }))
