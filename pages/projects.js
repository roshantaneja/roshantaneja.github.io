import Head from 'next/head';
import Layout from '../components/Layout';
import siteData from '../data/site.json';
import projectsData from '../data/projects.json';

export async function getStaticProps() {
  return { props: { projects: projectsData } };
}

export default function Projects({ projects }) {
  return (
    <>
      <Head>
        <title>Projects — {siteData.owner.name}</title>
        <meta
          name="description"
          content={`Open source projects by ${siteData.owner.name} — geospatial ML, agents, hardware, and web.`}
        />
        <link rel="icon" href="/favicon.ico" />
      </Head>

      <Layout>
        <section id="projects">
          <div className="sec-label"><span>Projects</span> <small>built, contributed to, or actively building</small></div>
          <div className="table-scroll">
            <table>
              <thead>
                <tr>
                  <th>Name</th>
                  <th>Stack</th>
                  <th>One line</th>
                  <th>Role</th>
                </tr>
              </thead>
              <tbody>
                {projects.map((project) => (
                  <tr key={project.slug}>
                    <td>
                      {project.github ? (
                        <a href={`https://github.com/${project.github}`}>{project.name}</a>
                      ) : project.href ? (
                        <a href={project.href}>{project.name}</a>
                      ) : (
                        project.name
                      )}
                    </td>
                    <td>{project.stack.join(', ')}</td>
                    <td>{project.pitch}</td>
                    <td>{project.role}</td>
                  </tr>
                ))}
              </tbody>
            </table>
          </div>
        </section>
      </Layout>
    </>
  );
}
