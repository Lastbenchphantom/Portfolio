import { Link, useParams } from 'react-router-dom';
import { getProject, profile, projects } from '../data/content';
import Seo from '../components/Seo';

export default function ProjectDetail() {
  const { slug } = useParams();
  const project = getProject(slug);

  if (!project) {
    return (
      <main className="page-enter mx-auto min-h-screen max-w-6xl px-6 py-12">
        <Seo title="Project not found" path={`/projects/${slug}`} />
        <h1 className="mb-4 font-display text-4xl text-vintage-cream">Project not found</h1>
        <p className="mb-8 text-stone-400">That project is not in this portfolio.</p>
        <Link to="/projects" className="text-vintage-amber transition-colors hover:text-amber-400">
          Back to projects
        </Link>
      </main>
    );
  }

  const index = projects.findIndex((item) => item.slug === project.slug);
  const prev = projects[(index - 1 + projects.length) % projects.length];
  const next = projects[(index + 1) % projects.length];

  return (
    <main className="page-enter mx-auto min-h-screen max-w-6xl px-6 py-12">
      <Seo title={project.title} description={project.blurb} path={`/projects/${project.slug}`} />

      <Link
        to="/projects"
        className="mb-10 inline-flex items-center text-sm text-stone-500 transition-colors hover:text-vintage-amber"
      >
        All projects
      </Link>

      <header className="mb-10 max-w-3xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-vintage-amber/80">
          {[project.category, project.year, project.role].filter(Boolean).join(' · ')}
        </p>
        <h1 className="mb-6 text-balance font-display text-4xl tracking-tight text-vintage-cream md:text-5xl">
          {project.title}
        </h1>
        <p className="mb-8 text-pretty text-lg leading-relaxed text-stone-400 md:text-xl">{project.blurb}</p>
        <div className="flex flex-wrap gap-3">
          {project.live && (
            <a
              href={project.live}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Live demo of ${project.title}`}
              className="inline-flex min-h-11 items-center gap-2 rounded-lg bg-vintage-amber px-5 py-3 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-400"
            >
              Live demo
              <span aria-hidden="true">↗</span>
            </a>
          )}
          {project.repo ? (
            <a
              href={project.repo}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`Source code for ${project.title}`}
              className="inline-flex min-h-11 items-center rounded-lg border border-stone-700 px-5 py-3 text-sm font-medium text-vintage-cream transition-colors hover:border-vintage-amber/50 hover:text-vintage-amber"
            >
              Source code
            </a>
          ) : (
            <a
              href={profile.github}
              target="_blank"
              rel="noopener noreferrer"
              aria-label={`${profile.name} on GitHub`}
              className="inline-flex min-h-11 items-center rounded-lg border border-stone-700 px-5 py-3 text-sm font-medium text-vintage-cream transition-colors hover:border-vintage-amber/50 hover:text-vintage-amber"
            >
              GitHub profile
            </a>
          )}
        </div>
      </header>

      <figure className="mb-14 overflow-hidden rounded-2xl border border-vintage-border bg-[#141210]">
        {project.image ? (
          <img
            src={project.image}
            alt={project.imageAlt}
            width={1600}
            height={1000}
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        ) : (
          <div className="flex aspect-[16/10] flex-col justify-end p-6 sm:p-10">
            <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-vintage-amber/80">
              {project.category}
            </p>
            <p className="mt-3 max-w-xl font-display text-3xl text-vintage-cream md:text-4xl">
              {project.title}
            </p>
          </div>
        )}
      </figure>

      <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="space-y-12 lg:col-span-7">
          <section>
            <h2 className="mb-4 font-display text-2xl text-vintage-cream">Overview</h2>
            <p className="text-pretty text-lg leading-relaxed text-stone-400">{project.overview}</p>
          </section>
          {project.stack?.length > 0 && (
            <section>
              <h2 className="mb-4 font-display text-2xl text-vintage-cream">Technologies</h2>
              <ul className="flex flex-wrap gap-2">
                {project.stack.map((item) => (
                  <li
                    key={item}
                    className="rounded-full border border-vintage-border px-3 py-1 font-mono text-xs tracking-wide text-stone-400"
                  >
                    {item}
                  </li>
                ))}
              </ul>
            </section>
          )}
        </div>

        {project.features?.length > 0 && (
          <aside className="lg:col-span-5">
            <div className="rounded-2xl border border-vintage-border bg-vintage-card/40 p-6 md:p-8 lg:sticky lg:top-24">
              <h2 className="mb-5 font-mono text-xs uppercase tracking-widest text-vintage-amber/80">
                Notes
              </h2>
              <ul className="space-y-4">
                {project.features.map((item) => (
                  <li key={item} className="leading-relaxed text-stone-300">
                    {item}
                  </li>
                ))}
              </ul>
            </div>
          </aside>
        )}
      </div>

      <nav className="grid grid-cols-1 gap-4 border-t border-vintage-border pt-10 sm:grid-cols-2" aria-label="More projects">
        <Link
          to={`/projects/${prev.slug}`}
          className="group rounded-2xl border border-vintage-border p-5 transition-colors hover:border-vintage-amber/40"
        >
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-zinc-500">Previous</p>
          <p className="font-display text-xl text-vintage-cream transition-colors group-hover:text-vintage-amber">
            {prev.title}
          </p>
        </Link>
        <Link
          to={`/projects/${next.slug}`}
          className="group rounded-2xl border border-vintage-border p-5 transition-colors hover:border-vintage-amber/40 sm:text-right"
        >
          <p className="mb-2 font-mono text-xs uppercase tracking-widest text-zinc-500">Next</p>
          <p className="font-display text-xl text-vintage-cream transition-colors group-hover:text-vintage-amber">
            {next.title}
          </p>
        </Link>
      </nav>
    </main>
  );
}
