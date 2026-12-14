import { useEffect, useState } from 'react';
import { Link } from 'react-router-dom';
import { ArrowRight, Sparkles } from 'lucide-react';
import { SKILLS_MARQUEE } from '../data/portfolioData';

export function SweepButton({
  to,
  href,
  onClick,
  children,
  variant = 'dark',
  className = '',
  type = 'button',
}) {
  const variants = {
    dark: 'border-[var(--color-ink)] text-[var(--color-ink)] before:bg-[var(--color-ink)] hover:text-[var(--color-bg)]',
    accent:
      'border-[var(--color-accent)] text-[var(--color-accent)] before:bg-[var(--color-accent)] hover:text-white',
    cream:
      'border-[var(--color-cream)] bg-[var(--color-cream)] text-[var(--color-oxblood-deep)] before:bg-[var(--color-accent)] hover:text-white hover:border-[var(--color-accent)]',
    lightOutline:
      'border-[var(--color-cream)]/40 text-[var(--color-cream)] before:bg-[var(--color-cream)] hover:text-[var(--color-oxblood-deep)]',
  };

  const baseClasses = `group relative inline-flex items-center gap-3 overflow-hidden rounded-full border px-6 py-3 font-mono-meta transition-colors duration-350 ease-[var(--ease-editorial)] before:absolute before:inset-0 before:-translate-x-full before:transition-transform before:duration-350 before:ease-[var(--ease-editorial)] hover:before:translate-x-0 ${variants[variant]} ${className}`;

  const content = (
    <>
      <span className="relative z-10 flex items-center gap-2.5">
        <span>{children}</span>
        <ArrowRight className="h-3.5 w-3.5 transition-transform duration-300 group-hover:translate-x-1" />
      </span>
    </>
  );

  if (to) {
    return (
      <Link to={to} className={baseClasses}>
        {content}
      </Link>
    );
  }
  if (href) {
    return (
      <a href={href} className={baseClasses}>
        {content}
      </a>
    );
  }
  return (
    <button type={type} onClick={onClick} className={baseClasses}>
      {content}
    </button>
  );
}

export function SectionLabel({ number, title, heading, dark = false, rightSlot = null }) {
  const borderColor = dark ? 'border-[var(--color-border-light)]' : 'border-[var(--color-border)]';
  const metaColor = dark ? 'text-[var(--color-cream-muted)]' : 'text-[var(--color-muted)]';
  const headingColor = dark ? 'text-[var(--color-cream-soft)]' : 'text-[var(--color-ink)]';

  return (
    <div className={`border-t ${borderColor} pt-6 mb-12 lg:mb-16`}>
      <div className="flex flex-wrap items-center justify-between gap-4 mb-5">
        <span className={`font-mono-meta ${metaColor}`}>
          ({number}) {title}
        </span>
        {rightSlot}
      </div>
      {heading && (
        <h2
          className={`font-display font-bold tracking-[-0.025em] leading-[1.05] ${headingColor}`}
          style={{ fontSize: 'var(--text-h2)' }}
        >
          {heading}
        </h2>
      )}
    </div>
  );
}

export function StatusBadge({ label = 'Open for projects', dark = true }) {
  return (
    <span
      className={`inline-flex items-center gap-2.5 rounded-full border px-4 py-1.5 font-mono-meta ${dark
        ? 'border-[var(--color-cream)]/25 bg-[var(--color-oxblood-deep)]/60 text-[var(--color-cream)]'
        : 'border-[var(--color-border-strong)] bg-[var(--color-surface)] text-[var(--color-ink)]'
        }`}
    >
      <span className="relative flex h-2 w-2">
        <span className="animate-pulse-dot absolute inline-flex h-full w-full rounded-full bg-[#E63B1F]" />
        <span className="relative inline-flex h-2 w-2 rounded-full bg-[var(--color-accent)]" />
      </span>
      <span>{label}</span>
    </span>
  );
}

export function MarqueeTicker() {
  const items = [...SKILLS_MARQUEE, ...SKILLS_MARQUEE, ...SKILLS_MARQUEE, ...SKILLS_MARQUEE];

  return (
    <div
      className="relative overflow-hidden bg-[var(--token-KIEFOFHiy)] py-5 md:py-6"
      aria-label="Core capabilities"
    >
      <div className="-mx-6 bg-[var(--token-x5qMuoOnZ)] text-[var(--token-KIEFOFHiy)] py-5 md:py-7 -rotate-[1.4deg] scale-x-105">
        <div className="animate-marquee items-center">
          {items.map((skill, i) => (
            <div key={i} className="flex items-center">
              <span className="font-display text-3xl md:text-5xl font-extrabold uppercase tracking-[-0.01em] px-7 md:px-12 whitespace-nowrap">
                {skill}
              </span>
              <Sparkles
                className="h-6 w-6 md:h-7 md:w-7 text-[var(--token-KIEFOFHiy)]/85 shrink-0"
                strokeWidth={1.6}
                aria-hidden="true"
              />
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export function CustomCursor({ active, label = 'View' }) {
  const [pos, setPos] = useState({ x: -100, y: -100 });
  const [isPointerFine, setIsPointerFine] = useState(false);

  useEffect(() => {
    const mq = window.matchMedia('(pointer: fine) and (prefers-reduced-motion: no-preference)');
    setIsPointerFine(mq.matches);
    const onMove = (e) => {
      setPos({ x: e.clientX, y: e.clientY });
    };
    if (mq.matches) {
      window.addEventListener('mousemove', onMove, { passive: true });
    }
    return () => window.removeEventListener('mousemove', onMove);
  }, []);

  if (!isPointerFine || !active) return null;

  return (
    <div
      className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 rounded-full bg-[var(--color-accent)] px-4 py-2 font-mono-meta text-white shadow-lg transition-transform duration-150"
      style={{ left: pos.x, top: pos.y }}
      aria-hidden="true"
    >
      {label}
    </div>
  );
}
