import { useEffect, useState } from 'react'
import { ChevronDown } from 'lucide-react'
const sections = [
  ['service-fit', 'Where this helps'], ['service-scope', 'Project scope'],
  ['service-evidence', 'Project evidence'], ['service-process', 'Working together'],
  ['service-boundaries', 'Before we start'], ['service-faq', 'Questions'], ['service-related', 'Related services'],
]
export default function ServiceSectionNav({ slug }) {
  const [active, setActive] = useState('service-fit')
  useEffect(() => {
    setActive('service-fit')
    if (typeof IntersectionObserver === 'undefined') return undefined
    const observer = new IntersectionObserver(entries => {
      for (const entry of entries) if (entry.isIntersecting) setActive(entry.target.id)
    }, { rootMargin: '-96px 0px -60% 0px', threshold: 0 })
    sections.forEach(([id]) => { const node = document.getElementById(id); if (node) observer.observe(node) })
    return () => observer.disconnect()
  }, [slug])
  const links = <nav aria-label="On this page">{sections.map(([id,label]) => <a key={id} href={`#${id}`} aria-current={active === id ? 'location' : undefined} onClick={() => setActive(id)}>{label}</a>)}</nav>
  return <aside className="service-page-outline">
    <div className="service-outline-desktop"><p>On this page</p>{links}</div>
    <details className="service-outline-mobile"><summary>On this page <ChevronDown size={16} aria-hidden="true" /></summary>{links}</details>
  </aside>
}
