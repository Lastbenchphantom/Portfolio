import { skills } from '../data/content';

const marks = {
  React: 'Re',
  JavaScript: 'JS',
  HTML5: 'H5',
  CSS3: 'C3',
  'Tailwind CSS': 'Tw',
  Vite: 'Vi',
  'Next.js': 'Nx',
  'Node.js': 'No',
  'REST APIs': 'API',
  PostgreSQL: 'Pg',
  Supabase: 'Sb',
  Flutter: 'Fl',
  'AI Integrations': 'AI',
  'Context-Based AI': 'Ctx',
  n8n: 'n8',
  Git: 'Gt',
  GitHub: 'Gh',
  Vercel: 'Vc',
  Netlify: 'Nt',
  Linux: 'Lx',
};

function Mark({ name }) {
  const label = marks[name] || name.slice(0, 2);
  return (
    <span
      className="inline-flex h-6 min-w-6 items-center justify-center rounded-md bg-stone-900 px-1 font-mono text-[10px] tracking-wide text-vintage-amber"
      aria-hidden
    >
      {label}
    </span>
  );
}

export default function Skills({ heading = 'Skills', id = 'skills' }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-8 font-display text-3xl tracking-tight text-vintage-cream md:text-4xl">
        {heading}
      </h2>
      <div className="grid grid-cols-1 gap-4 md:grid-cols-2">
        {skills.map((group) => (
          <article
            key={group.group}
            className="rounded-2xl border border-vintage-border bg-vintage-card/40 p-6 md:p-7"
          >
            <h3 className="font-mono text-xs uppercase tracking-[0.16em] text-vintage-amber/90">
              {group.group}
            </h3>
            <ul className="mt-5 flex flex-wrap gap-2">
              {group.items.map((item) => (
                <li key={item}>
                  <span className="inline-flex items-center gap-2 rounded-full border border-vintage-border bg-stone-950/40 px-3 py-1.5 text-sm text-stone-200">
                    <Mark name={item} />
                    {item}
                  </span>
                </li>
              ))}
            </ul>
          </article>
        ))}
      </div>
    </section>
  );
}
