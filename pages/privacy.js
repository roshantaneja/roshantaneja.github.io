import Head from 'next/head';
import Layout from '../components/Layout';
import siteData from '../data/site.json';

export default function Privacy() {
  return (
    <>
      <Head>
        <title>Privacy — Roshan Taneja</title>
        <meta
          name="description"
          content="Privacy policy for roshan.codes — what is collected and what is not."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <section id="privacy">
          <div className="sec-label"><span>Privacy</span></div>
          <p>
            This site uses <strong>Vercel Analytics</strong> and{' '}
            <strong>Vercel Speed Insights</strong>, which collect anonymized page
            views and Core Web Vitals. No cookies, no fingerprinting, no session replay.
          </p>
          <p>
            View counts on blog posts use IP address hashing (day-bucketed, truncated, not stored raw)
            to deduplicate within a 24-hour window.
          </p>
          <p>
            No third-party trackers. No Google Analytics. No Meta Pixel.
          </p>
          <p>
            You can opt out by sending <code>DNT: 1</code> in your browser. This site honors it.
          </p>
          <p>
            Source at{' '}
            <a href={siteData.urls.sourceRepo}>
              github.com/{siteData.owner.github}/{siteData.owner.github}.github.io
            </a>
            .
          </p>
        </section>
      </Layout>
    </>
  );
}
