import { Link } from 'react-router-dom';
import { academics, profile } from '../data/content';
import Seo from '../components/Seo';

export default function Academics() {
  return (
    <main className="container-page py-12 md:py-20">
      <Seo title="Academics" description={academics.summary} path="/academics" />

      <header className="mb-14 max-w-2xl">
        <h1 className="mb-4 text-h1">Academics</h1>
        <p className="text-lead text-ink-2">{academics.summary}</p>
      </header>

      <section className="mb-16 border-t-2 border-ink pt-6" aria-labelledby="degree-heading">
        <h2 id="degree-heading" className="text-h2">{academics.degree}</h2>
        <p className="mt-2 text-lead">{academics.institution}</p>
        <p className="mt-1 text-ink-2">
          {academics.status}. {profile.location}.
        </p>
      </section>

      <section className="mb-16" aria-labelledby="focus-heading">
        <h2 id="focus-heading" className="mb-8 text-h2">Core subjects</h2>
        <div className="grid grid-cols-1 gap-x-12 gap-y-8 md:grid-cols-2">
          {academics.coursework.map((course) => (
            <article key={course.title}>
              <h3 className="mb-2 text-h3">{course.title}</h3>
              <p className="text-ink-2">{course.detail}</p>
            </article>
          ))}
        </div>
      </section>

      <section className="mb-16" aria-labelledby="beyond-heading">
        <h2 id="beyond-heading" className="mb-8 text-h2">Beyond the classroom</h2>
        <dl className="border-t border-line">
          {academics.milestones.map((item) => (
            <div key={item.title} className="grid grid-cols-1 gap-1 border-b border-line py-5 sm:grid-cols-[8rem_1fr] sm:gap-8">
              <dt className="font-medium text-ink-3">{item.label}</dt>
              <dd>
                <p className="font-semibold">{item.title}</p>
                <p className="mt-1 text-ink-2">{item.detail}</p>
              </dd>
            </div>
          ))}
        </dl>
      </section>

      <div className="flex flex-wrap gap-3">
        <Link to="/projects" className="btn btn-primary">See my work</Link>
        <a href={profile.github} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
          GitHub profile
        </a>
      </div>
    </main>
  );
}
