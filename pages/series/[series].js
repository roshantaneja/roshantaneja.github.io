import Head from 'next/head'
import Link from 'next/link'
import Layout from '../../components/Layout'
import { getAllPosts, getSeriesUniverse } from '../../lib/posts-index'

export const getStaticPaths = async () => {
  const series = getSeriesUniverse()
  return {
    paths: series.map((s) => ({ params: { series: s.slug } })),
    fallback: false,
  }
}

export const getStaticProps = async ({ params }) => {
  const { series } = params
  // Series displayed in chronological (reading) order
  const posts = getAllPosts()
    .filter((p) => p.series === series)
    .sort((a, b) => new Date(a.date || 0) - new Date(b.date || 0))
    .map(({ slug, title, date }) => ({ slug, title, date }))

  const label = getSeriesUniverse().find((s) => s.slug === series)?.label ?? series

  return { props: { series, label, posts } }
}

function isoDate(raw) {
  if (!raw) return ''
  const d = new Date(raw)
  return isNaN(d.getTime()) ? raw : d.toISOString().slice(0, 10)
}

export default function SeriesPage({ label, posts }) {
  return (
    <>
      <Head>
        <title>{`${label} — Roshan Taneja`}</title>
        <meta name="description" content={`Posts in the ${label} series, in reading order.`} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <section id="series">
          <div className="sec-label">
            <span><Link href="/blog">← writing</Link></span>
            <small>{posts.length} {posts.length === 1 ? 'post' : 'posts'} — reading order</small>
          </div>
          <h2>{label}</h2>
          {posts.length === 0 && <p>No posts in this series yet.</p>}
          <ol style={{ marginTop: '0.75rem' }}>
            {posts.map((post) => (
              <li key={post.slug}>
                <Link href={`/blog/${post.slug}`}>{post.title || post.slug}</Link>
                {' '}<small className="dim"><time dateTime={isoDate(post.date)}>{isoDate(post.date)}</time></small>
              </li>
            ))}
          </ol>
        </section>
      </Layout>
    </>
  )
}
