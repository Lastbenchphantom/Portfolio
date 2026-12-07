import { Link } from 'react-router-dom';
import { profile } from '../data/content';

function Preview({ project, priority = false }) {
  if (project.image) {
    return (
      <img
        src={project.image}
        alt={project.imageAlt}
        width={1600}
        height={1000}
        loading={priority ? 'eager' : 'lazy'}
        decoding="async"
        fetchPriority={priority ? 'high' : 'auto'}
        className="h-full w-full object-cover object-top transition-transform duration-700 ease-out group-hover:scale-[1.04] motion-reduce:transition-none motion-reduce:group-hover:scale-100"
      />
    );
  }

  return (
    <div className="flex h-full min-h-full flex-col bg-[#141210] p-4 sm:p-5" aria-hidden>
      <div className="mb-3 flex items-center gap-1.5">
        <span className="h-2 w-2 rounded-full bg-[#5c534c]" />
        <span className="h-2 w-2 rounded-full bg-[#3f3834]" />
        <span className="h-2 w-2 rounded-full bg-[#3f3834]" />
        <span className="ml-2 truncate font-mono text-[10px] text-stone-500">{project.slug}</span>
      </div>
      <div className="flex flex-1 flex-col justify-end rounded-xl border border-stone-800 bg-[#1c1917] p-5 sm:p-6">
        <p className="font-mono text-[10px] uppercase tracking-[0.18em] text-vintage-amber/90">
          {project.category}
        </p>
        <p className="mt-3 max-w-md font-display text-2xl leading-tight text-vintage-cream sm:text-3xl">
          {project.title}
        </p>
      </div>
    </div>
  );
}

function Actions({ project }) {
  return (
    <div className="flex flex-wrap items-center gap-2.5">
      {project.live && (
        <a
          href={project.live}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`Live demo of ${project.title}`}
          className="inline-flex min-h-11 items-center justify-center gap-2 rounded-lg bg-vintage-amber px-4 py-2.5 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-400"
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
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-stone-700 px-4 py-2.5 text-sm font-medium text-vintage-cream transition-colors hover:border-vintage-amber/50 hover:text-vintage-amber"
        >
          Source code
        </a>
      ) : (
        <a
          href={profile.github}
          target="_blank"
          rel="noopener noreferrer"
          aria-label={`${profile.name} on GitHub`}
          className="inline-flex min-h-11 items-center justify-center rounded-lg border border-stone-700 px-4 py-2.5 text-sm font-medium text-vintage-cream transition-colors hover:border-vintage-amber/50 hover:text-vintage-amber"
        >
          GitHub profile
        </a>
      )}
      <Link
        to={`/projects/${project.slug}`}
        className="inline-flex min-h-11 items-center px-2 text-sm text-stone-400 transition-colors hover:text-vintage-amber"
      >
        Details
      </Link>
    </div>
  );
}

function Meta({ project, numbered }) {
  return (
    <>
      <div className="mb-3 flex flex-wrap items-center gap-x-3 gap-y-1">
        {numbered && (
          <p className="font-mono text-[11px] tracking-[0.16em] text-vintage-amber">{numbered}</p>
        )}
        <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-500">
          {project.category}
        </p>
        {project.year && (
          <p className="font-mono text-[10px] uppercase tracking-[0.16em] text-zinc-600">{project.year}</p>
        )}
      </div>
      <h3 className="font-display text-2xl tracking-tight text-vintage-cream transition-colors group-hover:text-vintage-amber md:text-[1.75rem]">
        <Link to={`/projects/${project.slug}`} className="rounded-sm">
          {project.title}
        </Link>
      </h3>
      <p className="mt-3 text-sm leading-relaxed text-stone-400 md:text-base">{project.blurb}</p>
      {project.stack?.length > 0 && (
        <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies">
          {project.stack.map((item) => (
            <li
              key={item}
              className="rounded-full border border-vintage-border px-2.5 py-1 font-mono text-[11px] tracking-wide text-stone-400"
            >
              {item}
            </li>
          ))}
        </ul>
      )}
    </>
  );
}

const shell =
  'group overflow-hidden rounded-2xl border border-vintage-border bg-vintage-card/40 transition duration-300 hover:-translate-y-1 hover:border-stone-600 hover:shadow-[0_24px_50px_-32px_rgba(0,0,0,0.9)] motion-reduce:transition-none motion-reduce:hover:translate-y-0';

export default function ProjectCard({ project, layout = 'card', priority = false, index = 0 }) {
  const numbered = String(index + 1).padStart(2, '0');

  if (layout === 'feature') {
    const reverse = index % 2 === 1;
    return (
      <article className={shell}>
        <div className="grid lg:grid-cols-12">
          <div
            className={`relative aspect-[16/10] overflow-hidden border-vintage-border lg:col-span-7 lg:aspect-auto lg:min-h-[22rem] ${
              reverse ? 'border-b lg:order-2 lg:border-b-0 lg:border-l' : 'border-b lg:border-b-0 lg:border-r'
            }`}
          >
            <div className="absolute inset-0">
              <Preview project={project} priority={priority} />
            </div>
          </div>
          <div
            className={`flex flex-col justify-center p-6 md:p-8 lg:col-span-5 lg:p-10 ${
              reverse ? 'lg:order-1' : ''
            }`}
          >
            <Meta project={project} numbered={numbered} />
            <div className="mt-6">
              <Actions project={project} />
            </div>
          </div>
        </div>
      </article>
    );
  }

  if (layout === 'row') {
    return (
      <article className={`${shell} flex flex-col sm:flex-row`}>
        <div className="relative aspect-[16/10] shrink-0 overflow-hidden border-b border-vintage-border sm:aspect-auto sm:w-72 sm:self-stretch sm:border-b-0 sm:border-r md:w-80">
          <div className="absolute inset-0">
            <Preview project={project} priority={priority} />
          </div>
        </div>
        <div className="flex min-w-0 flex-1 flex-col justify-center p-5 md:p-6">
          <Meta project={project} />
          <div className="mt-5">
            <Actions project={project} />
          </div>
        </div>
      </article>
    );
  }

  return (
    <article className={`${shell} flex h-full flex-col`}>
      <div className="relative aspect-[16/10] overflow-hidden border-b border-vintage-border">
        <div className="absolute inset-0">
          <Preview project={project} priority={priority} />
        </div>
      </div>
      <div className="flex flex-1 flex-col p-5 md:p-6">
        <Meta project={project} />
        <div className="mt-6">
          <Actions project={project} />
        </div>
      </div>
    </article>
  );
}
