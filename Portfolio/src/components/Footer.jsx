import { Link } from 'react-router-dom';
import { profile } from '../data/content';
import SocialLinks from './SocialLinks';

export default function Footer() {
  const year = new Date().getFullYear();

  return (
    <footer className="on-dark bg-band text-band-text">
      <div className="container-page py-12">
        <div className="flex flex-col gap-8 md:flex-row md:items-start md:justify-between">
          <div>
            <p className="font-display text-xl font-semibold">{profile.name}</p>
            <p className="mt-2 max-w-xs text-band-muted">
              Full-stack developer in {profile.location}.
            </p>
          </div>
          <nav aria-label="Footer" className="flex flex-wrap gap-x-8 gap-y-1">
            <Link to="/projects" className="inline-flex min-h-11 items-center hover:underline">Projects</Link>
            <Link to="/about" className="inline-flex min-h-11 items-center hover:underline">About</Link>
            <Link to="/contact" className="inline-flex min-h-11 items-center hover:underline">Contact</Link>
            <a
              href={profile.resume}
              target="_blank"
              rel="noopener noreferrer"
              className="inline-flex min-h-11 items-center hover:underline"
            >
              Résumé (PDF, opens in a new tab)
            </a>
          </nav>
        </div>
        <div className="mt-8 flex flex-col gap-4 border-t border-band-muted/25 pt-6 sm:flex-row sm:items-center sm:justify-between">
          <p className="text-sm text-band-muted">© {year} {profile.name}</p>
          <SocialLinks />
        </div>
      </div>
    </footer>
  );
}
