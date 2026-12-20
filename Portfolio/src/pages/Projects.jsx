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
    <main className="container-page py-12 md:py-20">
      <Seo
        title="Projects"
        description="Selected websites by MD Zakaria, including Urban American Development, Apollo Pharmacy, and JASKM, with live demos."
        path="/projects"
      />

      <header className="mb-10 max-w-2xl">
        <h1 className="mb-4 text-h1">Projects</h1>
        <p className="text-lead text-ink-2">
          Each project links to the live site and its source code on GitHub.
        </p>
      </header>

      <div className="mb-10 flex flex-wrap gap-2" role="group" aria-label="Filter projects by category">
        {categories.map((name) => {
          const selected = category === name;
          return (
            <button
              key={name}
              type="button"
              aria-pressed={selected}
              onClick={() => setCategory(name)}
              className={`inline-flex min-h-11 items-center rounded-full border-[1.5px] px-4 text-base font-medium transition-colors ${
                selected
                  ? 'border-ink bg-ink text-white'
                  : 'border-field text-ink hover:border-ink'
              }`}
            >
              {name}
            </button>
          );
        })}
      </div>

      <p className="sr-only" role="status">
        Showing {filtered.length} {filtered.length === 1 ? 'project' : 'projects'}
        {category === 'All Projects' ? '' : ` in ${category}`}.
      </p>

      {featured.length > 0 && (
        <section className="mb-16" aria-labelledby="featured-heading">
          <h2 id="featured-heading" className="mb-6 text-h2">Websites for real organisations</h2>
          <div className="border-b border-line">
            {featured.map((project, index) => (
              <ProjectCard key={project.slug} project={project} priority={index === 0} />
            ))}
          </div>
        </section>
      )}

      {rest.length > 0 && (
        <section aria-labelledby="project-list-heading">
          <h2 id="project-list-heading" className="mb-6 text-h2">
            {category === 'All Projects' ? 'Practice and side projects' : category}
          </h2>
          <div className="border-b border-line">
            {rest.map((project) => (
              <ProjectCard key={project.slug} project={project} compact />
            ))}
          </div>
        </section>
      )}

      {filtered.length === 0 && (
        <p className="text-ink-2">No projects in this category yet. Choose another category above.</p>
      )}
    </main>
  );
}
