import { useEffect, useState } from 'react'
import { ArrowUpRight } from 'lucide-react'
import './oneride-story.css'
import { useImageFailureRecovery } from '../lib/useImageFailureRecovery.js'

export default function OneRideStory({ story }) {
  const [ready, setReady] = useState(false)
  useEffect(() => { setReady(true) }, [])
  const [selected, setSelected] = useState(0)
  const [failed, setFailed] = useState([])
  const step = story.walkthrough[selected]
  const markImageFailed = () => setFailed(previous => previous.includes(step.id) ? previous : [...previous, step.id])
  const previewImageRef = useImageFailureRecovery(step.src, markImageFailed)
  const onScreenKeyDown = (event, index) => {
    if (!['ArrowRight', 'ArrowLeft', 'Home', 'End'].includes(event.key)) return
    event.preventDefault()
    const next = event.key === 'Home' ? 0 : event.key === 'End' ? story.walkthrough.length - 1 : (index + (event.key === 'ArrowRight' ? 1 : -1) + story.walkthrough.length) % story.walkthrough.length
    setSelected(next)
    document.getElementById(`biyaheng-step-${story.walkthrough[next].id}`)?.focus()
  }
  return <div className="oneride-story">
    <section className="oneride-introduction" aria-labelledby="oneride-story-title">
      <p className="case-study-section-index">The work at a glance</p>
      <h2 id="oneride-story-title">{story.headline}</h2>
      <p>{story.introduction}</p>
      <div className="oneride-contributions">
        {story.contributions.map((item, index) => <article key={item.title}>
          <span aria-hidden="true">0{index + 1}</span><h3>{item.title}</h3><p>{item.text}</p>
        </article>)}
      </div>
    </section>
    <section id="oneride-walkthrough" className="oneride-walkthrough" aria-labelledby="oneride-walkthrough-title">
      <div className="oneride-walkthrough-copy">
        <p className="case-study-section-index">Customer & rider workflows</p>
        <h2 id="oneride-walkthrough-title">From booking to rider operations.</h2>
        <p>Eight official Google Play screenshots show the published customer and rider experiences. Choose a screen to inspect the workflow.</p>
        <div className="oneride-step-list" role="group" aria-label="Biyaheng Bali walkthrough screens" aria-busy={!ready}>
          {story.walkthrough.map((item, index) => <button key={item.id} id={`biyaheng-step-${item.id}`} type="button" disabled={!ready} aria-controls="biyaheng-screen-panel" onKeyDown={event => onScreenKeyDown(event, index)} aria-pressed={index === selected} onClick={() => setSelected(index)}>
            <span>0{index + 1}</span><strong>{item.label}</strong><span aria-hidden="true">↗</span>
          </button>)}
        </div>
        <div className="oneride-step-description" aria-live="polite" aria-atomic="true">
          <h3>{step.title}</h3><p>{step.detail}</p><p className="oneride-observation">{step.observation}</p>
        </div>
      </div>
      <figure id="biyaheng-screen-panel" className="oneride-screen">
        {failed.includes(step.id) ? <div className="oneride-screen-failure" role="status">Screenshot preview unavailable. <a href={step.originalSrc || step.src} target="_blank" rel="noopener noreferrer">Open the original screenshot</a> or use the walkthrough notes and official source below.</div> : <a href={step.originalSrc || step.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full ${step.label} screenshot`}>
          <img ref={previewImageRef} src={step.src} alt={step.alt} width={step.width} height={step.height} loading="lazy" decoding="async" onError={markImageFailed} />
        </a>}
        <figcaption>{step.label} · Official Google Play screenshot</figcaption>
      </figure>
    </section>
    <section className="oneride-evidence" aria-labelledby="oneride-evidence-title">
      <p className="case-study-section-index">Delivery & public evidence</p>
      <h2 id="oneride-evidence-title">A shipped app, with sources you can open.</h2>
      <div className="oneride-evidence-grid">{story.evidence.map(item => <article key={item.title}>
        <h3>{item.title}</h3><p>{item.detail}</p><a href={item.href} target="_blank" rel="noopener noreferrer">{item.label}<ArrowUpRight size={16} aria-hidden="true" /></a>
      </article>)}</div>
      <p className="oneride-source-note">Public links checked {story.checkedAt}. {story.sourceNote || 'Official store imagery uses demonstration accounts and example values. Client source code is private.'}</p>
    </section>
  </div>
}
