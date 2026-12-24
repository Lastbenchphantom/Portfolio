import { Link } from 'react-router-dom';
import { profile } from '../data/content';

function Facts({ project, className = 'mt-4' }) {
  const facts = [
    ['Role', project.role],
    ['Year', project.year],
  ].filter(([, value]) => value);
  if (facts.length === 0) return null;
  return (
    <dl className={`flex flex-wrap gap-x-8 gap-y-2 text-sm ${className}`}>
      {facts.map(([label, value]) => (
        <div key={label}>
          <dt className="text-ink-3">{label}</dt>
          <dd className="font-medium text-ink">{value}</dd>
        </div>
      ))}
    </dl>
  );
}

function Actions({ project, className = 'mt-6' }) {
  return (
    <div className={`flex flex-wrap items-center gap-3 ${className}`}>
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
      <Link
        to={`/projects/${project.slug}`}
        aria-label={`Details: ${project.title}`}
        className="link inline-flex min-h-11 items-center px-1 font-medium"
      >
        Details
      </Link>
    </div>
  );
}

export default function ProjectCard({ project, compact = false, priority = false, as: Heading = 'h3' }) {
  const hasMedia = Boolean(project.image) && !compact;

  return (
    <article className="grid grid-cols-1 gap-8 border-t border-line py-10 lg:grid-cols-12 lg:gap-12 lg:py-12">
      {hasMedia && (
        <Link
          to={`/projects/${project.slug}`}
          tabIndex={-1}
          aria-hidden="true"
          className="block overflow-hidden rounded-xl border border-line bg-surface lg:col-span-7"
        >
          <img
            src={project.image}
            alt=""
            width={1600}
            height={1000}
            loading={priority ? 'eager' : 'lazy'}
            fetchPriority={priority ? 'high' : 'auto'}
            decoding="async"
            className="aspect-[16/10] w-full object-cover object-top"
          />
        </Link>
      )}
      <div className={hasMedia ? 'lg:col-span-5' : 'lg:col-span-7'}>
        <p className="mb-2 text-sm font-medium text-ink-3">{project.category}</p>
        <Heading className="text-h3">
          <Link to={`/projects/${project.slug}`} className="-my-2 inline-block py-2 hover:underline">
            {project.title}
          </Link>
        </Heading>
        <p className="mt-3 text-ink-2">{project.blurb}</p>
        {project.stack?.length > 0 && (
          <ul className="mt-4 flex flex-wrap gap-2" aria-label="Technologies used">
            {project.stack.map((item) => (
              <li key={item} className="chip">{item}</li>
            ))}
          </ul>
        )}
        {hasMedia && (
          <>
            <Facts project={project} />
            <Actions project={project} />
          </>
        )}
      </div>
      {!hasMedia && (
        <div className="lg:col-span-5 lg:pt-7">
          <Facts project={project} className="lg:mt-0" />
          <Actions project={project} className="mt-5" />
        </div>
      )}
    </article>
  );
}
