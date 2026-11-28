import { ArrowLeft, ArrowRight } from 'lucide-react'
import { blogPosts, formatPostDate, readingMinutes } from '../data/blogPosts'
import './route-pages.css'
import './blog.css'

export default function BlogPage() {
  return (
    <div className="route-page blog-page">
      <header className="page-container route-page-heading">
        <a href="/" className="text-link"><ArrowLeft size={16} aria-hidden="true" /> Back to the portfolio</a>
        <p className="eyebrow">Engineering notes</p>
        <h1>How the systems<br />actually work.</h1>
        <p>Write-ups on the voice agents, CRMs and apps I build: the architecture, the trade-offs and what I learned shipping them.</p>
      </header>

      <div className="page-container blog-list">
        {blogPosts.map((post) => (
          <article key={post.slug} className="blog-card">
            <p className="blog-meta">
              <time dateTime={post.published}>{formatPostDate(post.published)}</time>
              <span aria-hidden="true"> · </span>
              {readingMinutes(post)} min read
            </p>
            <h2><a href={`/blog/${post.slug}`}>{post.title}</a></h2>
            <p>{post.description}</p>
            <ul className="blog-tags" aria-label="Topics">
              {post.tags.map((tag) => <li key={tag}>{tag}</li>)}
            </ul>
            <a className="text-link blog-read" href={`/blog/${post.slug}`} aria-label={`Read: ${post.title}`}>
              Read the post <ArrowRight size={16} aria-hidden="true" />
            </a>
          </article>
        ))}
      </div>
    </div>
  )
}
