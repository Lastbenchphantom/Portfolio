import { skills } from '../data/content';

export default function Skills({ heading = 'What I work with', id = 'skills' }) {
  return (
    <section aria-labelledby={id}>
      <h2 id={id} className="mb-8 text-h2">{heading}</h2>
      <div className="grid grid-cols-1 gap-x-8 gap-y-8 sm:grid-cols-2 lg:grid-cols-4">
        {skills.map((group) => (
          <div key={group.group} className="border-t-2 border-ink pt-4">
            <h3 className="mb-3 text-base font-semibold">{group.group}</h3>
            <ul className="space-y-1 text-ink-2">
              {group.items.map((item) => (
                <li key={item}>{item}</li>
              ))}
            </ul>
          </div>
        ))}
      </div>
    </section>
  );
}
