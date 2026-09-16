import Head from 'next/head';
import Link from 'next/link';
import { useState, useEffect } from 'react';
import Layout from '../components/Layout';

export default function NotFound() {
  const [currentPath, setCurrentPath] = useState('');

  useEffect(() => {
    setCurrentPath(window.location.pathname);
  }, []);

  const art = `
  ▲
 ▲▲▲
▲▲▲▲▲  ← you tried to land here: ${currentPath || '???'}
  |
  |    404 — empty pad
  |
~~~~~~~
  `.trim();

  return (
    <>
      <Head>
        <title>404 — Roshan Taneja</title>
        <meta name="description" content="Page not found." />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <section id="not-found">
          <div className="sec-label"><span>404 / Not found</span></div>
          <pre>{art}</pre>
          <p>That URL doesn&apos;t have a landing pad. Try <Link href="/">the index</Link>, <Link href="/projects">projects</Link>, or <Link href="/blog">the blog</Link>.</p>
        </section>
      </Layout>
    </>
  );
}
