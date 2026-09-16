import '../styles/globals.css'
import { SpeedInsights } from "@vercel/speed-insights/next"
import { Analytics } from "@vercel/analytics/react"
import { useEffect } from 'react'
import siteData from '../data/site.json'

// Console manifest easter egg
const CONSOLE_MANIFEST = `
%c
    ▲ ${siteData.console.name}
    ──────────────────────────────────────
    ${siteData.console.role}
    geospatial ml: sentinel-2 × icesat-2
    ──────────────────────────────────────
    currently: icespy kalman tracker
    contact: github.com/${siteData.owner.github}
    ──────────────────────────────────────
    // coordinates: ${siteData.console.coords}
    // swahili: ${siteData.console.greeting}
`

function MyApp({ Component, pageProps }) {
  useEffect(() => {
    if (typeof window !== 'undefined' && !window.__manifestShown) {
      window.__manifestShown = true
      console.log(
        CONSOLE_MANIFEST,
        'font-family: monospace; font-size: 12px; line-height: 1.6'
      )
    }
  }, [])

  return (
    <>
      <Component {...pageProps} />
      <Analytics />
      <SpeedInsights />
    </>
  )
}

export default MyApp
