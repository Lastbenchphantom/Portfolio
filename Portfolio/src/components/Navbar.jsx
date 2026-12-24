import { useEffect, useRef, useState } from 'react';
import { Link, NavLink, useLocation } from 'react-router-dom';
import { profile } from '../data/content';

const navLinks = [
  { name: 'Projects', path: '/projects' },
  { name: 'About', path: '/about' },
  { name: 'Academics', path: '/academics' },
];

const linkClass = ({ isActive }) =>
  `inline-flex min-h-11 items-center border-b-2 text-base font-medium transition-colors ${
    isActive
      ? 'border-teal text-ink'
      : 'border-transparent text-ink-2 hover:text-ink'
  }`;

export default function Navbar() {
  const location = useLocation();
  const [openPath, setOpenPath] = useState(null);
  const isOpen = openPath === location.pathname;
  const headerRef = useRef(null);
  const buttonRef = useRef(null);

  useEffect(() => {
    if (!isOpen) return undefined;
    const onKey = (event) => {
      if (event.key === 'Escape') {
        setOpenPath(null);
        buttonRef.current?.focus();
      }
    };
    const onPointer = (event) => {
      if (headerRef.current && !headerRef.current.contains(event.target)) setOpenPath(null);
    };
    window.addEventListener('keydown', onKey);
    document.addEventListener('pointerdown', onPointer);
    return () => {
      window.removeEventListener('keydown', onKey);
      document.removeEventListener('pointerdown', onPointer);
    };
  }, [isOpen]);

  return (
    <header ref={headerRef} className="sticky top-0 z-50 border-b border-line bg-paper/95 backdrop-blur-sm">
      <a
        href="#main"
        className="sr-only focus:not-sr-only focus:absolute focus:left-4 focus:top-3 focus:z-[60] focus:rounded-md focus:bg-ink focus:px-4 focus:py-2.5 focus:text-white"
      >
        Skip to content
      </a>
      <nav className="container-page flex h-16 items-center justify-between" aria-label="Primary">
        <Link to="/" className="inline-flex min-h-11 items-center font-display text-xl font-semibold tracking-tight text-ink">
          {profile.name}
        </Link>

        <div className="hidden items-center gap-8 md:flex">
          {navLinks.map((link) => (
            <NavLink key={link.path} to={link.path} className={linkClass}>
              {link.name}
            </NavLink>
          ))}
          <Link to="/contact" className="btn btn-primary">
            Contact
          </Link>
        </div>

        <button
          ref={buttonRef}
          type="button"
          onClick={() => setOpenPath(isOpen ? null : location.pathname)}
          className="-mr-2 inline-flex h-11 w-11 items-center justify-center rounded-md text-ink md:hidden"
          aria-label={isOpen ? 'Close menu' : 'Open menu'}
          aria-expanded={isOpen}
          aria-controls="mobile-nav"
        >
          <svg className="h-6 w-6" viewBox="0 0 24 24" fill="none" stroke="currentColor" strokeWidth="2" strokeLinecap="round" aria-hidden>
            {isOpen ? <path d="M6 6l12 12M18 6L6 18" /> : <path d="M4 7h16M4 12h16M4 17h16" />}
          </svg>
        </button>
      </nav>

      {isOpen && (
        <div id="mobile-nav" className="absolute inset-x-0 top-full border-b border-line bg-paper shadow-lg md:hidden">
          <div className="container-page flex flex-col py-3">
            {[{ name: 'Home', path: '/' }, ...navLinks].map((link) => (
              <NavLink
                key={link.path}
                to={link.path}
                end={link.path === '/'}
                onClick={() => setOpenPath(null)}
                className={({ isActive }) =>
                  `flex min-h-12 items-center border-b border-line text-lg font-medium ${
                    isActive ? 'text-teal' : 'text-ink'
                  }`
                }
              >
                {link.name}
              </NavLink>
            ))}
            <Link to="/contact" onClick={() => setOpenPath(null)} className="btn btn-primary my-4">
              Contact
            </Link>
          </div>
        </div>
      )}
    </header>
  );
}
