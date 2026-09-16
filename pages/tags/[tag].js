import Head from 'next/head'
import Link from 'next/link'
import Layout from '../../components/Layout'
import { getAllPosts, getTagUniverse } from '../../lib/posts-index'

export const getStaticPaths = async () => {
  const tags = getTagUniverse()
  return {
    paths: tags.map((tag) => ({ params: { tag } })),
    fallback: false,
  }
}

export const getStaticProps = async ({ params }) => {
  const { tag } = params
  const posts = getAllPosts()
    .filter((p) => Array.isArray(p.tags) && p.tags.includes(tag))
    .map(({ slug, title, date }) => ({ slug, title, date }))

  return { props: { tag, posts } }
}

function isoDate(raw) {
  if (!raw) return ''
  const d = new Date(raw)
  return isNaN(d.getTime()) ? raw : d.toISOString().slice(0, 10)
}

export default function TagPage({ tag, posts }) {
  const label = tag.replace(/-/g, ' ')

  return (
    <>
      <Head>
        <title>{`#${label} — Roshan Taneja`}</title>
        <meta name="description" content={`Posts tagged ${label}.`} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <section id="tag">
          <div className="sec-label">
            <span><Link href="/blog">← writing</Link></span>
            <small>{posts.length} {posts.length === 1 ? 'post' : 'posts'}</small>
          </div>
          <h2>#{label}</h2>
          {posts.length === 0 && <p>No posts tagged &ldquo;{label}&rdquo; yet.</p>}
          <ul className="post-list" style={{ marginTop: '0.75rem' }}>
            {posts.map((post) => (
              <li key={post.slug}>
                <time dateTime={isoDate(post.date)}>{isoDate(post.date)}</time>
                <Link href={`/blog/${post.slug}`}>{post.title || post.slug}</Link>
              </li>
            ))}
          </ul>
        </section>
      </Layout>
    </>
  )
}
