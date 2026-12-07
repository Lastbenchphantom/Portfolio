import { Link } from 'react-router-dom';
import { profile } from '../data/content';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="mt-8 border-t border-vintage-border">
      <div className="mx-auto flex max-w-6xl flex-col gap-4 px-6 py-10 md:flex-row md:items-center md:justify-between">
        <div>
          <p className="text-sm text-stone-300">{profile.name}</p>
          <p className="mt-1 text-sm text-stone-500">
            © {year}. Frontend, full-stack, and AI-powered digital work.
          </p>
        </div>
        <div className="flex flex-wrap items-center gap-x-6 gap-y-3">
          <Link
            to="/contact"
            className="text-sm text-stone-400 hover:text-vintage-amber transition-colors"
          >
            Contact
          </Link>
          <a
            href={profile.resume}
            target="_blank"
            rel="noopener noreferrer"
            className="text-sm text-stone-400 hover:text-vintage-amber transition-colors"
          >
            Resume
          </a>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
