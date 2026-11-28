// Engineering write-ups. Every claim here comes from the documented project
// data elsewhere in this repo (case studies and the recorded call timeline);
// keep it that way when adding posts — no invented metrics or quotes.

export const blogPosts = [
  {
    slug: 'building-alex-ai-voice-agent',
    title: 'How I built Alex, an AI voice agent that answers real phone calls',
    description: 'The architecture behind Alex and the Hasti callback demo: Twilio SIP, LiveKit Agents and GPT-Live, a restart-safe call queue, consent-aware intake and a durable handoff to the CRM.',
    published: '2026-11-29',
    tags: ['AI voice', 'LiveKit', 'Twilio SIP', 'CRM integration'],
    relatedCaseStudy: '/projects/alex-hasti',
    blocks: [
      { type: 'p', text: 'Alex is the AI voice agent behind the callback demo on hasti.com.au. You leave your number, your phone rings, and you talk to an AI receptionist that can answer questions, collect your details and pass the enquiry on to the business. This post walks through how that works, from the first SIP message to the record that lands in the CRM.' },

      { type: 'h2', text: 'The problem' },
      { type: 'p', text: 'Businesses need a first response that can answer an enquiry, collect the caller’s details and hand the next step to their CRM, even when nobody on the team is free to pick up the phone. The enquiry then has to land in the same place as every other lead, or it gets forgotten.' },

      { type: 'h2', text: 'The stack' },
      { type: 'p', text: 'Alex runs on a self-hosted voice runtime that I built. These are the main pieces:' },
      { type: 'list', items: [
        'Twilio SIP trunk for real phone numbers and the public telephone network.',
        'LiveKit Agents as the real-time voice runtime that holds each call session.',
        'OpenAI GPT-Live for the conversation itself.',
        'Python for the agent and call operations, with n8n for workflow automation.',
      ] },
      { type: 'p', text: 'The voice path is simple to describe: Twilio SIP → LiveKit Agents → GPT-Live. The work is in everything around it.' },

      { type: 'h2', text: 'Anatomy of a real call' },
      { type: 'p', text: 'Here is the signalling timeline from a real outbound test call, with phone numbers, IP addresses and credentials removed.' },
      { type: 'callFlow' },
      { type: 'p', text: 'Two details matter here. First, Alex offers G.722 HD audio, but the phone network answered with PCMU (G.711), so the agent has to work well on ordinary narrowband phone audio, not just a clean browser microphone. Second, ten of the first fifteen seconds were ringing. As soon as media starts, Alex opens with a researched question instead of a long scripted greeting.' },

      { type: 'h2', text: 'Keeping calls reliable' },
      { type: 'p', text: 'A demo call is easy. A queue of calls that keeps going when things fail is the real job.' },
      { type: 'list', items: [
        'Restart-safe call queue: queued calls survive a process restart, and the queue can be paused and resumed without losing its place.',
        'Voicemail detection is deliberately conservative.',
        'Transfers and recordings are part of the call lifecycle, not bolted on afterwards.',
      ] },

      { type: 'h2', text: 'The public callback experience' },
      { type: 'p', text: 'Anyone on the internet can request a call from Hasti, which makes it a target for abuse. The callback flow is guarded before a single call is placed:' },
      { type: 'list', items: [
        'Callback requests are verified.',
        'Consent is captured before the enquiry is handed to the CRM.',
        'Per-IP rate limits stop the form being used to spam phone numbers.',
        'During the call, the page shows live call status and captions, and the visitor can hang up from the browser at any time.',
      ] },

      { type: 'h2', text: 'Handing the enquiry to the CRM' },
      { type: 'p', text: 'The call only matters if the business can act on it. Each enquiry goes into a durable outbox before it is sent on to the CRM, so a temporary CRM or network failure delays the handoff instead of losing the lead.' },
      { type: 'p', text: 'After the call, an operator sees a call summary that cites the transcript, so every claim in the summary can be checked against what the caller actually said. Follow-up emails go out with reply tracking. The Zalio CRM takes Alex’s voice enquiries alongside its SMS, WhatsApp, email and form leads.' },

      { type: 'h2', text: 'What I would tell another team' },
      { type: 'list', items: [
        'Design for restarts from day one. A voice queue that forgets its calls when a process dies is not production-ready.',
        'Keep evidence. Summaries that cite the transcript are far easier to trust and audit than free-form AI notes.',
        'When the AI talks to the public, put verification, consent and rate limits in place before the first real call.',
        'Hand off durably. An outbox between the voice system and the CRM turns outages into delays rather than lost leads.',
      ] },
      { type: 'p', text: 'You can try the callback yourself on hasti.com.au, read the full case study, or listen to the recorded demos in the Voice Studio on this site.' },
    ],
    links: [
      { label: 'Try the Hasti callback demo', href: 'https://hasti.com.au/', external: true },
      { label: 'Read the Alex / Hasti case study', href: '/projects/alex-hasti' },
      { label: 'Listen in the Voice Studio', href: '/#voice-demo' },
    ],
  },
]

const wordsIn = (post) => post.blocks.flatMap((block) => block.text ? [block.text] : block.items || []).join(' ').split(/\s+/).filter(Boolean).length

export const readingMinutes = (post) => Math.max(1, Math.round(wordsIn(post) / 220))

export const formatPostDate = (iso) => new Date(`${iso}T00:00:00Z`).toLocaleDateString('en-AU', { day: 'numeric', month: 'long', year: 'numeric', timeZone: 'UTC' })

export const findPost = (slug) => blogPosts.find((post) => post.slug === slug) || null
