import Head from 'next/head';
import Layout from '../components/Layout';
import tanzaniaTimelineEvents from '../data/tanzania/timelineEvents';
import impact from '../data/impact.json';
import siteData from '../data/site.json';

// Where the interactive unit map will live. The map code was removed from
// this repo — map.roshan.codes is a separate/future project. This page is
// the narrative timeline only.
const MAP_URL = 'https://map.roshan.codes';

const NUMBER_FORMATS = {
  int: (n) => n.toLocaleString('en-US'),
  'usd-compact': (n) => `$${Math.round(n / 1000)}K`,
};

export default function Tanzania() {
  const firstYear = 2020;
  const lastYear = 2024;

  return (
    <>
      <Head>
        <title>Rainwater for the Maasai — {siteData.owner.name}</title>
        <meta
          name="description"
          content="A four-year timeline of deploying rainwater harvesting units with the Maasai community of Northern Tanzania."
        />
        <link rel="canonical" href={`${siteData.urls.site}/tanzania`} />
        <link rel="icon" href={siteData.meta.favicon} />
      </Head>

      <Layout>
        {/* ---- masthead ---- */}
        <section id="masthead">
          <div className="sec-label">
            <span>Research / Tanzania</span>
            <small>Northern Tanzania &middot; {firstYear}&ndash;{lastYear}</small>
          </div>
          <h1>Rainwater for the Maasai</h1>
          <p style={{ marginTop: '0.75rem' }}>
            What began as a round of phone calls in {firstYear} became {impact.units}{' '}
            rainwater harvesting units across the Maasai regions outside Arusha.
            Daily water collection fell from roughly nine hours to under two. This
            is how it happened, entry by entry.
          </p>
          <div className="table-scroll" style={{ marginTop: '0.75rem' }}>
            <table>
              <tbody>
                {impact.counters.map(({ key, label, format }) => (
                  <tr key={key}>
                    <th scope="row">{label}</th>
                    <td>{(NUMBER_FORMATS[format] ?? NUMBER_FORMATS.int)(impact[key])}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>

        {/* ---- the timeline ---- */}
        <section id="timeline">
          <div className="sec-label"><span>Timeline</span> <small>oldest first</small></div>
          <dl>
            {tanzaniaTimelineEvents.map((event) => (
              <div key={`${event.date}-${event.title}`}>
                <dt>{event.date} — {event.title}</dt>
                <dd>{event.description}</dd>
              </div>
            ))}
          </dl>
        </section>

        {/* ---- hand-off to the map ---- */}
        <section id="map">
          <div className="sec-label"><span>Where they landed</span></div>
          <p>
            Every deployed unit, plotted with the field photograph taken at its
            site — plus the Nanja Dam catchment rings used to pick the next
            hundred locations: <a href={MAP_URL}>map.roshan.codes →</a>
          </p>
        </section>
      </Layout>
    </>
  );
}
