/**
 * pages/icebergs.js
 *
 * ICESat-2 Iceberg Tracking Pipeline page.
 * Kalman filter drift forecasts rendered as plain tables — the numbers
 * are the content. Data is mock JSON read from public/data/icebergs/
 * at build time.
 */

import Head from 'next/head'
import Link from 'next/link'
import path from 'path'
import fs from 'fs'
import Layout from '../components/Layout'
import siteData from '../data/site.json'

export async function getStaticProps() {
  const dataDir = path.join(process.cwd(), 'public', 'data', 'icebergs')

  const summary = JSON.parse(
    fs.readFileSync(path.join(dataDir, 'summary.json'), 'utf8')
  )
  const tracks = JSON.parse(
    fs.readFileSync(path.join(dataDir, 'tracks.geojson'), 'utf8')
  )
  const forecasts = JSON.parse(
    fs.readFileSync(path.join(dataDir, 'forecasts.json'), 'utf8')
  )
  const pageConfig = JSON.parse(
    fs.readFileSync(path.join(process.cwd(), 'data', 'icebergs', 'page.json'), 'utf8')
  )

  return {
    props: { summary, tracks, forecasts, pageConfig },
  }
}

function fmtPos([lng, lat]) {
  return `${lat.toFixed(2)}, ${lng.toFixed(2)}`
}

export default function Icebergs({ summary, tracks, forecasts, pageConfig }) {
  const { hero } = pageConfig

  return (
    <>
      <Head>
        <title>{hero.pageTitle}</title>
        <meta name="description" content={hero.metaDescription} />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        {/* ---- masthead ---- */}
        <section id="masthead">
          <div className="sec-label">
            <span>Research / Icebergs</span>
            <small>{hero.eyebrow}</small>
          </div>
          <h1>{hero.title}</h1>
          <p style={{ marginTop: '0.75rem' }}>{hero.sub}</p>
          <div className="table-scroll" style={{ marginTop: '0.75rem' }}>
            <table>
              <tbody>
                <tr>
                  <th scope="row">{hero.statLabels.km2Tracked}</th>
                  <td>{summary.total_km2_tracked.toLocaleString('en-US')}</td>
                </tr>
                <tr>
                  <th scope="row">{hero.statLabels.activeTracks}</th>
                  <td>{summary.active_tracks}</td>
                </tr>
                <tr>
                  <th scope="row">{hero.statLabels.meanDrift}</th>
                  <td>{summary.mean_drift_speed_km_day}</td>
                </tr>
                <tr>
                  <th scope="row">{hero.statLabels.lastRefreshed}</th>
                  <td>{summary.last_refreshed}</td>
                </tr>
              </tbody>
            </table>
          </div>
        </section>

        {/* ---- active tracks ---- */}
        <section id="tracks">
          <div className="sec-label"><span>Active tracks</span> <small>ICESat-2 passes</small></div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Track</th>
                  <th>Area km²</th>
                  <th>Freeboard m</th>
                  <th>Confidence</th>
                  <th>Last position</th>
                </tr>
              </thead>
              <tbody>
                {tracks.features.map((f) => {
                  const coords = f.geometry.coordinates
                  return (
                    <tr key={f.properties.track_id}>
                      <td>{f.properties.track_id}</td>
                      <td>{f.properties.area_km2}</td>
                      <td>{f.properties.freeboard_m}</td>
                      <td>{f.properties.confidence}</td>
                      <td>{fmtPos(coords[coords.length - 1])}</td>
                    </tr>
                  )
                })}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---- drift forecasts ---- */}
        <section id="forecasts">
          <div className="sec-label"><span>Drift forecasts</span> <small>Kalman covariance, not promises</small></div>
          <p>
            Each row is a forecast horizon: the filter&apos;s mean position and the
            1σ error ellipse (major × minor axes, in km). The ellipse grows with
            the horizon — that growth is the honest part of the forecast.
          </p>
          <div className="table-scroll" style={{ marginTop: '0.75rem' }}>
            <table>
              <thead>
                <tr>
                  <th>Track</th>
                  <th>Horizon</th>
                  <th>Mean position</th>
                  <th>σ ellipse km</th>
                </tr>
              </thead>
              <tbody>
                {forecasts.flatMap((fc) =>
                  fc.horizon.map((h) => (
                    <tr key={`${fc.track_id}-${h.day}`}>
                      <td>{fc.track_id}</td>
                      <td>+{h.day}d</td>
                      <td>{fmtPos(h.mean)}</td>
                      <td>{h.sigma_major_km} × {h.sigma_minor_km}</td>
                    </tr>
                  ))
                )}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---- pipeline ---- */}
        <section id="pipeline">
          <div className="sec-label"><span>Pipeline</span></div>
          <ul>
            <li>source — <a href={`https://github.com/${siteData.owner.github}/icespy`}>github.com/{siteData.owner.github}/icespy</a></li>
            <li>data — mock beacon JSON until the real pipeline publishes releases</li>
            <li>sister site — <Link href="/tanzania">Rainwater for the Maasai</Link> (tropical scarcity to this page&apos;s polar excess)</li>
          </ul>
        </section>
      </Layout>
    </>
  )
}
