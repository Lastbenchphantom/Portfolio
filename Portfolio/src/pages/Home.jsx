import { Link } from 'react-router-dom';
import { profile, projects } from '../data/content';
import ProjectCard from '../components/ProjectCard';
import Skills from '../components/Skills';
import CopyEmail from '../components/CopyEmail';
import Photo from '../components/Photo';
import Seo from '../components/Seo';

export default function Home() {
  const featured = projects.filter((project) => project.featured);

  return (
    <main>
      <Seo
        path="/"
        description="MD Zakaria builds responsive websites and full-stack web applications with React, Node.js, and PostgreSQL."
      />

      <section className="container-page grid grid-cols-1 items-center gap-12 pb-16 pt-12 md:pb-24 md:pt-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="mb-6 inline-flex items-center gap-2 text-sm font-medium text-ink-2">
            <span className="h-2 w-2 rounded-full bg-ok" aria-hidden="true" />
            Available for freelance projects
          </p>
          <h1 className="mb-6 text-display">I build websites and the systems behind them.</h1>
          <p className="mb-8 max-w-xl text-lead text-ink-2">
            I&apos;m Zakaria, a full-stack developer in Chittagong. I&apos;ve built a stock system for my
            father&apos;s pharmacy, a Supabase-backed site for a real estate company, and a website for a
            madrasah.
          </p>
          <div className="flex flex-wrap items-center gap-3">
            <Link to="/projects" className="btn btn-primary">See my work</Link>
            <a href={`mailto:${profile.email}`} className="btn btn-secondary">Email me</a>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="link inline-flex min-h-11 items-center px-1 font-medium"
            >
              Résumé (PDF)
            </a>
          </div>
        </div>

        <div className="lg:col-span-5">
          <Photo priority className="mx-auto max-w-sm lg:max-w-none" />
        </div>
      </section>

      <section id="work" className="container-page pb-16 md:pb-24" aria-labelledby="work-heading">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <h2 id="work-heading" className="text-h2">Selected work</h2>
            <p className="mt-3 max-w-xl text-ink-2">
              Three websites for real organisations. Two were unpaid, and one is for my father&apos;s pharmacy.
            </p>
          </div>
          <Link to="/projects" className="link inline-flex min-h-11 items-center font-medium">
            All projects
          </Link>
        </div>
        <div className="border-b border-line">
          {featured.map((project, index) => (
            <ProjectCard key={project.slug} project={project} priority={index === 0} />
          ))}
        </div>
      </section>

      <div className="container-page pb-16 md:pb-24">
        <Skills />
      </div>

      <section className="on-dark bg-band text-band-text" aria-labelledby="home-contact-heading">
        <div className="container-page section">
          <h2 id="home-contact-heading" className="mb-4 max-w-2xl text-h1 text-band-text">
            Need a website or a web app?
          </h2>
          <p className="mb-6 max-w-xl text-lead text-band-muted">
            Tell me what you need and I&apos;ll reply by email.
          </p>
          <a
            href={`mailto:${profile.email}`}
            className="link mb-8 inline-block break-all py-2 font-display text-h2 font-semibold"
          >
            {profile.email}
          </a>
          <div className="flex flex-wrap items-center gap-3">
            <CopyEmail className="btn btn-light" />
            <Link to="/contact" className="btn btn-outline-light">Use the contact form</Link>
          </div>
        </div>
      </section>
    </main>
  );
}
