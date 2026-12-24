import { Link, useParams } from 'react-router-dom';
import { getProject, profile, projects } from '../data/content';
import Seo from '../components/Seo';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <main className="container-page py-20">
        <Seo title="Project not found" path={`/projects/${slug}`} />
        <h1 className="mb-4 text-h1">Project not found</h1>
        <p className="mb-8 text-ink-2">There is no project at this address. It may have been renamed or removed.</p>
        <Link to="/projects" className="btn btn-primary">Back to all projects</Link>
      </main>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];
  const facts = [
    ['Role', project.role],
    ['Year', project.year],
    ['Type', project.category],
  ].filter(([, value]) => value);

  return (
    <main className="container-page py-10 md:py-16">
      <Seo title={project.title} description={project.blurb} path={`/projects/${project.slug}`} />

      <Link to="/projects" className="link mb-8 inline-flex min-h-11 items-center font-medium">
        Back to all projects
      </Link>

      <header className="mb-10 max-w-3xl">
        <h1 className="mb-5 text-h1">{project.title}</h1>
        <p className="mb-8 text-lead text-ink-2">{project.blurb}</p>
        <div className="flex flex-wrap gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live site: ${project.title} (opens in a new tab)`}
              className="btn btn-primary"
            >
              Live site
            </a>
          )}
          <a
            href={project.repo || profile.github}
            target="_blank"
            rel="noopener noreferrer"
            aria-label={`${project.repo ? 'Source code' : 'GitHub profile'}: ${project.title} (opens in a new tab)`}
            className="btn btn-secondary"
          >
            {project.repo ? 'Source code' : 'GitHub profile'}
          </a>
        </div>
      </header>

      {project.image && (
        <figure className="mb-12 overflow-hidden rounded-xl border border-line bg-surface">
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1600}
            height={1000}
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </figure>
      )}

      <div className="mb-16 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-10 lg:col-span-7">
          <section aria-labelledby="overview-heading">
            <h2 id="overview-heading" className="mb-3 text-h3">Overview</h2>
            <p className="text-lead text-ink-2">{project.overview}</p>
          </section>
          {project.features?.length > 0 && (
            <section aria-labelledby="includes-heading">
              <h2 id="includes-heading" className="mb-3 text-h3">What it includes</h2>
              <ul className="list-disc space-y-2 pl-5 text-ink-2 marker:text-teal">
                {project.features.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
          )}
        </div>

        <aside className="lg:col-span-5" aria-label="Project facts">
          <dl className="space-y-5 border-t-2 border-ink pt-5">
            {facts.map(([label, value]) => (
              <div key={label}>
                <dt className="text-sm text-ink-3">{label}</dt>
                <dd className="font-medium">{value}</dd>
              </div>
            ))}
            {project.stack?.length > 0 && (
              <div>
                <dt className="mb-2 text-sm text-ink-3">Built with</dt>
                <dd>
                  <ul className="flex flex-wrap gap-2">
                    {project.stack.map((item) => (
                      <li key={item} className="chip">{item}</li>
                    ))}
                  </ul>
                </dd>
              </div>
            )}
          </dl>
        </aside>
      </div>

      <nav className="grid grid-cols-1 gap-4 border-t border-line pt-8 sm:grid-cols-2" aria-label="More projects">
        <Link to={`/projects/${prev.slug}`} className="group block py-2">
          <span className="text-sm text-ink-3">Previous project</span>
          <span className="mt-1 block font-display text-h3 group-hover:underline">{prev.title}</span>
        </Link>
        <Link to={`/projects/${next.slug}`} className="group block py-2 sm:text-right">
          <span className="text-sm text-ink-3">Next project</span>
          <span className="mt-1 block font-display text-h3 group-hover:underline">{next.title}</span>
        </Link>
      </nav>
    </main>
  );
}
