import { Link } from 'react-router-dom';
import { profile } from '../data/content';
import SocialLinks from '../components/SocialLinks';
import Skills from '../components/Skills';
import Seo from '../components/Seo';

export default function About() {
  return (
    <main className="page-enter mx-auto min-h-screen max-w-6xl px-6 py-12">
      <Seo
        title="About"
        description={profile.bio}
        path="/about"
      />

      <header className="mb-16 max-w-3xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-vintage-amber/80">
          About
        </p>
        <h1 className="mb-6 font-display text-4xl tracking-tight text-vintage-cream md:text-5xl">
          {profile.name}
        </h1>
        <p className="text-sm text-stone-500 md:text-base">{profile.title}</p>
      </header>

      <section className="mb-20 grid grid-cols-1 gap-12 md:grid-cols-12">
        <div className="md:col-span-7">
          <h2 className="mb-4 font-display text-2xl text-vintage-cream">How I work</h2>
          <div className="space-y-4 text-base leading-relaxed text-stone-400 md:text-lg">
            <p>
              I&apos;m MD Zakaria, a developer focused on creating modern, responsive, and functional
              digital experiences. My work spans frontend development, full-stack web applications,
              business websites, and AI-powered solutions.
            </p>
            <p>
              I enjoy transforming ideas into practical digital products with modern technologies. I
              focus on clean interfaces, responsive layouts, maintainable code, and meaningful
              functionality.
            </p>
            <p>
              Beyond traditional web development, I&apos;m interested in AI integrations, context-aware
              AI solutions, and workflow automation.
            </p>
          </div>
        </div>

        <aside className="space-y-6 md:col-span-5">
          <div className="rounded-2xl border border-vintage-border p-6">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-vintage-amber/80">
              Focus
            </h2>
            <ul className="space-y-3">
              {profile.focus.map((item) => (
                <li key={item} className="border-b border-vintage-border/70 pb-3 text-stone-300 last:border-0 last:pb-0">
                  {item}
                </li>
              ))}
            </ul>
          </div>
          <div className="rounded-2xl border border-vintage-border p-6">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-[0.16em] text-vintage-amber/80">
              Details
            </h2>
            <dl className="space-y-4 text-sm">
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Based in</dt>
                <dd className="mt-1 text-vintage-cream">{profile.location}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Studying</dt>
                <dd className="mt-1 text-vintage-cream">{profile.university}</dd>
              </div>
              <div>
                <dt className="font-mono text-[10px] uppercase tracking-widest text-zinc-500">Email</dt>
                <dd className="mt-1">
                  <a
                    href={`mailto:${profile.email}`}
                    className="break-all text-vintage-amber hover:text-amber-300"
                  >
                    {profile.email}
                  </a>
                </dd>
              </div>
            </dl>
            <div className="mt-5">
              <SocialLinks labeled />
            </div>
          </div>
        </aside>
      </section>

      <div className="mb-16">
        <Skills />
      </div>

      <section className="flex flex-wrap gap-3 border-t border-vintage-border pt-10">
        <Link
          to="/projects"
          className="inline-flex min-h-11 items-center rounded-lg bg-vintage-amber px-5 py-3 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-400"
        >
          View Projects
        </Link>
        <Link
          to="/contact"
          className="inline-flex min-h-11 items-center rounded-lg border border-stone-700 px-5 py-3 text-sm font-medium text-vintage-cream transition-colors hover:border-stone-500"
        >
          Contact Me
        </Link>
        <a
          href={profile.resume}
          target="_blank"
          rel="noopener noreferrer"
          className="inline-flex min-h-11 items-center rounded-lg border border-stone-700 px-5 py-3 text-sm font-medium text-vintage-cream transition-colors hover:border-stone-500"
        >
          Resume
        </a>
      </section>
    </main>
  );
}
