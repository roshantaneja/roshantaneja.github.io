import fs from 'fs'
import path from 'path'
import matter from 'gray-matter'
import Head from 'next/head'
import ReactMarkdown from 'react-markdown'
import rehypeHighlight from 'rehype-highlight'
import Link from 'next/link'
import Layout from '../../components/Layout'
import ViewCount from '../../components/blog/ViewCount'
import { readingTime } from '../../lib/reading-time'
import { getRelated } from '../../lib/related'
import { enrichPost, getAllPosts } from '../../lib/posts-index'
import siteData from '../../data/site.json'

const blogDirectory = path.join(process.cwd(), 'public', 'blog')

export const getStaticPaths = async () => {
  const posts = getAllPosts()
  return {
    paths: posts.map((p) => ({ params: { slug: p.slug } })),
    fallback: false,
  }
}

export const getStaticProps = async ({ params }) => {
  const filePath = path.join(blogDirectory, `${params.slug}.md`)
  if (!fs.existsSync(filePath)) return { notFound: true }

  const fileContent = fs.readFileSync(filePath, 'utf-8')
  const { data, content } = matter(fileContent)

  const currentRaw = {
    slug: params.slug,
    title: data.title ?? null,
    date: data.date ? String(data.date) : null,
    description: data.description ?? null,
    category: data.category ?? null,
    tags: Array.isArray(data.tags) ? data.tags : undefined,
    series: data.series ?? undefined,
    seriesLabel: data.seriesLabel ?? undefined,
  }
  const current = enrichPost(currentRaw)

  const allPosts = getAllPosts()
  const related = getRelated(params.slug, allPosts, 3)

  return {
    props: {
      slug: params.slug,
      title: current.title,
      date: current.date,
      description: current.description,
      category: current.category,
      tags: current.tags,
      series: current.series,
      readTime: readingTime(content),
      content,
      related: related.map(({ slug, title, date }) => ({ slug, title, date })),
    },
  }
}

function isoDate(raw) {
  if (!raw) return ''
  const d = new Date(raw)
  return isNaN(d.getTime()) ? raw : d.toISOString().slice(0, 10)
}

export default function BlogPost({
  slug,
  title,
  date,
  description,
  category,
  tags,
  series,
  readTime,
  content,
  related,
}) {
  return (
    <>
      <Head>
        <title>{`${title || slug} — ${siteData.owner.name}`}</title>
        {description && <meta name="description" content={description} />}
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <section id="post">
          <div className="sec-label">
            <span><Link href="/blog">← writing</Link></span>
            {category && <small>{category.toLowerCase()}</small>}
          </div>

          <h1>{title || slug}</h1>
          <p className="dim" style={{ marginTop: '0.75rem' }}>
            {date && <time dateTime={isoDate(date)}>{isoDate(date)}</time>}
            {' · '}{readTime}
            {' · '}<ViewCount slug={slug} />
          </p>
          {tags && tags.length > 0 && (
            <p className="dim">
              {tags.map((tag, i) => (
                <span key={tag}>
                  {i > 0 && ' '}
                  <Link href={`/tags/${tag}`}>#{tag}</Link>
                </span>
              ))}
              {series && <>{' · '}<Link href={`/series/${series}`}>series</Link></>}
            </p>
          )}

          <hr />

          <ReactMarkdown
            rehypePlugins={[rehypeHighlight]}
            components={{
              img({ src, alt }) {
                if (src && src.endsWith('.mp4')) {
                  return (
                    <video controls preload="metadata">
                      <source src={src} type="video/mp4" />
                      Your browser does not support the video tag.
                    </video>
                  )
                }
                // eslint-disable-next-line @next/next/no-img-element
                return <img src={src} alt={alt || ''} />
              },
            }}
          >
            {content}
          </ReactMarkdown>
        </section>

        {related && related.length > 0 && (
          <section id="related" aria-label="Related posts">
            <div className="sec-label"><span>Related</span></div>
            <ul className="post-list">
              {related.map((p) => (
                <li key={p.slug}>
                  <time dateTime={isoDate(p.date)}>{isoDate(p.date)}</time>
                  <Link href={`/blog/${p.slug}`}>{p.title || p.slug}</Link>
                </li>
              ))}
            </ul>
          </section>
        )}
      </Layout>
    </>
  )
}
