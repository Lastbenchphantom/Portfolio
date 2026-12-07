import { useState } from 'react';
import { profile } from '../data/content';
import SocialLinks from '../components/SocialLinks';
import Seo from '../components/Seo';

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [status, setStatus] = useState('idle');

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (status === 'error') setStatus('idle');
  };

  const onSubmit = (event) => {
    event.preventDefault();
    if (!form.name.trim() || !form.email.trim() || !form.message.trim()) {
      setStatus('error');
      return;
    }

    const subject = encodeURIComponent(`Portfolio message from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n— ${form.name.trim()}\n${form.email.trim()}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setStatus('sent');
  };

  return (
    <main className="page-enter mx-auto min-h-screen max-w-6xl px-6 py-12">
      <Seo
        title="Contact"
        description={`Contact ${profile.name} about a website, a web application, or an AI-powered digital solution.`}
        path="/contact"
      />

      <header className="mb-14 max-w-3xl">
        <p className="mb-4 font-mono text-xs uppercase tracking-[0.2em] text-vintage-amber/80">
          Contact
        </p>
        <h1 className="mb-6 font-display text-4xl tracking-tight text-vintage-cream md:text-5xl">
          Let&apos;s talk about a project
        </h1>
        <p className="text-pretty text-lg leading-relaxed text-stone-400">
          If you need a website, a web application, or an AI-powered digital solution, send a
          message. I&apos;ll reply by email.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-12 lg:grid-cols-12 lg:gap-16">
        <form onSubmit={onSubmit} className="space-y-6 lg:col-span-7" noValidate>
          <div>
            <label htmlFor="name" className="mb-2 block font-mono text-xs uppercase tracking-widest text-zinc-500">
              Name
            </label>
            <input
              id="name"
              name="name"
              type="text"
              autoComplete="name"
              value={form.name}
              onChange={onChange}
              aria-invalid={status === 'error' && !form.name.trim()}
              className="w-full rounded-lg border border-vintage-border bg-transparent px-4 py-3 text-vintage-cream transition-colors placeholder:text-zinc-600 focus:border-vintage-amber/60 focus:outline-none"
              placeholder="Your name"
            />
          </div>
          <div>
            <label htmlFor="email" className="mb-2 block font-mono text-xs uppercase tracking-widest text-zinc-500">
              Email
            </label>
            <input
              id="email"
              name="email"
              type="email"
              autoComplete="email"
              value={form.email}
              onChange={onChange}
              aria-invalid={status === 'error' && !form.email.trim()}
              className="w-full rounded-lg border border-vintage-border bg-transparent px-4 py-3 text-vintage-cream transition-colors placeholder:text-zinc-600 focus:border-vintage-amber/60 focus:outline-none"
              placeholder="you@example.com"
            />
          </div>
          <div>
            <label htmlFor="message" className="mb-2 block font-mono text-xs uppercase tracking-widest text-zinc-500">
              Message
            </label>
            <textarea
              id="message"
              name="message"
              rows={6}
              value={form.message}
              onChange={onChange}
              aria-invalid={status === 'error' && !form.message.trim()}
              className="min-h-40 w-full resize-y rounded-lg border border-vintage-border bg-transparent px-4 py-3 text-vintage-cream transition-colors placeholder:text-zinc-600 focus:border-vintage-amber/60 focus:outline-none"
              placeholder="What are you working on?"
            />
          </div>

          <div className="flex flex-wrap items-center gap-4">
            <button
              type="submit"
              className="inline-flex min-h-11 items-center rounded-lg bg-vintage-amber px-5 py-3 text-sm font-semibold text-stone-950 transition-colors hover:bg-amber-400"
            >
              Send message
            </button>
            <div aria-live="polite">
              {status === 'error' && <p className="text-sm text-rose-400">Please fill in all fields.</p>}
              {status === 'sent' && (
                <p className="text-sm text-emerald-400">Opening your email client…</p>
              )}
            </div>
          </div>
        </form>

        <aside className="space-y-6 lg:col-span-5">
          <div className="rounded-2xl border border-vintage-border p-6 md:p-8">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-vintage-amber/80">
              Reach me directly
            </h2>
            <a
              href={`mailto:${profile.email}`}
              className="mb-4 block break-all text-vintage-cream transition-colors hover:text-vintage-amber"
            >
              {profile.email}
            </a>
            <p className="mb-6 text-sm text-stone-500">{profile.location}</p>
            <SocialLinks labeled />
          </div>

          <div className="rounded-2xl border border-vintage-border p-6 md:p-8">
            <h2 className="mb-4 font-mono text-xs uppercase tracking-widest text-vintage-amber/80">
              Resume
            </h2>
            <p className="mb-5 text-sm leading-relaxed text-stone-400">
              A one-page résumé is available as a PDF.
            </p>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center rounded-lg border border-stone-700 px-5 py-2.5 text-sm font-medium text-vintage-cream transition-colors hover:border-vintage-amber/50 hover:text-vintage-amber"
            >
              Download resume
            </a>
          </div>
        </aside>
      </div>
    </main>
  );
}
