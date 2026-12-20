import { useState } from 'react';
import { profile } from '../data/content';
import SocialLinks from '../components/SocialLinks';
import CopyEmail from '../components/CopyEmail';
import Seo from '../components/Seo';

const emailPattern = /^[^\s@]+@[^\s@]+\.[^\s@]+$/;

function validate(form) {
  const errors = {};
  if (!form.name.trim()) errors.name = 'Enter your name.';
  if (!form.email.trim()) errors.email = 'Enter your email address.';
  else if (!emailPattern.test(form.email.trim())) errors.email = 'Enter a valid email address, like name@example.com.';
  if (!form.message.trim()) errors.message = 'Write a short message about what you need.';
  return errors;
}

function Field({ id, label, error, children }) {
  return (
    <div>
      <label htmlFor={id} className="mb-2 block font-medium">
        {label}
      </label>
      {children}
      {error && (
        <p id={`${id}-error`} className="mt-2 text-sm font-medium text-danger">
          {error}
        </p>
      )}
    </div>
  );
}

export default function Contact() {
  const [form, setForm] = useState({ name: '', email: '', message: '' });
  const [errors, setErrors] = useState({});
  const [sent, setSent] = useState(false);

  const onChange = (event) => {
    const { name, value } = event.target;
    setForm((prev) => ({ ...prev, [name]: value }));
    if (errors[name]) setErrors((prev) => ({ ...prev, [name]: undefined }));
  };

  const onSubmit = (event) => {
    event.preventDefault();
    const found = validate(form);
    setErrors(found);
    const firstInvalid = ['name', 'email', 'message'].find((key) => found[key]);
    if (firstInvalid) {
      setSent(false);
      document.getElementById(firstInvalid)?.focus();
      return;
    }
    const subject = encodeURIComponent(`Portfolio message from ${form.name.trim()}`);
    const body = encodeURIComponent(
      `${form.message.trim()}\n\n${form.name.trim()}\n${form.email.trim()}`,
    );
    window.location.href = `mailto:${profile.email}?subject=${subject}&body=${body}`;
    setSent(true);
  };

  const fieldProps = (key) => ({
    id: key,
    name: key,
    value: form[key],
    onChange,
    className: 'field',
    'aria-invalid': errors[key] ? 'true' : 'false',
    'aria-describedby': errors[key] ? `${key}-error` : undefined,
    'aria-required': 'true',
  });

  return (
    <main className="container-page py-12 md:py-20">
      <Seo title="Contact" description={`Contact ${profile.name} about a website or a web application.`} path="/contact" />

      <header className="mb-12 max-w-2xl">
        <h1 className="mb-4 text-h1">Contact</h1>
        <p className="text-lead text-ink-2">
          Tell me about the website or web app you need. I reply by email.
        </p>
      </header>

      <div className="grid grid-cols-1 gap-14 lg:grid-cols-12 lg:gap-16">
        <div className="lg:col-span-7">
          <section className="mb-12" aria-labelledby="email-heading">
            <h2 id="email-heading" className="mb-3 text-h3">Email me directly</h2>
            <a href={`mailto:${profile.email}`} className="link mb-5 inline-block break-all py-2 font-display text-h2 font-semibold">
              {profile.email}
            </a>
            <div className="flex flex-wrap items-center gap-3 text-ink-2">
              <CopyEmail />
            </div>
          </section>

          <section aria-labelledby="form-heading">
            <h2 id="form-heading" className="mb-2 text-h3">Or use the form</h2>
            <p className="mb-6 text-ink-2">
              Sending opens your email app with the message filled in. If nothing opens, copy my address
              above and write from your own email.
            </p>
            <form onSubmit={onSubmit} className="space-y-6" noValidate>
              <Field id="name" label="Your name" error={errors.name}>
                <input type="text" autoComplete="name" {...fieldProps('name')} />
              </Field>
              <Field id="email" label="Your email address" error={errors.email}>
                <input type="email" autoComplete="email" inputMode="email" placeholder="name@example.com" {...fieldProps('email')} />
              </Field>
              <Field id="message" label="What do you need?" error={errors.message}>
                <textarea rows={6} placeholder="A short description of the site or app, and any deadline." {...fieldProps('message')} />
              </Field>
              <div className="flex flex-wrap items-center gap-4">
                <button type="submit" className="btn btn-primary">Open email with my message</button>
                <p role="status" className="text-sm font-medium text-ok">
                  {sent && 'Your email app should open now. If it did not, copy my address above.'}
                </p>
              </div>
            </form>
          </section>
        </div>

        <aside className="space-y-10 lg:col-span-5" aria-label="Other ways to reach me">
          <section aria-labelledby="where-heading" className="border-t-2 border-ink pt-4">
            <h2 id="where-heading" className="mb-3 text-base font-semibold">Where I am</h2>
            <p className="text-ink-2">{profile.location}</p>
          </section>
          <section aria-labelledby="elsewhere-heading" className="border-t-2 border-ink pt-4">
            <h2 id="elsewhere-heading" className="mb-3 text-base font-semibold">Elsewhere</h2>
            <SocialLinks labeled className="flex-col !items-start gap-1 text-ink-2" />
          </section>
          <section aria-labelledby="resume-heading" className="border-t-2 border-ink pt-4">
            <h2 id="resume-heading" className="mb-3 text-base font-semibold">Résumé</h2>
            <a href={profile.resume} target="_blank" rel="noopener noreferrer" className="btn btn-secondary">
              Download résumé (PDF)
            </a>
          </section>
        </aside>
      </div>
    </main>
  );
}
