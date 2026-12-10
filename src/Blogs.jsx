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

function PostEntry({ post, featured = false }) {
  return (
    <article className={featured ? 'blog-entry blog-feature' : 'blog-entry'}>
      {featured && post.cover && <PostCover cover={post.cover} sizes="(max-width: 700px) 90vw, 45vw" loading="lazy" />}
      <div>
        <h3><a className="blog-link" id={`blog-${post.slug}`} href={`/?post=${encodeURIComponent(post.slug)}`}>{post.title}</a></h3>
        <p>{post.summary}</p>
        <PostMeta post={post} />
      </div>
    </article>
  )
}

function PostList({ entries, className, label }) {
  return (
    <ul className={className} role="list" aria-label={label}>
      {entries.map((post) => <li key={post.slug}><PostEntry post={post} /></li>)}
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
            <PostEntry post={latest} featured />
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
