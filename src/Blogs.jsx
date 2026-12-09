import { useEffect } from 'react'
import { Arrow } from './components.jsx'
import { posts } from './blogData.js'

const dateFormat = new Intl.DateTimeFormat('en-US', { dateStyle: 'medium', timeZone: 'UTC' })

function PostMeta({ post }) {
  return (
    <p className="blog-meta">
      <span>{post.category}</span>
      <time dateTime={post.date}>{dateFormat.format(new Date(post.date))}</time>
    </p>
  )
}

function PostCover({ cover, sizes, loading }) {
  return (
    <img className="blog-cover" src={cover.src} srcSet={cover.srcSet} sizes={sizes} alt={cover.alt}
      width={cover.width} height={cover.height} loading={loading} decoding="async" />
  )
}

function PostLink({ post, showCover = false }) {
  return (
    <a className="blog-link" href={`/?post=${encodeURIComponent(post.slug)}`} aria-labelledby={`blog-${post.slug}`}>
      {showCover && post.cover && <PostCover cover={post.cover} sizes="(max-width: 700px) 90vw, 45vw" loading="lazy" />}
      <div className="blog-link-copy">
        <PostMeta post={post} />
        <h3 id={`blog-${post.slug}`}>{post.title}</h3>
        <p>{post.summary}</p>
      </div>
      <Arrow />
    </a>
  )
}

function PostList({ entries, className, label }) {
  return (
    <ul className={className} role="list" aria-label={label}>
      {entries.map((post) => <li key={post.slug}><PostLink post={post} /></li>)}
    </ul>
  )
}

export default function Blogs() {
  const [latest, ...morePosts] = posts
  const recentPosts = morePosts.slice(0, 3)
  const earlierPosts = morePosts.slice(3)

  return (
    <section id="blogs" className="section blogs" aria-labelledby="blogs-title">
      <div className="wrap">
        <div className="section-heading">
          <div>
            <h2 id="blogs-title" tabIndex={-1}>Blogs</h2>
            <p>Workshop recaps, campus updates, and stories from our student community.</p>
          </div>
        </div>
        {latest ? (
          <div className="blog-index">
            <article className="blog-feature"><PostLink post={latest} showCover /></article>
            {recentPosts.length > 0 && <PostList entries={recentPosts} className="blog-list" label="Recent posts" />}
            {earlierPosts.length > 0 && <PostList entries={earlierPosts} className="blog-list blog-earlier" label="Earlier posts" />}
          </div>
        ) : <p>Check back for our first post.</p>}
      </div>
    </section>
  )
}

export function BlogPost({ slug, animate }) {
  const post = posts.find((entry) => entry.slug === slug)
  const title = post?.title ?? 'Post not found'

  useEffect(() => {
    document.title = `${title} | Adobe Student Ambassadors`
  }, [title])

  return (
    <div className="blog-page">
      <article className={`wrap blog-reading${animate ? ' blog-reading--enter' : ''}`} aria-labelledby="post-title">
        <a className="text-link blog-back" href="/#blogs"><span aria-hidden="true">←</span> Back to Blogs</a>
        <header className="blog-post-header">
          {post && <PostMeta post={post} />}
          <h1 id="post-title" tabIndex={-1}>{title}</h1>
          <p>{post?.summary ?? 'This post may have moved or been removed.'}</p>
        </header>
        {post?.cover && <PostCover cover={post.cover} sizes="(max-width: 920px) 90vw, 52rem" />}
        {post && (
          <div className="blog-body">
            {post.paragraphs.map((paragraph) => <p key={paragraph}>{paragraph}</p>)}
          </div>
        )}
      </article>
    </div>
  )
}
