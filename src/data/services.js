import { serviceMetadata } from './serviceMetadata.js'
const metadataBySlug = new Map(serviceMetadata.map(service => [service.slug, service]))

// Service copy is grounded in caseStudies.js, portfolioData.js and
// independentProducts.js. Delivery sections describe proposed engagement scope;
// evidence sections describe only the documented contribution and its status.
export const services = [
  {
    slug: 'ai-development',
    answer: "I build AI features that connect a model to your product’s data, tools and review process. The work starts with a useful workflow and clear limits, then moves through tool contracts, implementation and scenario testing.",
    problem: 'A model can produce a convincing answer without knowing which records it may read or which changes it may make. A product feature needs those boundaries, a useful interface and a way to recognize incorrect or incomplete responses before people rely on them.',
    useCases: ['An assistant that answers from approved product information and shows the source.', 'A tool-calling feature that prepares a record change for a person to approve.', 'A structured drafting or review step inside an existing web or desktop application.'],
    scopeTitle: 'A bounded AI feature inside your product',
    scope: [
      { title: 'Data and tool contracts', detail: 'Define allowed data sources, typed tool inputs, response schemas and server-side permission checks. Reading a record and changing it receive separate controls.' },
      { title: 'Product integration', detail: 'Connect the model to the interface and API with clear progress, cancellation, incomplete-response and provider-error states. Keep provider configuration outside the browser when credentials are required.' },
      { title: 'Evaluation and review', detail: 'Agree on realistic examples, including missing context, misleading input and rejected actions. Review consequential changes before execution and keep a path back to a person.' },
    ],
    processTitle: 'From a useful task to an evaluated feature',
    process: [
      { title: 'Choose the task', detail: 'Identify the user, a successful answer, available data and actions the feature must never take without approval.' },
      { title: 'Prove the contract', detail: 'Build a narrow prototype against representative examples and compare its output with agreed expectations before expanding access.' },
      { title: 'Integrate and hand over', detail: 'Add permission checks, error recovery, usage limits and setup notes; review the scenarios again in the actual product flow.' },
    ],
    evidence: [
      { title: 'Alex / Hasti', href: '/projects/alex-hasti', status: 'Public callback demo · Private runtime and integrations', detail: 'My documented work connects a voice runtime with consent-aware intake, transcript-cited call review and a durable CRM enquiry handoff. This shows how an AI step fits into an operating workflow.' },
      { title: 'BBOY macOS assistant', href: '/projects/bboy', status: 'Personal native macOS product · Private source', detail: 'The independent BBOY app uses Coordinator, Developer and Reviewer agents with a local Node.js runtime, action approvals and Keychain credentials. The app is separate from the BBOY Agency professional brand.' },
      { title: 'AgentForge', href: '/projects/agentforge', status: 'Public development source · Optional live adapters untested', detail: 'My TypeScript CLI toolkit separates planning, execution and verification. Optional provider adapters remain in development; their presence is not proof of deployed integrations.' },
    ],
    boundaries: ['Model output can be wrong. Evaluation examples, validation and human review are part of the scope rather than a promise of perfect answers.', 'Model access, provider charges, approved data, retention settings and any external actions are agreed before implementation.'],
    faqs: [
      { question: 'When is a custom AI feature useful instead of a generic chatbot?', answer: 'When the feature must use your permissions, work with product records or prepare a specific action. A generic chatbot may be sufficient for open-ended conversation; discovery should establish whether custom integration adds practical value.' },
      { question: 'What data and access do you need?', answer: 'Start with a description of the task and redacted examples of expected inputs and outputs. Implementation can require approved API access, a test environment and provider configuration. Production data and credentials are not needed for an initial enquiry.' },
      { question: 'How do you check whether the feature works?', answer: 'We agree on representative success and failure scenarios, check structured output and tool arguments, and test rejected or ambiguous requests. Provider changes can affect behavior, so the examples should remain usable after handover.' },
    ],
    related: [{ slug: 'ai-automation', reason: 'For AI steps that route operational work between systems.' }, { slug: 'full-stack-development', reason: 'For the surrounding application, APIs and data model.' }],
  },
  {
    slug: 'ai-automation',
    answer: 'AI automation can turn unstructured enquiries or documents into information your team can review and act on. I design the AI step alongside validation, retries, exception handling and human review.',
    problem: 'Free-text messages and conversations rarely arrive in the format a business system needs. Passing a model’s interpretation directly into a customer record can hide uncertainty or create incorrect follow-up. The workflow needs a clear decision about what can proceed and what needs review.',
    useCases: ['Proposed approach: extract fields from an enquiry and flag missing or conflicting information.', 'Proposed approach: classify incoming requests and prepare a suggested owner or response.', 'Proposed approach: summarize a conversation with source evidence before a person approves follow-up.'],
    scopeTitle: 'Validation around the AI step',
    scope: [
      { title: 'Extraction and classification', detail: 'Define expected fields, categories and supporting evidence. Validate model output against a schema and distinguish unknown values from confirmed facts.' },
      { title: 'Review and exception routing', detail: 'Send incomplete, contradictory or unsupported output to a visible review queue. A person can correct the interpretation, reject it or approve the next action.' },
      { title: 'Operational handoff', detail: 'Connect approved output to the destination API with retries, duplicate protection and an observable status. Record whether failure happened at interpretation, approval or delivery.' },
    ],
    processTitle: 'Test uncertainty before automating a decision',
    process: [
      { title: 'Map inputs and decisions', detail: 'Review redacted examples, identify the rules that are already deterministic and isolate the part that actually needs language interpretation.' },
      { title: 'Trial a reviewable flow', detail: 'Compare extracted fields and suggested categories with human-reviewed examples. Keep outgoing actions behind approval while the approach is assessed.' },
      { title: 'Operate with exceptions', detail: 'Agree on review ownership, retry limits and monitoring. Hand over examples and instructions for revisiting prompts or categories when the business process changes.' },
    ],
    evidence: [
      { title: 'Alex / Hasti enquiry workflows', href: '/projects/alex-hasti', status: 'Public callback demo · Private voice operations', detail: 'My documented voice work includes call reviews where claims cite the transcript, operator-approved follow-up drafts and n8n-connected handoffs. It supports reviewable AI output rather than unchecked sending.' },
      { title: 'Zalio CRM', href: '/projects/zalio-crm', status: 'Private product module · Public product website', detail: 'As lead engineer on the CRM module, I worked on lead deduplication, replay-safe form webhooks and consent-safe intake of Alex voice enquiries. These are documented integration contributions, not a claim that every proposed automation is already deployed.' },
    ],
    boundaries: ['Make and Zapier are offered toolkit options. The linked project records do not establish deployed workflows on those platforms.', 'Document extraction and classification examples on this page are proposed engagement patterns. Model interpretation still needs checks; sensitive or consequential decisions require an agreed human review path.'],
    faqs: [
      { question: 'How is AI automation different from ordinary automation?', answer: 'Ordinary rules can route an exact status or validate a required field consistently. An AI step interprets less structured material and may be uncertain. Use ordinary rules wherever they solve the task, then validate any AI interpretation before the workflow acts.' },
      { question: 'Where should human review remain?', answer: 'Keep review for ambiguous inputs, unsupported facts and actions with meaningful customer, financial or operational consequences. During discovery we decide which cases can proceed automatically and who owns the exceptions.' },
      { question: 'Can you connect an existing CRM or n8n workflow?', answer: 'Potentially, after checking the available APIs, permissions and current workflow. Start with one bounded handoff and test duplicate events, provider failures and rejected output before expanding its access.' },
    ],
    related: [{ slug: 'business-process-automation', reason: 'For deterministic triggers, reconciliation and delivery without an AI decision.' }, { slug: 'custom-crm-development', reason: 'For the records and review screens that receive the output.' }],
  },
  {
    slug: 'ai-voice-agents',
    answer: 'I build voice-agent workflows for first response, enquiry capture and a clear handoff to people or business systems. A useful voice experience needs reliable call state, latency management, consent and recovery when a connection fails.',
    problem: 'A conversation can be interrupted, a caller can change their mind and a provider connection can fail. Voice engineering must connect the spoken interaction to accurate call status, controls and a recoverable business handoff.',
    useCases: ['Capture an initial enquiry and route the agreed details to a team.', 'Offer a consent-aware callback experience with visible progress and hang-up controls.', 'Prepare a transcript-supported call summary and a follow-up draft for an operator.'],
    scopeTitle: 'The conversation and the systems around it',
    scope: [
      { title: 'Call lifecycle', detail: 'Define initiation, connection, interruption, transfer where supported, hang-up and failed-call states. Test latency and recovery rather than treating a successful greeting as a complete flow.' },
      { title: 'Voice architecture', detail: 'In the documented Alex/Hasti system, Twilio SIP connects telephony, LiveKit Agents holds the real-time session and OpenAI GPT-Live handles the voice model. n8n connects workflow handoffs; a new engagement’s providers are scoped separately.' },
      { title: 'Consent and handoff', detail: 'Agree on audio and transcript processing, disclosure, retention and operator access. Deliver validated enquiry data with retries and clear status so a person can take over.' },
    ],
    processTitle: 'Rehearse real calls and their failure paths',
    process: [
      { title: 'Define the conversation boundary', detail: 'Choose supported questions, information to capture, escalation rules and what the agent must say when it cannot help.' },
      { title: 'Connect and test', detail: 'Test turn-taking, interruption, silence, voicemail where relevant, provider disconnects and the caller ending the session. Validate callback permissions and usage limits.' },
      { title: 'Review the full handoff', detail: 'Follow a test enquiry through call review and the destination system, checking transcript support, duplicate protection and operator recovery.' },
    ],
    evidence: [
      { title: 'Alex / Hasti', href: '/projects/alex-hasti', status: 'Public Hasti callback demo · Runtime and source private', detail: 'I built the self-hosted voice runtime and callback experience with request verification, live call status, captions, hang-up controls, consent capture and rate limits. The record also documents a restart-safe call queue and a durable enquiry outbox.' },
      { title: 'Zalio CRM voice handoff', href: '/projects/zalio-crm', status: 'Private CRM contribution · Public product tour', detail: 'My CRM contributions include consent-safe intake of Alex voice enquiries, Twilio browser calling and Google Calendar bookings. The public tour is a product website, not access to the private operational interface.' },
    ],
    boundaries: ['The Hasti callback demo is separate from the current portfolio live experience. The portfolio live panel uses ElevenLabs, discloses third-party audio processing and limits browser conversations to one minute when configured. Illustrative recordings demonstrate styles and languages; they are not proof of live calls or outcomes.', 'A new deployment needs provider-side usage limits and agreed consent, retention and escalation requirements. No uninterrupted availability, certification, conversion lift or replacement of every staff task is promised.'],
    faqs: [
      { question: 'Can I try Alex without starting an automatic call?', answer: 'The Alex link below takes you to the existing voice section. You choose whether to start the live experience. The linked case study also identifies the separate public Hasti callback demo; opening a service page does not request a callback.' },
      { question: 'What happens to audio and transcripts?', answer: 'The portfolio live panel discloses third-party voice processing. For a client workflow we agree on providers, consent, retention, access and recording requirements before release. Do not share sensitive information while evaluating a public demonstration.' },
      { question: 'What happens if the caller interrupts or the connection fails?', answer: 'Those are acceptance scenarios. We test interruption and end-of-call controls, distinguish a failed call from completed intake and decide how an operator reviews or retries the remaining work.' },
      { question: 'Can a voice agent update my CRM?', answer: 'That can be scoped through a validated handoff with consent, field mapping and duplicate protection. Any follow-up or record change needing approval remains reviewable before it runs.' },
    ],
    related: [{ slug: 'custom-crm-development', reason: 'For lead ownership, call review and booking inside the receiving CRM.' }, { slug: 'ai-automation', reason: 'For validated summaries and operator-approved follow-up after the call.' }],
  },
  {
    slug: 'full-stack-development',
    answer: 'I take responsibility for the interfaces, APIs, data and operating details behind a product. The goal is a system the next engineer and the team using it can understand and maintain.',
    problem: 'A product can look finished while permissions, data transitions and operational failures remain unclear. Full-stack delivery connects the interface to enforceable API rules, a maintainable data model and a repeatable way to release and recover.',
    useCases: ['Extend an existing application across frontend, backend and data changes.', 'Build an operational product with distinct customer, staff and administrator roles.', 'Modernize a service or integration while preserving the behavior other teams rely on.'],
    scopeTitle: 'An agreed slice across the whole system',
    scope: [
      { title: 'Architecture and data', detail: 'Map the user flow, system boundaries, relational records and API contracts. Agree on data ownership and migration before making changes that affect existing records.' },
      { title: 'Interfaces and permissions', detail: 'Implement useful screens with role-aware behavior and server-side authorization. Cover loading, validation, empty and failure states alongside the successful path.' },
      { title: 'Release and handover', detail: 'Scope environment configuration, migration steps, monitoring, deployment and rollback. Leave setup notes and acceptance scenarios that another engineer can use.' },
    ],
    processTitle: 'Make changes reviewable from the first slice',
    process: [
      { title: 'Understand the current system', detail: 'Review the repository, its tests and deployment path. For existing products, document the behavior to preserve and start from a reproducible baseline.' },
      { title: 'Deliver a vertical slice', detail: 'Implement one end-to-end user task across interface, API and database. Review it against agreed permissions and acceptance examples before widening scope.' },
      { title: 'Verify and transfer ownership', detail: 'Exercise critical flows and recovery paths in the agreed environment. Hand over configuration, release instructions, known limitations and maintenance responsibilities.' },
    ],
    evidence: [
      { title: 'Zalio CRM', href: '/projects/zalio-crm', status: 'Lead engineering contribution · Private product module', detail: 'I led engineering on the CRM module, including omnichannel inbox work, deduplication, replay-safe forms, browser calling and calendar booking. This describes my module contribution rather than ownership of the entire Zalio business.' },
      { title: 'OMJI internet billing', href: '/projects/omji-billing', status: 'Client platform · Public website', detail: 'My billing work covers sessions, vouchers, stations, reports and role-based access, with RouterOS API and WireGuard integration. Its case study documents Docker Compose deployment.' },
      { title: 'Fintech lending modernization', href: '/projects/fintech-lending', status: 'Client project · Source private', detail: 'My documented contribution standardized Go and Node.js services alongside .NET, added AWS Lambda integrations and included logging, testing, staged deployment and rollback support.' },
    ],
    boundaries: ['A full-stack engagement is scoped to named workflows, services and responsibilities. Existing third-party systems and specialist infrastructure may need their own owners.', 'Estimates depend on repository condition, integration access and acceptance criteria. No fixed launch date or service availability promise is implied by the examples.'],
    faqs: [
      { question: 'Can you start from an existing codebase?', answer: 'Yes. Begin with repository access through an agreed channel, setup instructions and the change you need. I first review dependencies, tests, data boundaries and deployment so the work can preserve existing behavior.' },
      { question: 'How are acceptance criteria agreed?', answer: 'We name the users and actions, required permissions, expected data changes and important failure cases. A working slice is reviewed against those examples so completion is tied to observable behavior.' },
      { question: 'What does a handover contain?', answer: 'The agreed handover can include source changes, setup and environment documentation, migration and release steps, verification results, rollback instructions and known limitations. Ongoing support and operational ownership are confirmed separately.' },
    ],
    related: [{ slug: 'web-application-development', reason: 'For a browser-focused workflow and interface scope.' }, { slug: 'saas-mvp-development', reason: 'For discovery and tenant boundaries in a first SaaS release.' }],
  },
  {
    slug: 'web-application-development',
    answer: 'I build browser-based applications around the tasks people need to complete, from role-based records and admin tools to customer-facing workflows.',
    problem: 'People need to know what to do next, whether their changes were saved and what they can access. A useful web application combines clear forms and navigation with permissions and data rules that continue to hold when requests fail or users change roles.',
    useCases: ['A feedback or request portal with separate review responsibilities.', 'A records application for registration, profile updates and administration.', 'An operational dashboard connecting checkout, inventory or reports.'],
    scopeTitle: 'Task-focused screens with dependable state',
    scope: [
      { title: 'Accessible interaction', detail: 'Scope semantic structure, keyboard navigation, labels, focus behavior and readable validation. Check layouts on mobile browsers as well as desktop screens.' },
      { title: 'Forms and application state', detail: 'Keep loading, empty, success and recoverable error states clear. Agree on when a draft is saved, how conflicting updates work and what a retry may change.' },
      { title: 'API-backed access', detail: 'Define records, server-side validation and authorization for each role. Add audit or reporting requirements where they are part of the business task.' },
    ],
    processTitle: 'Review the actual tasks in a browser',
    process: [
      { title: 'Describe users and records', detail: 'Identify who submits, reviews and administers the data. Walk through representative tasks and agree on devices and browser support.' },
      { title: 'Build a complete workflow', detail: 'Connect the interface to the real API and data model, with meaningful feedback for errors and permissions. Review the flow before adding secondary screens.' },
      { title: 'Check and maintain', detail: 'Test critical user tasks, keyboard access and agreed mobile sizes. Define release notes, maintenance access and ownership of dependencies and content.' },
    ],
    evidence: [
      { title: 'IdeaLink', href: '/projects/idealink', status: 'ASCB student feedback platform · Public website', detail: 'The documented application uses React and a Go/Gin API with PostgreSQL. Its workflow includes weekly feedback limits, Admin/Registrar/Finance moderation, audit records, reports and email notifications.' },
      { title: 'MOIST alumni tracking', href: '/projects/moist-alumni', status: '2025 institutional project · Private source', detail: 'I built alumni registration, profiles and administrative reporting using Laravel and MySQL, with role-based access, audit trails and SMS/email verification. The case study explains the design without exposing private records.' },
      { title: 'Filtra Coffee POS', href: '/projects/filtra-pos', status: 'Production point-of-sale workflow · Client source private', detail: 'The project record covers daily checkout, payments, inventory and sales reports using a Go backend, Next.js/Vue interfaces, PostgreSQL and containerized deployment.' },
    ],
    boundaries: ['The linked institutional and client project records are identified by their actual status. They are not educational mockups or evidence for an unrelated concept product.', 'Browser support, accessibility checks, data migration and maintenance are agreed deliverables. A responsive website does not automatically include a native mobile app.'],
    faqs: [
      { question: 'What requirements should I prepare?', answer: 'Describe the main users, the records they work with and one task they need to finish. Existing forms, redacted data examples and known access rules help establish scope without requiring a complete specification up front.' },
      { question: 'Will it work on mobile browsers?', answer: 'Responsive layouts and touch-friendly interaction can be included from the start. We agree on supported devices and test important tasks at those sizes; native app distribution is a separate delivery choice.' },
      { question: 'How do testing and maintenance work?', answer: 'Verification follows the risk of each workflow, including forms, permissions, data changes and error recovery. Maintenance scope should identify who updates dependencies, handles incidents and owns ongoing product changes.' },
    ],
    related: [{ slug: 'full-stack-development', reason: 'When API, database and deployment ownership spans the engagement.' }, { slug: 'saas-mvp-development', reason: 'When the browser product also needs tenant separation and a first-release plan.' }],
  },
  {
    slug: 'mobile-app-development',
    answer: 'I build mobile workflows with a dependable API connection and clear behavior when a network request fails. Scope can include booking interfaces, synchronization and the operational tools behind the app.',
    problem: 'A mobile user may lose connection while submitting a booking, deny a permission or return to an older screen after a notification. The app needs clear local state and a server contract that prevents an uncertain retry from becoming a duplicate action.',
    useCases: ['A booking journey with service selection, scheduling and clear confirmation.', 'A staff or customer companion app for leads, appointments and notifications.', 'A mobile interface that shares authenticated data with an existing operational backend.'],
    scopeTitle: 'The mobile flow, its API and release needs',
    scope: [
      { title: 'Platform and permissions', detail: 'Choose React Native/Expo or native Android against the actual device requirements. Scope notification, camera, location or other permissions only where the workflow needs them.' },
      { title: 'Connection and synchronization', detail: 'Define which information is cached, what can be edited without a connection and how pending changes reconcile. Make retry and conflict behavior explicit rather than assuming full offline support.' },
      { title: 'Release preparation', detail: 'Agree on app identifiers, signing ownership, store accounts, privacy disclosures, device checks and a release checklist. Backend access and operational tools are part of the scope discussion.' },
    ],
    processTitle: 'Prove the flow on the intended device',
    process: [
      { title: 'Choose the first mobile task', detail: 'Identify users, platforms, API readiness and the conditions in which the app must work, including weak connections and denied permissions.' },
      { title: 'Connect a device build', detail: 'Implement one complete journey against a test backend. Exercise authentication, duplicate submissions, navigation recovery and notifications where included.' },
      { title: 'Prepare a reviewable release', detail: 'Verify the agreed devices and platform requirements, document configuration and transfer the release materials through the owner’s accounts.' },
    ],
    evidence: [
      { title: 'Jolly Ride & massage booking apps', href: '/projects/mobile-booking', status: 'Older completed engagements · Private source · No public store listing supplied', detail: 'The documented work includes React Native ride booking across iOS and Android and a separate Android massage-booking app using Java and Kotlin. The record covers authentication, real-time data, messaging and push notifications.' },
      { title: 'OMJI billing companion app', href: '/projects/omji-billing', status: 'Client platform · Public website and engineering write-up', detail: 'The OMJI billing engineering article documents an Expo cross-platform mobile app alongside the web administration system. The case study explains the billing platform; its promotional preview is not a mobile app screenshot.' },
    ],
    boundaries: ['The older booking examples have no public source or store listing supplied in the portfolio. Expo delivery experience is documented separately in the OMJI billing engineering article and the portfolio’s private client contribution records.', 'Offline operation, migration and distribution are scoped requirements. Store review decisions belong to the platforms; store approval, download totals and a fixed approval date are not promised.'],
    faqs: [
      { question: 'Should I use React Native, Expo or native Android?', answer: 'The choice depends on supported platforms, device capabilities, existing code and release ownership. React Native/Expo can suit shared mobile workflows; a device-specific integration may need native work. We check those constraints before choosing.' },
      { question: 'Can the app work offline?', answer: 'That can be scoped for specific tasks. We need to decide which records remain on the device, which changes can wait and how conflicts are resolved. A failed-request message alone is not a complete offline mode.' },
      { question: 'What do you need for a release?', answer: 'Usually an agreed API environment, app ownership details, authorized signing and store accounts, privacy materials and test devices. Release preparation and any store submission work are specified separately, and store approval cannot be guaranteed.' },
    ],
    related: [{ slug: 'full-stack-development', reason: 'When the mobile app also needs an API, database and admin tools.' }, { slug: 'web-application-development', reason: 'When a mobile browser workflow may meet the need before native distribution.' }],
  },
  {
    slug: 'saas-mvp-development',
    answer: 'A SaaS MVP should prove a useful customer workflow while giving roles, tenant data and operations clear boundaries. I help turn that first workflow into a scoped product that can be tested and maintained.',
    problem: 'A first product can become difficult to release when every feature is treated as essential. It can also become unsafe when tenant separation and operational recovery are deferred. Discovery should distinguish the workflow worth testing from the foundations that must work from the start.',
    useCases: ['A first customer workflow with separate organizations, owners and staff permissions.', 'An operational SaaS concept that needs a narrow, testable release rather than a large feature catalog.', 'An existing prototype that needs reliable data boundaries and release ownership before wider use.'],
    scopeTitle: 'A small release with explicit foundations',
    scope: [
      { title: 'Product discovery', detail: 'Name the customer, the problem and the smallest complete workflow. Agree on the evidence needed to evaluate it and defer secondary dashboards or broad integrations unless essential.' },
      { title: 'Tenant and access boundaries', detail: 'Design organization ownership, role checks and data access in the API and database. Include tests for attempts to access another tenant’s records where multi-tenancy is required.' },
      { title: 'First-release operations', detail: 'Scope deployment, visibility into failures and support responsibilities. Billing, subscriptions, quotas and metering are explicit requirements when needed, not assumed features of every MVP.' },
    ],
    processTitle: 'Turn the hypothesis into acceptance criteria',
    process: [
      { title: 'Reduce the initial scope', detail: 'Map a customer journey and decide what to build, what can be manual and what can wait. Make assumptions and unresolved integration access visible.' },
      { title: 'Implement one reliable slice', detail: 'Connect the main interface, API and data model. Review permissions, tenant separation and failure recovery before expanding secondary features.' },
      { title: 'Release and learn', detail: 'Verify first-release criteria in the intended environment, document known limits and agree on how feedback becomes a prioritized next iteration.' },
    ],
    evidence: [
      { title: 'Zalio CRM module', href: '/projects/zalio-crm', status: 'Client product contribution · Private source', detail: 'My lead engineering contribution joins lead records, forms, conversations, retention and booking within a modular operations platform. It provides evidence of application and integration work, not a claim that this page’s entire proposed SaaS scope is already shipped.' },
      { title: 'Fintech lending modernization', href: '/projects/fintech-lending', status: 'Client platform modernization · Private source', detail: 'The record documents service standardization, partner data exchange, AWS Lambda integrations and staged release support. These are relevant operating concerns for evolving a product.' },
      { title: 'EasyAppy', href: '/projects/easyappy', status: 'Independent local-first macOS product · No public source or download supplied', detail: 'My independent job-tracking workspace uses local persistence and optional read-only Gmail capture. It shows a deliberately bounded product; it is not presented as a subscription SaaS or evidence of recurring revenue.' },
    ],
    boundaries: ['Client module contributions and independent products have different evidence limits. No customer count, revenue result, multi-tenant certification or subscription implementation is inferred from them.', 'A first-release scope is agreed after discovery. Integration access, billing and data migration can affect effort; no invented launch time or guaranteed commercial result is offered.'],
    faqs: [
      { question: 'What should an MVP defer?', answer: 'Often secondary reports, many integrations and elaborate customization can wait. The right answer depends on the customer workflow. Access control, data correctness and a way to recover from critical failures should not be deferred when the first release depends on them.' },
      { question: 'Do billing and subscriptions come with every MVP?', answer: 'No. We decide whether payments, recurring subscriptions, quotas and billing-provider integration are needed for the first release. Their rules, provider setup and failure handling become explicit acceptance criteria when included.' },
      { question: 'How do you define completion?', answer: 'By a named customer task, permitted roles, expected records and agreed failure cases in the release environment. Commercial learning follows use of the product; technical delivery alone does not establish demand or revenue.' },
    ],
    related: [{ slug: 'full-stack-development', reason: 'For engineering ownership across the product layers.' }, { slug: 'custom-crm-development', reason: 'When the first SaaS workflow centers on lead handling and team ownership.' }],
  },
  {
    slug: 'custom-crm-development',
    answer: 'I build CRM workflows around how a team receives enquiries, follows up and hands work over. The system can connect forms, conversations, ownership, alerts and scheduling without losing the operational context.',
    problem: 'When conversations and forms live in separate places, a team can lose the lead’s owner, duplicate a record or miss a response. A custom CRM workflow should make the next action and its history clear while preserving field and permission rules across integrations.',
    useCases: ['Bring form submissions and conversations into a reviewable lead inbox.', 'Define ownership, response-time alerts and handoff between staff.', 'Extend a CRM with booking, browser calling or a carefully mapped external integration.'],
    scopeTitle: 'The lead lifecycle before the feature list',
    scope: [
      { title: 'Inbox and ownership', detail: 'Model lead stages, owners, conversation context and response expectations. Define duplicate handling and what staff should see when a record is merged or reassigned.' },
      { title: 'Forms and connected actions', detail: 'Scope validated intake, replay-safe webhooks and agreed connections such as calling or calendars. Keep customer-facing communications subject to the appropriate review rules.' },
      { title: 'Migration and auditability', detail: 'Map source fields, identify the source of truth and trial imports on a sample. Plan reconciliation, history, access checks and rollback before moving important records.' },
    ],
    processTitle: 'Follow one lead through the entire handoff',
    process: [
      { title: 'Compare buy, extend and custom', detail: 'Review the current CRM and the process gap. Prefer configuration or a focused integration when it meets the need; define custom work only where it adds value.' },
      { title: 'Model and connect', detail: 'Agree on fields, ownership and permitted transitions. Implement a representative intake-to-follow-up flow and review it with the people using the system.' },
      { title: 'Reconcile and hand over', detail: 'Test imports, duplicate events, merges, alerts and permission changes. Document integration access, failure recovery and the owner of each operational queue.' },
    ],
    evidence: [
      { title: 'Zalio CRM', href: '/projects/zalio-crm', status: 'Lead engineer on CRM module · Private interface and source', detail: 'My documented contribution covers an SMS, WhatsApp and email inbox, response-time SLA alerts, real-time streams, lead deduplication and merge, replay-safe forms, retention workflows, Twilio browser calling and Google Calendar bookings. Portfolio imagery is the public product website, not a private CRM screenshot.' },
      { title: 'Fitness CRM and operations', href: '/projects/fitness-crm', status: 'Private client platform · Source private', detail: 'The record documents bidirectional CRM synchronization with Python workers, Celery, Redis and PostgreSQL. Retries, leases, recovery of abandoned runs and reconciliation protect member and financial-record handoffs.' },
    ],
    boundaries: ['A custom CRM is not always the right purchase. Existing tools, configuration and a smaller connector should be assessed before rebuilding records and workflows.', 'Migration requires approved access and a validated field map. Public product tours do not provide access to client records, and no private CRM screenshots are published here.'],
    faqs: [
      { question: 'Should I buy a CRM or build a custom one?', answer: 'Start with the process gap. If a maintained product can meet the need through configuration, that may be the better fit. Custom work becomes useful when ownership rules, integrations or operational workflows remain difficult to express reliably.' },
      { question: 'Can you migrate an existing lead database?', answer: 'Migration can be included after reviewing field definitions, duplicates, consent data and the source of truth. A sample import, reconciliation report and recovery plan should precede a production migration.' },
      { question: 'Can calls and appointments appear in the lead workflow?', answer: 'Yes, when the chosen providers and APIs support the required flow. My Zalio record documents Twilio browser calling and Google Calendar booking contributions. A new integration still needs its own permissions, field mapping and verification.' },
      { question: 'How do staff see what happened to a lead?', answer: 'We scope the history and audit information around ownership changes, intake, merges and external delivery. The interface should distinguish pending work, completed actions and failures that need a person.' },
    ],
    related: [{ slug: 'ai-voice-agents', reason: 'For consent-aware voice enquiry capture before the CRM handoff.' }, { slug: 'business-process-automation', reason: 'For imports, connectors and reliable delivery between existing systems.' }],
  },
  {
    slug: 'business-process-automation',
    answer: 'I map a repeatable process into triggers, validated data and a visible next step. Automation should make exceptions easier to handle, with retries, reconciliation and a person able to take over.',
    problem: 'A successful webhook request does not necessarily mean the next system received the right record once. Operational automation needs to account for duplicates, partial delivery and abandoned jobs, then make unresolved work visible to the person responsible for it.',
    useCases: ['Move a validated enquiry from a website into a CRM without duplicate records.', 'Import contacts with an explicit field map and a reconciliation step.', 'Synchronize operational records across APIs with retries and a visible exception queue.'],
    scopeTitle: 'A deterministic workflow with recoverable delivery',
    scope: [
      { title: 'Process and trigger map', detail: 'Identify the event, required data, destination and business owner. Decide which rules are sufficient before adding an AI step or another platform.' },
      { title: 'Webhook and job delivery', detail: 'Verify signed webhooks where supported, validate payloads and use idempotency to avoid repeated effects. Scope queues, bounded retries and durable status for work that must survive a restart.' },
      { title: 'Reconciliation and exceptions', detail: 'Compare destination records with the agreed source of truth. Show failed items, safe retry actions and the responsible operator without turning a log into a store of unnecessary personal data.' },
    ],
    processTitle: 'Verify the outcome beyond the trigger',
    process: [
      { title: 'Observe the manual process', detail: 'Walk through real steps with redacted examples and agree on success, exceptions, ownership and authorized system access.' },
      { title: 'Implement one handoff', detail: 'Connect a bounded event to its destination using n8n, a CRM connector or custom code as appropriate. Test duplicates, invalid payloads and destination downtime.' },
      { title: 'Exercise recovery', detail: 'Review failed delivery and reconciliation with the operator. Document retry limits, escalation, field mappings and checks needed when the business changes the process.' },
    ],
    evidence: [
      { title: 'Scale With Accounting', href: '/projects/scale-with-accounting', status: 'Client website · Public project link', detail: 'The documented Next.js/Node.js workflow connects to GoHighLevel CRM using Neon PostgreSQL and durable retries through Vercel Cron. Forms validate consent and use rate limits; student payment verification remains manual.' },
      { title: 'Fitness CRM synchronization', href: '/projects/fitness-crm', status: 'Private client integration · Source private', detail: 'My documented synchronization work uses Python, Celery, Redis and PostgreSQL with idempotency, bounded retries, leases, abandoned-run recovery and financial-record reconciliation.' },
      { title: 'Alex / Hasti', href: '/projects/alex-hasti', status: 'Public callback demo · Private runtime and integration', detail: 'The record documents n8n-connected voice operations and a durable enquiry outbox for CRM handoff. These are specific delivered contributions; they do not establish every offered platform as a deployed client workflow.' },
    ],
    boundaries: ['GoHighLevel imports, field mapping and connectors are documented capabilities; each new integration depends on its available API and permissions. Make and Zapier remain offered options without linked proof of deployed client workflows.', 'Automation needs an operational owner and a defined source of truth. Existing manual approvals stay explicit; ordinary process automation does not require AI interpretation.'],
    faqs: [
      { question: 'When are ordinary rules enough?', answer: 'Use deterministic rules when the trigger, required fields and destination are known. Routing an exact status or moving validated records often does not need a model. AI becomes a separate decision only if unstructured interpretation is useful.' },
      { question: 'What belongs in an exception queue?', answer: 'An item needs its failed step, current delivery status, a safe reference to the relevant record, the next permitted action and an owner. Retry history and reconciliation help distinguish a temporary failure from a data problem.' },
      { question: 'How do you prevent a retry from creating duplicates?', answer: 'Agree on a stable event or record key, make repeated delivery safe at the destination and verify the resulting records. Where a provider limits those controls, the workflow needs an explicit reconciliation or manual recovery step.' },
      { question: 'How are later process changes verified?', answer: 'Keep representative input examples and expected outcomes. Review changes to field maps, triggers and permissions against those examples, then exercise failed and duplicate deliveries before release.' },
    ],
    related: [{ slug: 'ai-automation', reason: 'When a step needs reviewed interpretation of documents or free text.' }, { slug: 'custom-crm-development', reason: 'When the receiving team needs new ownership, review or lead-management screens.' }],
  },
].map(service => ({ ...metadataBySlug.get(service.slug), ...service }))

export function findService(slug) {
  return services.find(service => service.slug === slug)
}
