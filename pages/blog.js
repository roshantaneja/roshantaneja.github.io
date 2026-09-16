import Head from 'next/head'
import Link from 'next/link'
import Layout from '../components/Layout'
import { getAllPosts } from '../lib/posts-index'

export const getStaticProps = async () => {
  const posts = getAllPosts().map(({ slug, title, date, category }) => ({
    slug,
    title,
    date,
    category,
  }))
  return { props: { posts } }
}

function isoDate(raw) {
  if (!raw) return ''
  const d = new Date(raw)
  return isNaN(d.getTime()) ? raw : d.toISOString().slice(0, 10)
}

export default function Blog({ posts }) {
  return (
    <>
      <Head>
        <title>Writing — Roshan Taneja</title>
        <meta
          name="description"
          content="Thoughts on tech, poetry, and everything in between."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <section id="writing">
          <div className="sec-label">
            <span>Writing</span>{' '}
            <small>
              newest first &middot;{' '}
              {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
              <a href="/feed.xml">feed.xml</a> (atom)
            </small>
          </div>
          <p>Thoughts on tech, poetry, and everything in between.</p>
          <ul className="post-list" style={{ marginTop: '0.75rem' }}>
            {posts.map((post) => (
              <li key={post.slug}>
                <time dateTime={isoDate(post.date)}>{isoDate(post.date)}</time>
                <span>
                  <Link href={`/blog/${post.slug}`}>{post.title || post.slug}</Link>
                  {post.category && <small className="dim"> — {post.category.toLowerCase()}</small>}
                </span>
              </li>
            ))}
          </ul>
        </section>
      </Layout>
    </>
  )
}
