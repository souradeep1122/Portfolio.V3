import { Link } from 'react-router-dom';
import { ArrowRight, Mail, Menu } from 'lucide-react';
import { SITE_META } from '../data/portfolioData';
import SDLogo from './SDLogo';

export default function Header({ onOpenMenu }) {
  return (
    <header className="fixed top-0 inset-x-0 z-40 bg-[var(--token-x5qMuoOnZ)]/90 backdrop-blur-md border-b border-[var(--token-rb0fpAOnX)] text-[var(--token-KIEFOFHiy)]">
      <div className="editorial-container flex h-20 items-center justify-between gap-4">
        {/* Logo */}
        <Link
          to="/"
          className="group flex items-center text-[var(--token-KIEFOFHiy)] hover:text-white transition-colors"
          aria-label="Home"
        >
          <SDLogo className="h-10 w-10 transition-transform duration-300 group-hover:scale-105" />
        </Link>

        {/* Center Info (Desktop) */}
        <div className="hidden lg:flex items-center gap-8 font-mono-meta">
          <div className="flex items-center gap-2">
            {SITE_META.socials.map((soc, idx) => (
              <span key={soc.abbr} className="flex items-center gap-2">
                <a
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-white transition-colors"
                  aria-label={soc.name}
                >
                  {soc.abbr}
                </a>
                {idx < SITE_META.socials.length - 1 && (
                  <span className="opacity-40" aria-hidden="true">
                    /
                  </span>
                )}
              </span>
            ))}
          </div>

          <span className="h-3.5 w-px bg-[var(--token-rb0fpAOnX)]" aria-hidden="true" />

          <a
            href={`mailto:${SITE_META.email}`}
            className="inline-flex items-center gap-2 hover:text-white transition-colors lowercase tracking-normal font-sans text-xs"
          >
            <Mail className="h-3.5 w-3.5" aria-hidden="true" />
            <span>{SITE_META.email}</span>
          </a>
        </div>

        {/* Right Actions */}
        <div className="flex items-center gap-2.5 md:gap-3">
          <Link to="/contact" className="hidden sm:inline-flex items-center gap-1.5 group">
            <span className="flex h-9 w-9 items-center justify-center rounded-full border border-[var(--token-rb0fpAOnX)] text-[var(--token-KIEFOFHiy)] transition-transform duration-300 group-hover:translate-x-0.5">
              <ArrowRight className="h-3.5 w-3.5" />
            </span>
            <span className="rounded-full bg-[var(--token-KIEFOFHiy)] text-[var(--token-x5qMuoOnZ)] px-5 py-2.5 font-mono-meta font-semibold transition-colors duration-300 group-hover:bg-white">
              GET IN TOUCH
            </span>
          </Link>

          <button
            type="button"
            onClick={onOpenMenu}
            className="inline-flex items-center gap-2.5 rounded-full border border-[var(--token-rb0fpAOnX)] px-4 py-2.5 font-mono-meta text-[var(--token-KIEFOFHiy)] hover:bg-[var(--token-KIEFOFHiy)] hover:text-[var(--token-x5qMuoOnZ)] transition-colors duration-300 cursor-pointer"
            aria-label="Open navigation menu"
          >
            <span>Menu</span>
            <Menu className="h-3.5 w-3.5" aria-hidden="true" />
          </button>
        </div>
      </div>
    </header>
  );
}
