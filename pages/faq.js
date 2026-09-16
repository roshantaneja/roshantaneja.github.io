import Head from 'next/head';
import Layout from '../components/Layout';
import siteData from '../data/site.json';

const FAQ = [
  {
    q: "What's your research on?",
    a: "Geospatial ML for water. Tanzania (Sentinel-2 + dwelling detection) and the Labrador Sea (ICESat-2 + Kalman iceberg tracking). The Tanzania work won the NeurIPS 2024 Machine Learning for Social Impact high-school track and has a pending US patent (63/703,232).",
  },
  {
    q: "Are you available for research collaborations?",
    a: "Yes. Reach out via LinkedIn or GitHub — links in the footer.",
  },
  {
    q: "What's Cal STAR?",
    a: "Cal Space Technologies and Rocketry — Berkeley's high-power rocketry team. I lead the avionics subteam: ESP32-S3 board firmware, the UDP wire protocol, and the ground DAQ pipeline for liquid-engine hotfires. The club, the monorepo, and my part of it are at /star.",
  },
  {
    q: "What language do you mainly code in?",
    a: "Python for ML and data work. JavaScript/TypeScript for web. C/C++ for embedded (STAR avionics firmware). Some Java for competitive programming.",
  },
  {
    q: "What is map.roshan.codes?",
    a: "A shorthand alias for the Tanzania project. The interactive map of deployed rainwater harvesting units is moving there; /tanzania is now the project timeline.",
  },
  {
    q: "Can I read your papers?",
    a: "Yes. Links are in the Publications section on the home page and at nhsjs.com.",
  },
  {
    q: "What is icespy?",
    a: `ICESat-2 iceberg tracking pipeline. Source at github.com/${siteData.owner.github}/icespy. Forecast tables at /icebergs.`,
  },
  {
    q: "Do you do freelance or consulting?",
    a: "Not currently — focused on research and coursework at Berkeley.",
  },
  {
    q: "How is this website built?",
    a: `Next.js 14, deployed on Vercel. One brutalist stylesheet, system monospace, two colors. All source at github.com/${siteData.owner.github}/${siteData.owner.github}.github.io.`,
  },
  {
    q: "What's your background with water issues in Tanzania?",
    a: "Five years working with the Maasai community. 500 rainwater units deployed, $300K raised, 30,000 people served. Full timeline at /tanzania.",
  },
];

export default function Faq() {
  return (
    <>
      <Head>
        <title>FAQ — Roshan Taneja</title>
        <meta
          name="description"
          content="Frequently asked questions about Roshan Taneja's research, projects, and background."
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <section id="faq">
          <div className="sec-label"><span>FAQ</span> <small>questions I get asked often</small></div>
          {FAQ.map(({ q, a }) => (
            <details key={q}>
              <summary>{q}</summary>
              <p>{a}</p>
            </details>
          ))}
        </section>
      </Layout>
    </>
  );
}
