import { useState, useEffect } from 'react';
import Link from 'next/link';
import siteData from '../data/site.json';
import FOOTER_LINES from '../data/footerPoems.json';

const currentYear = new Date().getFullYear();

// Deterministic per page-load — same session sees the same line.
function pickLine() {
  const idx = Math.floor(Math.random() * FOOTER_LINES.length);
  return FOOTER_LINES[idx];
}

/**
 * Shared page chrome: skip link, nav header, main, footer.
 * Structure mirrors styles/brutalist.html — every visible line
 * is a border doing layout work.
 */
export default function Layout({ children }) {
  const [poem, setPoem] = useState(null);

  useEffect(() => {
    setPoem(pickLine());
  }, []);

  return (
    <>
      <a className="skip" href="#main">skip to content</a>

      <header className="site-header">
        <nav aria-label="site">
          <ul>
            <li><strong>{siteData.owner.name.toUpperCase()}</strong></li>
            {siteData.routes.map(({ label, href }) => (
              <li key={href}>
                {href.startsWith('/') && !href.includes('.pdf') ? (
                  <Link href={href}>{label.toLowerCase()}</Link>
                ) : (
                  <a href={href}>{label.toLowerCase()}</a>
                )}
              </li>
            ))}
          </ul>
        </nav>
      </header>

      <main id="main">{children}</main>

      <footer className="site-footer">
        {poem && (
          <p>
            &ldquo;{poem.line}&rdquo;{' '}
            <Link href={`/blog/${poem.slug}`} aria-label="Read this post">&mdash; r</Link>
          </p>
        )}
        <nav aria-label="footer links">
          <ul>
            {siteData.footerLinks.map(({ label, href, external }) => (
              <li key={label}>
                <a
                  href={href}
                  target={external ? '_blank' : undefined}
                  rel={external ? 'noopener noreferrer' : undefined}
                >
                  {label.toLowerCase()}
                </a>
              </li>
            ))}
          </ul>
        </nav>
        <p><small>&copy; {currentYear} {siteData.owner.name.toLowerCase()} &middot; the grid you can see is the grid that is actually there.</small></p>
      </footer>
    </>
  );
}
