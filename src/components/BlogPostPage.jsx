import { ArrowLeft, ArrowUpRight } from 'lucide-react'
import { findPost, formatPostDate, readingMinutes } from '../data/blogPosts'
import { profile, voiceCallFlow } from '../data/portfolioData'
import { oneRideStory } from '../data/oneRideStory'
import './route-pages.css'
import './blog.css'

function CallFlow() {
  return (
    <figure className="blog-callflow">
      <ol>
        {voiceCallFlow.steps.map((step) => (
          <li key={`${step.t}-${step.label}`}>
            <span className="blog-callflow-time">{step.t}</span>
            <strong>{step.label}</strong>
            <span className="blog-callflow-route">{voiceCallFlow.parties[step.from]} → {voiceCallFlow.parties[step.to]}</span>
            <span>{step.detail}</span>
          </li>
        ))}
      </ol>
      <dl className="blog-callflow-stats">
        {voiceCallFlow.stats.map((stat) => (
          <div key={stat.label}><dt>{stat.label}</dt><dd>{stat.value}</dd></div>
        ))}
      </dl>
      <figcaption>{voiceCallFlow.note}</figcaption>
    </figure>
  )
}

function Screens() {
  return (
    <figure className="blog-screens">
      <div>
        {oneRideStory.walkthrough.map((screen) => (
          <div key={screen.id} className="blog-screen">
            <a href={screen.originalSrc || screen.src} target="_blank" rel="noopener noreferrer" aria-label={`Open full ${screen.label} screenshot`}><img src={screen.src} alt={screen.alt} width={screen.width} height={screen.height} loading="lazy" decoding="async" /></a>
            <strong>{screen.title}</strong>
            <span>{screen.detail}</span>
          </div>
        ))}
      </div>
      <figcaption>Official Google Play screenshots of Biyaheng Bali, showing customer and rider flows with demonstration data.</figcaption>
    </figure>
  )
}

const articleImageSizes = {
  '/projects/freelancepath/showcase.webp': [1440, 960],
  '/projects/zero-to-hero-dev/showcase.webp': [1440, 542],
  '/projects/idealink/showcase.webp': [1440, 586],
  '/projects/omji-billing/showcase.webp': [1440, 810],
  '/projects/zalio.webp': [1440, 900],
}

function Block({ block }) {
  if (block.type === 'h2') return <h2>{block.text}</h2>
  if (block.type === 'list') return <ul>{block.items.map((item) => <li key={item}>{item}</li>)}</ul>
  if (block.type === 'callFlow') return <CallFlow />
  if (block.type === 'screens') return <Screens />
  if (block.type === 'image') {
    const [width, height] = articleImageSizes[block.src] || []
    return <figure className="blog-figure"><img src={block.src} alt={block.alt} width={width} height={height} loading="lazy" decoding="async" /><figcaption>{block.caption}</figcaption></figure>
  }
  return <p>{block.text}</p>
}

export default function BlogPostPage({ slug }) {
  const post = findPost(slug)
  if (!post) {
    return (
      <section className="page-container route-not-found">
        <h1>Post not found.</h1>
        <p>It may have moved. Browse every post instead.</p>
        <a className="button button-primary" href="/blog">All posts</a>
      </section>
    )
  }

  return (
    <article className="route-page blog-post">
      <header className="page-container blog-post-header">
        <a href="/blog" className="text-link"><ArrowLeft size={16} aria-hidden="true" /> All posts</a>
        <p className="eyebrow">{post.tags.join(' · ')}</p>
        <h1>{post.title}</h1>
        <p className="blog-meta">
          By <a href="/charlie-james-abejo" rel="author">{profile.name}</a>
          <span aria-hidden="true"> · </span>
          <time dateTime={post.published}>{formatPostDate(post.published)}</time>
          <span aria-hidden="true"> · </span>
          {readingMinutes(post)} min read
        </p>
      </header>

      <div className="page-container blog-body">
        {post.blocks.map((block, index) => <Block key={index} block={block} />)}

        {post.links?.length > 0 && (
          <nav className="blog-links" aria-label="Related links">
            {post.links.map((link) => (
              <a key={link.href} className="button button-dark" href={link.href} {...(link.external ? { target: '_blank', rel: 'noreferrer' } : {})}>
                {link.label} {link.external && <ArrowUpRight size={16} aria-hidden="true" />}
              </a>
            ))}
          </nav>
        )}
      </div>
    </article>
  )
}
