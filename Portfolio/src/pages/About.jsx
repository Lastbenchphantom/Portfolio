import { Link } from 'react-router-dom';
import { academics, profile } from '../data/content';
import SocialLinks from '../components/SocialLinks';
import Skills from '../components/Skills';
import Photo from '../components/Photo';
import Seo from '../components/Seo';

export default function About() {
  return (
    <main className="container-page py-12 md:py-20">
      <Seo title="About" description={profile.bio} path="/about" />

      <div className="mb-20 grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <h1 className="mb-8 text-h1">About me</h1>
          <div className="max-w-xl space-y-5 text-lead text-ink-2">
            <p>
              I&apos;m Zakaria, a full-stack developer based in Chittagong. I build responsive websites and
              web applications, and the backends behind them: APIs, databases, and admin tools.
            </p>
            <p>
              Recent work includes a stock-management system for my father&apos;s pharmacy and a
              Supabase-backed website for a real estate company. I care about clean interfaces,
              responsive layouts, and code that is easy to maintain.
            </p>
          </div>

          <div className="mt-10 grid max-w-xl grid-cols-1 gap-8 sm:grid-cols-2">
            <section aria-labelledby="focus-heading">
              <h2 id="focus-heading" className="mb-3 border-t-2 border-ink pt-4 text-base font-semibold">
                What I focus on
              </h2>
              <ul className="space-y-2 text-ink-2">
                {profile.focus.map((item) => (
                  <li key={item}>{item}</li>
                ))}
              </ul>
            </section>
            <section aria-labelledby="details-heading">
              <h2 id="details-heading" className="mb-3 border-t-2 border-ink pt-4 text-base font-semibold">
                Details
              </h2>
              <dl className="space-y-3">
                <div>
                  <dt className="text-sm text-ink-3">Based in</dt>
                  <dd>{profile.location}</dd>
                </div>
                <div>
                  <dt className="text-sm text-ink-3">Studying</dt>
                  <dd>
                    {academics.degree}, {profile.university}
                  </dd>
                </div>
                <div>
                  <dt className="text-sm text-ink-3">Status</dt>
                  <dd>{academics.status}</dd>
                </div>
                <div>
                  <dt className="text-sm text-ink-3">Email</dt>
                  <dd>
                    <a href={`mailto:${profile.email}`} className="link inline-flex min-h-11 items-center break-all">{profile.email}</a>
                  </dd>
                </div>
              </dl>
            </section>
          </div>

          <div className="mt-8 flex flex-wrap gap-3">
            <Link to="/projects" className="btn btn-primary">See my work</Link>
            <Link to="/contact" className="btn btn-secondary">Contact me</Link>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="link inline-flex min-h-11 items-center px-1 font-medium">
              Résumé (PDF)
            </a>
          </div>
          <SocialLinks labeled className="mt-4 text-ink-2" />
        </div>

        <div className="lg:col-span-5">
          <Photo className="mx-auto max-w-sm lg:max-w-none" />
        </div>
      </div>

      <Skills />
    </main>
  );
}
