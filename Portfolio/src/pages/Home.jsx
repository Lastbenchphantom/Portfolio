import { Link } from 'react-router-dom';
import profilePic from '../assets/profile.jpg';
import { profile, projects } from '../data/content';
import SocialLinks from '../components/SocialLinks';
import ProjectCard from '../components/ProjectCard';
import Skills from '../components/Skills';
import Seo from '../components/Seo';

export default function Home() {
  const featured = projects.filter((project) => project.featured);

  return (
    <main className="page-enter">
      <Seo
        path="/"
        description="MD Zakaria builds modern websites, responsive web applications, business websites, and AI-powered digital solutions."
      />

      <section className="mx-auto grid max-w-6xl grid-cols-1 items-center gap-12 px-6 py-14 md:py-20 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-vintage-amber">
            {profile.name}
          </p>
          <p className="mb-5 max-w-xl text-sm leading-relaxed text-stone-400 md:text-base">
            {profile.title}
          </p>
          <h1 className="mb-6 max-w-xl text-balance font-display text-4xl tracking-tight text-vintage-cream sm:text-5xl lg:text-[3.4rem] lg:leading-[1.08]">
            {profile.headline}
          </h1>
          <p className="mb-8 max-w-xl text-pretty text-base leading-relaxed text-stone-400 md:text-lg">
            {profile.intro}
          </p>
          <div className="mb-8 flex flex-wrap items-center gap-3">
            <Link
              to="/projects"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-vintage-amber px-5 py-3 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-400"
            >
              View Projects
            </Link>
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-lg border border-stone-700 px-5 py-3 text-sm font-medium text-vintage-cream transition-colors hover:border-vintage-amber/50 hover:text-vintage-amber"
            >
              Contact Me
            </Link>
          </div>
          <SocialLinks labeled />
        </div>

        <div className="lg:col-span-5">
          <figure className="mx-auto w-full max-w-md overflow-hidden rounded-2xl border border-vintage-border bg-vintage-card shadow-[0_24px_60px_-36px_rgba(0,0,0,0.85)]">
            <img
              src={profilePic}
              alt={profile.name}
              width={900}
              height={675}
              fetchPriority="high"
              decoding="async"
              className="aspect-[4/3] w-full object-cover object-[center_20%]"
            />
            <figcaption className="flex items-center justify-between gap-4 border-t border-vintage-border px-4 py-3">
              <span className="text-sm text-vintage-cream">{profile.name}</span>
              <span className="font-mono text-[10px] uppercase tracking-[0.16em] text-stone-500">
                {profile.location}
              </span>
            </figcaption>
          </figure>
        </div>
      </section>

      <section className="mx-auto max-w-6xl px-6 pb-16" aria-labelledby="home-work-heading">
        <div className="mb-8 flex flex-wrap items-end justify-between gap-4">
          <div>
            <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-vintage-amber/80">
              Selected work
            </p>
            <h2 id="home-work-heading" className="font-display text-3xl text-vintage-cream md:text-4xl">
              Featured projects
            </h2>
          </div>
          <Link to="/projects" className="text-sm text-stone-400 transition-colors hover:text-vintage-amber">
            View all projects
          </Link>
        </div>
        <div className="flex flex-col gap-5">
          {featured.map((project, index) => (
            <ProjectCard
              key={project.slug}
              project={project}
              layout={index === 0 ? 'feature' : 'row'}
              priority={index === 0}
              index={index}
            />
          ))}
        </div>
      </section>

      <section className="mx-auto grid max-w-6xl grid-cols-1 gap-10 px-6 pb-16 lg:grid-cols-12">
        <div className="lg:col-span-5">
          <p className="mb-3 font-mono text-xs uppercase tracking-[0.2em] text-vintage-amber/80">About</p>
          <h2 className="mb-4 font-display text-3xl text-vintage-cream">A practical approach to digital products</h2>
          <Link to="/about" className="text-sm text-vintage-amber transition-colors hover:text-amber-300">
            More about me
          </Link>
        </div>
        <div className="lg:col-span-7">
          <p className="text-pretty text-base leading-relaxed text-stone-400 md:text-lg">{profile.bio}</p>
        </div>
      </section>

      <div className="mx-auto max-w-6xl px-6 pb-16">
        <Skills />
      </div>

      <section className="mx-auto max-w-6xl px-6 pb-16" aria-labelledby="home-contact-heading">
        <div className="rounded-2xl border border-vintage-border bg-vintage-card/40 px-6 py-10 md:px-10">
          <h2 id="home-contact-heading" className="mb-3 font-display text-3xl text-vintage-cream md:text-4xl">
            Have a project in mind?
          </h2>
          <p className="mb-6 max-w-2xl text-stone-400">
            I work with people who need a website, a web application, or an AI-powered digital solution.
            Send a note and we can talk through the work.
          </p>
          <div className="flex flex-wrap items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex min-h-11 items-center justify-center rounded-lg bg-vintage-amber px-5 py-3 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-400"
            >
              Contact Me
            </Link>
            <SocialLinks />
          </div>
        </div>
      </section>
    </main>
  );
}
