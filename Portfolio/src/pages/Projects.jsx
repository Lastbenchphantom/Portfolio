import { useMemo, useState } from 'react';
import { projectFilters, projects } from '../data/content';
import ProjectCard from '../components/ProjectCard';
import Seo from '../components/Seo';

export default function Projects() {
  const [category, setCategory] = useState('All Projects');

  const categories = useMemo(
    () =>
      projectFilters.filter(
        (name) => name === 'All Projects' || projects.some((project) => project.categories.includes(name)),
      ),
    [],
  );

  const filtered = projects.filter(
    (project) => category === 'All Projects' || project.categories.includes(category),
  );
  const featured = filtered.filter((project) => project.featured);
  const rest = filtered.filter((project) => !project.featured);

  return (
    <main className="page-enter mx-auto min-h-screen max-w-6xl px-6 py-12">
      <Seo
        title="Projects"
        description="Selected websites by MD Zakaria, including Urban American Development, Apollo Pharmacy, and JASKM, with live demos."
        path="/projects"
      />

      <header className="mb-10 max-w-3xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-vintage-amber/80">
          Selected work
        </p>
        <h1 className="mb-5 font-display text-4xl tracking-tight text-vintage-cream md:text-5xl">
          Projects
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-stone-400">
          A showcase of websites and development work. Featured pieces link straight to the live
          site. Source links point to a confirmed repository, or to the GitHub profile when a
          project repository is not listed here.
        </p>
      </header>

      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects">
        {categories.map((name) => {
          const selected = category === name;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={selected}
              onClick={() => setCategory(name)}
              className={`min-h-11 rounded-full border px-3.5 py-2 text-sm transition-colors ${
                selected
                  ? 'border-vintage-amber bg-vintage-amber text-stone-950'
                  : 'border-vintage-border text-stone-400 hover:border-stone-500 hover:text-vintage-cream'
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      <p className="sr-only" aria-live="polite">
        Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
        {category === 'All Projects' ? '' : ` in ${category}`}.
      </p>

      {featured.length > 0 && (
        <section className="mb-16" aria-labelledby="featured-heading">
          <div className="mb-6 flex items-baseline justify-between gap-4">
            <h2 id="featured-heading" className="font-display text-2xl text-vintage-cream">
              Featured
            </h2>
            <p className="font-mono text-xs text-zinc-500">{featured.length}</p>
          </div>
          <div className="flex flex-col gap-6">
            {featured.map((project, index) => (
              <ProjectCard
                key={project.slug}
                project={project}
                layout="feature"
                priority={index === 0}
                index={index}
              />
            ))}
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section aria-labelledby="project-list-heading">
          <h2 id="project-list-heading" className="mb-6 font-display text-2xl text-vintage-cream">
            {category === 'All Projects' ? 'More projects' : category}
          </h2>
          <div className="flex flex-col gap-4">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} layout="row" />
            ))}
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <p className="text-stone-400">No projects in this category yet.</p>
      )}
    </main>
  );
}
