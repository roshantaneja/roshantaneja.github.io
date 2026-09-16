import Head from 'next/head';
import Link from 'next/link';
import Layout from '../components/Layout';
import PersonSchema from '../components/PersonSchema';
import siteData from '../data/site.json';

export default function About() {
  return (
    <>
      <Head>
        <title>About — Roshan Taneja</title>
        <meta
          name="description"
          content="Roshan Taneja — UC Berkeley EECS student, geospatial ML researcher, humanitarian engineer."
        />
        <link rel="icon" href="/favicon.ico" />
        <link rel="canonical" href={`${siteData.urls.site}/about`} />
        <PersonSchema />
      </Head>

      <Layout>
        <section id="about">
          <div className="sec-label"><span>About</span></div>
          <p>
            I&apos;m a second-year EECS student at UC Berkeley working on geospatial machine
            learning, using satellite data to answer questions about water. My research
            splits across two hemispheres: Sentinel-2 imagery over the Maasai regions of
            Northern Tanzania, where I helped deploy 500 rainwater harvesting units serving
            30,000 people, and ICESat-2 altimetry over the polar oceans, where I&apos;m
            building a Kalman-filter pipeline to track calved icebergs.
          </p>
          <p>
            The Tanzania work produced a NeurIPS 2024 paper (Machine Learning for Social
            Impact track) and a pending US patent for dwelling detection in satellite
            imagery. The iceberg tracker is in active development, you can explore it
            at <Link href="/icebergs">/icebergs</Link>.
          </p>
          <p>
            Outside of research, I write poetry and essays at <Link href="/blog">/blog</Link>.
            I lead the avionics subteam at Cal STAR, Berkeley&apos;s rocketry team — boards,
            firmware, and the hotfire DAQ pipeline, written up at <Link href="/star">/star</Link>.
          </p>
        </section>

        <section id="research">
          <div className="sec-label"><span>Research</span></div>
          <ul>
            <li><strong>NeurIPS 2024</strong> — Machine Learning for Social Impact, High School Track winner</li>
            <li><strong>US Patent Pending</strong> 63/703,232 — Dwelling Detection in Satellite Image Data Using a Model</li>
            <li><strong>ML4EO 2024</strong> — Presented at University of Exeter, UK</li>
            <li><strong>NHSJS</strong> — Two papers published (Oct 2024, Dec 2024)</li>
          </ul>
        </section>

        <section id="humanitarian">
          <div className="sec-label"><span>Humanitarian work</span></div>
          <p>
            Over the past five years I&apos;ve raised $300K and deployed 500 rainwater
            harvesting units in the Maasai community of Northern Tanzania, reducing daily
            water collection time from 9 hours to under 2 hours for 30,000 people. The
            NeurIPS satellite-ML work grew directly out of this — I needed to know where
            to put the next 100 units.
          </p>
        </section>

        <section id="interests">
          <div className="sec-label"><span>Interests</span></div>
          <ul>
            <li>Writing poetry and short fiction</li>
            <li>Competitive programming and algorithmic challenges</li>
            <li>Hardware prototyping — PCB design, embedded systems</li>
            <li>Improv comedy</li>
          </ul>
        </section>
      </Layout>
    </>
  );
}
