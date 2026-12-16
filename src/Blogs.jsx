import { useEffect } from 'react'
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

function PostEntry({ post, featured = false, showSummary = true }) {
  return (
    <article className={featured ? 'blog-entry blog-feature' : 'blog-entry'}>
      {featured && post.cover && <PostCover cover={post.cover} sizes="(max-width: 700px) 90vw, (max-width: 1440px) 51vw, 46rem" loading="lazy" />}
      <div className="blog-entry-copy">
        <PostMeta post={post} />
        <h3><a className="blog-link" id={`blog-${post.slug}`} href={`/?post=${encodeURIComponent(post.slug)}`}>{post.title}</a></h3>
        {showSummary && <p className="blog-summary">{post.summary}</p>}
      </div>
    </article>
  )
}

function PostList({ entries, label, earlier = false }) {
  return (
    <div className={earlier ? 'blog-group blog-earlier' : 'blog-group'}>
      <p className="blog-group-title">{label}</p>
      <ul className="blog-list" role="list" aria-label={label}>
        {entries.map((post) => <li key={post.slug}><PostEntry post={post} showSummary={!earlier} /></li>)}
      </ul>
    </div>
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
            <PostEntry post={latest} featured />
            {recentPosts.length > 0 && <PostList entries={recentPosts} label="Recent posts" />}
            {earlierPosts.length > 0 && <PostList entries={earlierPosts} label="Earlier posts" earlier />}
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
        <a className="text-link blog-back" href="/#blogs">Back to Blogs</a>
        <header className="blog-post-header">
          <h1 id="post-title" tabIndex={-1}>{title}</h1>
          <p>{post?.summary ?? 'This post may have moved or been removed.'}</p>
          {post && <PostMeta post={post} />}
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
