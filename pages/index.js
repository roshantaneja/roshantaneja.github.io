import Head from 'next/head';
import Link from 'next/link';
import fs from 'fs';
import path from 'path';
import Layout from '../components/Layout';
import PersonSchema from '../components/PersonSchema';
import { getAllPosts } from '../lib/posts-index';
import siteData from '../data/site.json';
import footprints from '../data/research-footprints.json';
import impact from '../data/impact.json';

function isoDate(raw) {
  if (!raw) return '';
  const d = new Date(raw);
  return isNaN(d.getTime()) ? raw : d.toISOString().slice(0, 10);
}

export default function Home({ sprint, posts, featuredProjects, publications }) {
  return (
    <>
      <Head>
        <title>{siteData.meta.title}</title>
        <meta name="description" content={siteData.meta.description} />
        <link rel="icon" href={siteData.meta.favicon} />
        <link rel="canonical" href={siteData.urls.site} />
        <link
          rel="alternate"
          type="application/atom+xml"
          title={`${siteData.owner.name} — Blog`}
          href="/feed.xml"
        />
        <PersonSchema />
      </Head>

      <Layout>
        {/* ---- hero: flush left, never centered ---- */}
        <section id="hero">
          <h1 href={siteData.urls.resume}>Roshan<br />Taneja</h1>
          <p className="role">researcher / student — berkeley, ca</p>
          <ul className="fact-list">
            <li>deployed {impact.units} rainwater harvesting units with the Maasai of Northern Tanzania — {impact.people.toLocaleString('en-US')} people served</li>
            <li>neurIPS Presenter - ml4eo keynote - Harvard CGA</li>
            <li>forecasting iceberg drift in the Labrador Sea with Kalman filters</li>
            <li>redistricting at the UC Berkeley Statewide Database</li>
            <li><a href={siteData.urls.resume}>resume.pdf</a> — one page</li>
          </ul>
        </section>

        {/* ---- now ---- */}
        <section id="now">
          <div className="sec-label"><span>01 / Now</span></div>
          <dl>
            <dt>Current sprint</dt>
            <dd>{sprint || '—'}</dd>
            <dt>Location</dt>
            <dd>Berkeley, CA (UTC−7)</dd>
          </dl>
        </section>

        {/* ---- research ---- */}
        <section id="research">
          <div className="sec-label"><span>02 / Research</span></div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Site</th><th>What</th></tr>
              </thead>
              <tbody>
                {footprints.map((f) => (
                  <tr key={f.slug}>
                    <td><Link href={f.href}>{f.label}</Link></td>
                    <td>{f.bridgeTitle ? `${f.bridgeTitle} — ${f.bridgeSub}` : 'Statewide Database — California redistricting data infrastructure'}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---- projects ---- */}
        <section id="projects">
          <div className="sec-label"><span>03 / Projects</span> <small>featured — <Link href="/projects">all projects</Link></small></div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr><th>Name</th><th>One line</th></tr>
              </thead>
              <tbody>
                {featuredProjects.map((p) => (
                  <tr key={p.slug}>
                    <td>
                      {p.href
                        ? <Link href={p.href}>{p.name}</Link>
                        : p.github
                          ? <a href={`https://github.com/${p.github}`}>{p.name}</a>
                          : p.name}
                    </td>
                    <td>{p.pitch}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---- publications ---- */}
        <section id="publications">
          <div className="sec-label"><span>04 / Publications</span></div>
          {publications.map((pub, i) => (
            <div key={pub.title}>
              {i > 0 && <hr />}
              <h3>
                {pub.href
                  ? <a href={pub.href} target="_blank" rel="noopener noreferrer">{pub.title}</a>
                  : pub.title}
                {' '}<small className="dim">— {pub.award}</small>
              </h3>
              <ul>
                {pub.bullets.map((b) => <li key={b}>{b}</li>)}
              </ul>
            </div>
          ))}
        </section>

        {/* ---- writing ---- */}
        <section id="writing">
          <div className="sec-label"><span>05 / Writing</span> <small>newest first</small></div>
          <ul className="post-list">
            {posts.map((p) => (
              <li key={p.slug}>
                <time dateTime={isoDate(p.date)}>{isoDate(p.date)}</time>
                <Link href={`/blog/${p.slug}`}>{p.title || p.slug}</Link>
              </li>
            ))}
          </ul>
          <p style={{ marginTop: '0.75rem' }}><Link href="/blog">all posts →</Link></p>
        </section>

        {/* ---- contact ---- */}
        <section id="contact">
          <div className="sec-label"><span>06 / Contact</span></div>
          <ul>
            <li>github — <a href={`https://github.com/${siteData.owner.github}`}>github.com/{siteData.owner.github}</a></li>
            <li>linkedin — <a href={`https://www.linkedin.com/in/${siteData.owner.linkedin}/`}>linkedin.com/in/{siteData.owner.linkedin}</a></li>
            {/* eslint-disable-next-line @next/next/no-html-link-for-pages */}
            <li>feed — <a href="/feed.xml">feed.xml</a> (atom)</li>
          </ul>
        </section>
      </Layout>
    </>
  );
}

export async function getStaticProps() {
  let sprint = '';
  try {
    sprint = fs.readFileSync(path.join(process.cwd(), 'data', 'sprint.md'), 'utf8').trim();
  } catch {
    sprint = '';
  }

  const posts = getAllPosts()
    .slice(0, 5)
    .map(({ slug, title, date }) => ({ slug, title, date }));

  const featuredProjects = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'data', 'projects.json'), 'utf8')
  ).slice(0, 5);

  const allPublications = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'data', 'publications.json'), 'utf8')
  );
  const publications = allPublications.filter(
    (pub) => pub.title !== null && pub.bullets && pub.bullets.length > 0
  );

  return {
    props: { sprint, posts, featuredProjects, publications },
    revalidate: 300,
  };
}
