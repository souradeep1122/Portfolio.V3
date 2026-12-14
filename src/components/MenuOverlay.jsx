import { useEffect, useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { AnimatePresence, motion, useReducedMotion } from 'framer-motion';
import { X, ArrowUpRight } from 'lucide-react';
import { PROJECTS, SITE_META } from '../data/portfolioData';
import { EASE_EDITORIAL } from './MotionPrimitives';
import { StatusBadge } from './EditorialUI';
import SDLogo from './SDLogo';

const MENU_LINKS = [
  { num: '01', label: 'Home', to: '/', preview: PROJECTS[0].image },
  { num: '02', label: 'About', to: '/about', preview: PROJECTS[2].image },
  { num: '03', label: 'Work', to: '/work', preview: PROJECTS[1].image },
  { num: '04', label: 'Services', to: '/services', preview: PROJECTS[3].image },
  { num: '05', label: 'Contact', to: '/contact', preview: PROJECTS[4].image },
];

export default function MenuOverlay({ isOpen, onClose }) {
  const { pathname } = useLocation();
  const prefersReduced = useReducedMotion();
  const [hoveredPreview, setHoveredPreview] = useState(MENU_LINKS[0].preview);

  useEffect(() => {
    onClose();
  }, [pathname]);

  useEffect(() => {
    if (!isOpen) return;
    const onKeyDown = (e) => {
      if (e.key === 'Escape') onClose();
    };
    document.body.style.overflow = 'hidden';
    window.addEventListener('keydown', onKeyDown);
    return () => {
      document.body.style.overflow = '';
      window.removeEventListener('keydown', onKeyDown);
    };
  }, [isOpen, onClose]);

  return (
    <AnimatePresence>
      {isOpen && (
        <motion.div
          role="dialog"
          aria-modal="true"
          aria-label="Full screen navigation"
          initial={
            prefersReduced
              ? { opacity: 0 }
              : { clipPath: 'inset(0 0 100% 0)' }
          }
          animate={
            prefersReduced
              ? { opacity: 1 }
              : { clipPath: 'inset(0 0 0% 0)' }
          }
          exit={
            prefersReduced
              ? { opacity: 0 }
              : { clipPath: 'inset(0 0 100% 0)' }
          }
          transition={{ duration: 0.55, ease: EASE_EDITORIAL }}
          className="fixed inset-0 z-50 flex flex-col justify-between bg-[var(--color-oxblood-deep)] text-[var(--color-cream)] overflow-y-auto"
        >
          {/* Top Bar */}
          <div className="editorial-container flex h-20 items-center justify-between border-b border-[var(--color-border-light)]">
            <div className="flex items-center gap-4">
              <SDLogo className="h-9 w-9 text-[var(--token-KIEFOFHiy)]" />
              <span className="hidden sm:inline-flex">
                <StatusBadge label="Available for new projects" dark />
              </span>
            </div>

            <button
              type="button"
              onClick={onClose}
              className="inline-flex items-center gap-2 rounded-full border border-[var(--color-cream)]/40 px-4 py-2 font-mono-meta hover:bg-[var(--color-cream)] hover:text-[var(--color-oxblood-deep)] transition-colors cursor-pointer"
              aria-label="Close navigation menu"
            >
              <span>Close</span>
              <X className="h-4 w-4" aria-hidden="true" />
            </button>
          </div>

          {/* Main Grid */}
          <div className="editorial-container grid grid-cols-1 lg:grid-cols-12 gap-10 py-10 lg:py-14 items-center flex-1">
            <nav className="lg:col-span-7 flex flex-col" aria-label="Primary">
              {MENU_LINKS.map((item, idx) => {
                const isActive = pathname === item.to;
                return (
                  <motion.div
                    key={item.to}
                    initial={prefersReduced ? { opacity: 1 } : { opacity: 0, y: 24 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{
                      duration: 0.45,
                      delay: 0.12 + idx * 0.045,
                      ease: EASE_EDITORIAL,
                    }}
                  >
                    <Link
                      to={item.to}
                      onMouseEnter={() => setHoveredPreview(item.preview)}
                      onFocus={() => setHoveredPreview(item.preview)}
                      className={`group flex items-baseline justify-between border-b border-[var(--color-border-light)] py-3.5 md:py-4 transition-colors ${
                        isActive ? 'text-[var(--color-accent)]' : 'hover:text-white'
                      }`}
                    >
                      <div className="flex items-baseline gap-4 md:gap-8">
                        <span className="font-mono-meta text-[var(--color-cream-muted)]">
                          {item.num}
                        </span>
                        <span className="font-display text-3xl sm:text-5xl md:text-6xl font-bold tracking-[-0.03em] transition-transform duration-300 group-hover:translate-x-3">
                          {item.label}
                        </span>
                      </div>
                      <ArrowUpRight className="h-5 w-5 opacity-40 transition-all duration-300 group-hover:opacity-100 group-hover:translate-x-1 group-hover:-translate-y-1" />
                    </Link>
                  </motion.div>
                );
              })}
            </nav>

            {/* Featured Preview & Contact */}
            <div className="hidden lg:flex lg:col-span-5 flex-col gap-6 pl-8">
              <div className="relative aspect-[4/5] max-h-[420px] w-full overflow-hidden rounded-2xl border border-[var(--color-border-light)] bg-[var(--color-oxblood)]">
                <img
                  src={hoveredPreview}
                  alt="Featured editorial preview"
                  className="h-full w-full object-cover transition-transform duration-700"
                />
                <div className="absolute inset-0 bg-gradient-to-t from-[var(--color-oxblood-deep)]/80 via-transparent to-transparent" />
                <div className="absolute bottom-5 left-5 right-5 flex items-center justify-between font-mono-meta text-[var(--color-cream)]">
                  <span>Selected Archive</span>
                  <span>©2026</span>
                </div>
              </div>
            </div>
          </div>

          {/* Bottom Contact Strip */}
          <div className="editorial-container border-t border-[var(--color-border-light)] py-6 flex flex-wrap items-center justify-between gap-4 text-sm text-[var(--color-cream-muted)]">
            <div className="flex flex-wrap items-center gap-6">
              <a href={`mailto:${SITE_META.email}`} className="hover:text-[var(--color-cream)] transition-colors">
                {SITE_META.email}
              </a>
              <a href={`tel:${SITE_META.phone.replace(/\s+/g, '')}`} className="hover:text-[var(--color-cream)] transition-colors">
                {SITE_META.phone}
              </a>
              <span>{SITE_META.location}</span>
            </div>
            <div className="flex items-center gap-4 font-mono-meta">
              {SITE_META.socials.map((soc) => (
                <a
                  key={soc.abbr}
                  href={soc.url}
                  target="_blank"
                  rel="noreferrer"
                  className="hover:text-[var(--color-cream)] transition-colors"
                >
                  {soc.name}
                </a>
              ))}
            </div>
          </div>
        </motion.div>
      )}
    </AnimatePresence>
  );
}
