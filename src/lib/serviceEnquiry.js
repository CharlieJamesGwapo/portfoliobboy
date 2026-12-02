import { serviceMetadata } from '../data/serviceMetadata.js'
import { stageAssistantEnquiry } from './contactIntent.js'

export function createServiceEnquiry(slug) {
  const service = serviceMetadata.find(item => item.slug === slug)
  if (!service) return null
  return {
    subject: `${service.title} project enquiry`,
    message: `Service: ${service.title}\n\nProject goal: [What should change or be built?]\nPeople who will use it: [Your users or team]\nExisting tools: [Current systems, if any]\nTimeline or constraints: [Anything to plan around]\n\nI'd like to discuss a practical next step.`,
  }
}

// Plain anchor behavior remains available without JavaScript and for new tabs.
// The editable template stays in visit memory; nothing is sent by this action.
export function prepareServiceEnquiry(event, slug) {
  if (event.defaultPrevented || event.button !== 0 || event.metaKey || event.ctrlKey || event.shiftKey || event.altKey) return false
  const enquiry = createServiceEnquiry(slug)
  if (!enquiry || typeof window === 'undefined') return false
  stageAssistantEnquiry(enquiry.subject, enquiry.message, { preserveSubject: true })
  return true
}
